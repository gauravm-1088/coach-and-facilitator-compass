import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { personaHome } from "@/lib/partner-data";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { user, ready } = useAuth();
  if (!ready) return <p className="p-6 text-muted-foreground">Loading portal…</p>;
  if (!user) return <Navigate to="/login" />;
  return <Navigate to={personaHome(user.persona)} />;
}
