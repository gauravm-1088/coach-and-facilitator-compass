import { createFileRoute, Navigate, Outlet } from "@tanstack/react-router";
import { LayoutDashboard, UserPlus, TrendingUp, Handshake, BarChart3, Bell, MessageSquare } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { personaHome } from "@/lib/partner-data";
import { PortalShell, type NavItem } from "@/components/portal/PortalShell";
import { PartnerProvider, usePartner } from "@/components/partner/PartnerProvider";
const nav: NavItem[] = [
  { label: "Dashboard", to: "/partner", icon: LayoutDashboard },
  { label: "My Referrals", to: "/partner/referrals", icon: UserPlus },
  { label: "Participant Progress", to: "/partner/progress", icon: TrendingUp },
  { label: "My Partnership & MOU", to: "/partner/partnership", icon: Handshake },
  { label: "Reports", to: "/partner/reports", icon: BarChart3 },
  { label: "Updates", to: "/partner/updates", icon: Bell },
  { label: "Referral Requests & Support", to: "/partner/requests", icon: MessageSquare },
];
export const Route = createFileRoute("/partner")({ component: PartnerLayout });
function PartnerLayout() {
  const { user, ready } = useAuth();
  if (!ready) return <p className="p-6 text-muted-foreground">Loading portal…</p>;
  if (!user) return <Navigate to="/login" />;
  if (user.persona !== "partner") return <Navigate to={personaHome(user.persona)} />;
  return <PartnerProvider><PortalShell persona="partner" personaLabel="Referral Partner" nav={nav}><Workspace /></PortalShell></PartnerProvider>;
}
function Workspace() {
  const { loading, error } = usePartner();
  if (loading) return <p className="text-muted-foreground" role="status">Loading demo records…</p>;
  return <><div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"><span className="rounded border border-partner/30 bg-partner/10 px-2 py-1 text-partner font-medium">Demo Data</span><span>Community Pathways · Fathers Incorporated</span></div>{error && <p className="mb-4 text-destructive" role="alert">{error}</p>}<Outlet /></>;
}
