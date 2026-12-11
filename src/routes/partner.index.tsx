import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, UserPlus, Clock, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/portal/PageHeader";
import { SampleDataBadge } from "@/components/portal/SampleDataBadge";
import { KpiCard } from "@/components/portal/KpiCard";
import { DataTable } from "@/components/portal/DataTable";
import { Button } from "@/components/ui/button";
import { usePartner } from "@/components/partner/PartnerProvider";
import { Section, RequestAction } from "@/components/partner/PartnerControls";
import { referralColumns, enrolmentColumns, requestColumns } from "@/components/partner/PartnerColumns";
import { partnerHead } from "@/lib/partner-data";
export const Route = createFileRoute("/partner/")({ head: () => partnerHead("Dashboard", "Referral activity and approved participant progress for your partner organisation."), component: Dashboard });
function Dashboard() {
  const { referrals, enrolments, requests, totals } = usePartner();
  return <><PageHeader title="Welcome back, Alex" description="Your organisation’s referrals and participant progress." actions={<div className="flex items-center gap-2"><SampleDataBadge /><RequestAction /></div>} />
    <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-6">
      <KpiCard label="Total Referrals" value={totals.totalReferrals} icon={UserPlus} accent="var(--color-partner)" />
      <KpiCard label="Pending Referrals" value={totals.pendingReferrals} icon={Clock} accent="var(--color-warning)" />
      <KpiCard label="Enrolled Participants" value={totals.enrolledParticipants} icon={Users} />
      <KpiCard label="Participants In Progress" value={totals.inProgress} icon={TrendingUp} accent="var(--color-coach)" />
      <KpiCard label="Completed Participants" value={totals.completedParticipants} icon={CheckCircle} accent="var(--color-success)" />
    </div>
    <Section title="Quick Actions"><div className="flex flex-wrap gap-2"><Button asChild variant="outline" size="sm"><Link to="/partner/referrals">View My Referrals<ArrowRight className="h-4 w-4" /></Link></Button><Button asChild variant="outline" size="sm"><Link to="/partner/progress">View Participant Progress<ArrowRight className="h-4 w-4" /></Link></Button><RequestAction support /></div></Section>
    <Section title="Recent Referrals"><DataTable rows={[...referrals].sort((a,b) => b.date.localeCompare(a.date)).slice(0,5)} columns={referralColumns} searchableKeys={["name", "id"]} /></Section>
    <div className="grid xl:grid-cols-2 gap-6"><Section title="Recent Request Updates"><DataTable rows={requests.slice(0,4)} columns={requestColumns.filter(c => c.key !== "program")} /></Section><Section title="Participant Progress Overview"><DataTable rows={enrolments} columns={enrolmentColumns.filter(c => c.key !== "sessionsAttended")} /></Section></div>
  </>;
}
