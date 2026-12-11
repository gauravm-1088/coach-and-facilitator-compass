import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { personaHome } from "@/lib/partner-data";
import { PortalShell, type NavItem } from "@/components/portal/PortalShell";
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardCheck,
  MessageSquare,
  BarChart3,
  MessagesSquare,
  PlusCircle,
} from "lucide-react";

const nav: NavItem[] = [
  { label: "Dashboard", to: "/facilitator", icon: LayoutDashboard },
  { label: "Sessions", to: "/facilitator/sessions", icon: CalendarDays },
  { label: "Attendance", to: "/facilitator/attendance", icon: ClipboardCheck },
  { label: "Feedback", to: "/facilitator/feedback", icon: MessageSquare },
  { label: "Reports", to: "/facilitator/reports", icon: BarChart3 },
  { label: "Requests", to: "/facilitator/requests", icon: PlusCircle },
  { label: "Messages", to: "/facilitator/chat", icon: MessagesSquare },
];

export const Route = createFileRoute("/facilitator")({
  component: FacLayout,
});

function FacLayout() {
  const { user, ready } = useAuth();
  if (!ready) return <p className="p-6 text-muted-foreground">Loading portal…</p>;
  if (!user) return <Navigate to="/login" />;
  if (user.persona !== "facilitator") return <Navigate to={personaHome(user.persona)} />;
  return (
    <PortalShell persona="facilitator" personaLabel="Facilitator" nav={nav}>
      <Outlet />
    </PortalShell>
  );
}
