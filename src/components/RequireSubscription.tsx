import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useSubscription } from "@/hooks/useSubscription";
import { Sparkles } from "lucide-react";

const FullPageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex items-center gap-3 text-muted-foreground">
      <Sparkles className="w-5 h-5 animate-pulse text-primary" />
      <span>Loading…</span>
    </div>
  </div>
);

const RequireSubscription = ({ children }: { children: ReactNode }) => {
  const { user, loading: authLoading } = useAuth();
  const { isActive, loading: subLoading } = useSubscription();
  const location = useLocation();

  if (authLoading || subLoading) return <FullPageLoader />;
  if (!user)
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  if (!isActive)
    return (
      <Navigate to="/pricing" state={{ from: location.pathname }} replace />
    );
  return <>{children}</>;
};

export default RequireSubscription;
