import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useDemo } from "@/contexts/DemoContext";
import { MobileNav } from "./MobileNav";
import { Loader2 } from "lucide-react";
import { PilotSafetyWrapper } from "@/components/pilot/PilotSafetyWrapper";

export function PatientLayout() {
  const { user, loading } = useAuth();
  const { isDemo } = useDemo();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user && !isDemo) {
    return <Navigate to="/auth" replace />;
  }

  const content = (
    <div className="min-h-screen bg-background pb-20">
      <Outlet />
      <MobileNav />
    </div>
  );

  // Demo navigation never records or implies consent to the real pilot.
  return isDemo ? content : <PilotSafetyWrapper>{content}</PilotSafetyWrapper>;
}
