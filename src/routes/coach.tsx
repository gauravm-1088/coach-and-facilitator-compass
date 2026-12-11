import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { personaHome } from "@/lib/partner-data";
import { PortalShell, type NavItem } from "@/components/portal/PortalShell";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  BookOpen,
  Target,
  TrendingUp,
  BarChart3,
} from "lucide-react";

const nav: NavItem[] = [
  { label: "Dashboard", to: "/coach", icon: LayoutDashboard },
  { label: "Referrals", to: "/coach/referrals", icon: UserPlus },
  { label: "Participants", to: "/coach/participants", icon: Users },
  { label: "Programs", to: "/coach/programs", icon: BookOpen },
  { label: "Outcomes", to: "/coach/outcomes", icon: Target },
  { label: "Coaching Progress", to: "/coach/progress", icon: TrendingUp },
  { label: "Reports", to: "/coach/reports", icon: BarChart3 },
];

export const Route = createFileRoute("/coach")({
  component: CoachLayout,
});

function CoachLayout() {
  const { user, ready } = useAuth();
  if (!ready) return <p className="p-6 text-muted-foreground">Loading portal…</p>;
  if (!user) return <Navigate to="/login" />;
  if (user.persona !== "coach") return <Navigate to={personaHome(user.persona)} />;
  return (
    <PortalShell persona="coach" personaLabel="Life Coach" nav={nav}>
      <Outlet />
    </PortalShell>
  );
}
