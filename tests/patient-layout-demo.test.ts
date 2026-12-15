import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const state = vi.hoisted(() => ({ isDemo: false, user: null as object | null }));
vi.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({ user: state.user, loading: false }),
}));
vi.mock('@/contexts/DemoContext', () => ({ useDemo: () => ({ isDemo: state.isDemo }) }));
vi.mock('react-router-dom', () => ({
  Outlet: () => 'dashboard-content',
  Navigate: ({ to }: { to: string }) => `redirect:${to}`,
}));
vi.mock('@/components/layout/MobileNav', () => ({ MobileNav: () => null }));
vi.mock('@/components/pilot/PilotSafetyWrapper', () => ({
  PilotSafetyWrapper: () => 'real-pilot-consent-gate',
}));

import { PatientLayout } from '@/components/layout/PatientLayout';

describe('Skip demo entry', () => {
  beforeEach(() => { state.isDemo = false; state.user = null; });

  it('opens sample dashboard without real pilot consent in demo mode', () => {
    state.isDemo = true;
    const output = renderToStaticMarkup(createElement(PatientLayout));
    expect(output).toContain('dashboard-content');
    expect(output).not.toContain('real-pilot-consent-gate');
  });

  it('keeps real pilot consent required for signed-in non-demo users', () => {
    state.user = { id: 'test-user' };
    expect(renderToStaticMarkup(createElement(PatientLayout))).toContain('real-pilot-consent-gate');
  });

  it('keeps non-demo guests outside the dashboard', () => {
    expect(renderToStaticMarkup(createElement(PatientLayout))).toBe('redirect:/auth');
  });
});