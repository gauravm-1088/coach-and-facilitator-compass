import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { UserPlus, Clock, ThumbsUp, XCircle, UserCheck, Users, Activity, TrendingUp, CheckCircle } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PageHeader } from "@/components/portal/PageHeader";
import { SampleDataBadge } from "@/components/portal/SampleDataBadge";
import { KpiCard } from "@/components/portal/KpiCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePartner } from "@/components/partner/PartnerProvider";
import { FilterSelect, Section } from "@/components/partner/PartnerControls";
import { partnerHead, partnerPrograms, partnerTotals, referralsByMonth, scopeReport, type EnrolmentStatus, type ReferralStatus, type ReportFilters } from "@/lib/partner-data";

const referralStatuses: ReferralStatus[] = ["Pending", "Accepted", "Rejected", "Enrolled"];
const enrolmentStatuses: EnrolmentStatus[] = ["Waiting to Enrol", "In Progress", "Completed", "Not Enrolled"];
const referralColour: Record<ReferralStatus, string> = { Pending: "var(--color-warning)", Accepted: "var(--color-chart-1)", Rejected: "var(--color-destructive)", Enrolled: "var(--color-success)" };
const enrolmentColour: Record<EnrolmentStatus, string> = { "Waiting to Enrol": "var(--color-warning)", "In Progress": "var(--color-chart-1)", Completed: "var(--color-success)", "Not Enrolled": "var(--color-muted-foreground)" };
const isDate = (value: unknown): value is string => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
const tooltipStyle = { background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 };
const axis = { stroke: "var(--color-muted-foreground)", fontSize: 12 };

export const Route = createFileRoute("/partner/reports")({
  validateSearch: (s: Record<string, unknown>): ReportFilters => {
    const filters: ReportFilters = {};
    const from = s["from"], to = s["to"], program = s["program"], status = s["status"];
    if (isDate(from)) filters.from = from;
    if (isDate(to)) filters.to = to;
    if (typeof program === "string" && partnerPrograms.some(p => p.name === program)) filters.program = program;
    if (typeof status === "string" && referralStatuses.some(v => v === status)) filters.status = status;
    return filters;
  },
  head: () => partnerHead("Reports", "Referral and participant analytics for your partner organisation."),
  component: Reports,
});

function ChartCard({ title, empty, children }: { title: string; empty: boolean; children: ReactNode }) {
  return <Card className="min-w-0"><CardHeader><CardTitle className="text-base">{title}</CardTitle></CardHeader><CardContent>{empty ? <p className="h-64 grid place-items-center text-sm text-muted-foreground text-center">No records match the selected filters.</p> : <div className="h-64">{children}</div>}</CardContent></Card>;
}

function Reports() {
  const { referrals, enrolments } = usePartner();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const setFilter = (key: keyof ReportFilters, value: string) => navigate({ to: ".", replace: true, search: prev => { const next = { ...prev }; if (value) next[key] = value; else delete next[key]; return next; } });
  const scoped = scopeReport(referrals, enrolments, filters);
  const totals = partnerTotals(scoped.referrals, scoped.enrolments);
  const filtered = Object.keys(filters).length > 0;

  const overTime = referralsByMonth(scoped.referrals);
  const statusData = referralStatuses.map(status => ({ status, count: scoped.referrals.filter(r => r.status === status).length })).filter(d => d.count > 0);
  const progressData = scoped.enrolments.map(e => ({ name: e.name, Progress: e.progress }));
  const programData = partnerPrograms.map(p => {
    const rows = scoped.enrolments.filter(e => e.programId === p.id);
    return { program: p.name, total: rows.length, ...Object.fromEntries(enrolmentStatuses.map(s => [s, rows.filter(e => e.status === s).length])) };
  }).filter(d => d.total > 0);

  return <>
    <PageHeader title="Reports" description="Referral and participant analytics for your organisation, calculated from your demo records." actions={<SampleDataBadge />} />
    <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-[repeat(4,minmax(0,1fr))_auto] items-end border-y border-border py-4">
      <div className="space-y-1.5"><Label htmlFor="report-from">From Date</Label><Input id="report-from" type="date" value={filters.from ?? ""} max={filters.to} onChange={e => setFilter("from", e.target.value)} /></div>
      <div className="space-y-1.5"><Label htmlFor="report-to">To Date</Label><Input id="report-to" type="date" value={filters.to ?? ""} min={filters.from} onChange={e => setFilter("to", e.target.value)} /></div>
      <div className="space-y-1.5"><Label>Program</Label><FilterSelect label="Programs" value={filters.program ?? ""} options={partnerPrograms.map(p => p.name)} onChange={v => setFilter("program", v)} /></div>
      <div className="space-y-1.5"><Label>Referral Status</Label><FilterSelect label="Referral statuses" value={filters.status ?? ""} options={referralStatuses} onChange={v => setFilter("status", v)} /></div>
      <Button variant="outline" disabled={!filtered} onClick={() => navigate({ to: ".", replace: true, search: {} })}>Clear Filters</Button>
    </div>

    <Section title="Referral Analytics"><div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-4">
      <KpiCard label="Total Referrals" value={totals.totalReferrals} icon={UserPlus} accent="var(--color-partner)" />
      <KpiCard label="Pending Referrals" value={totals.pendingReferrals} icon={Clock} accent="var(--color-warning)" />
      <KpiCard label="Accepted Referrals" value={totals.acceptedReferrals} icon={ThumbsUp} />
      <KpiCard label="Rejected Referrals" value={totals.rejectedReferrals} icon={XCircle} accent="var(--color-destructive)" />
      <KpiCard label="Enrolled Referrals" value={totals.enrolledReferrals} icon={UserCheck} accent="var(--color-success)" />
    </div></Section>

    <Section title="Participant Analytics"><div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <KpiCard label="Unique Referred Participants" value={totals.uniqueParticipants} icon={Users} accent="var(--color-partner)" />
      <KpiCard label="Active Participants" value={totals.activeParticipants} icon={Activity} />
      <KpiCard label="Participants In Progress" value={totals.inProgress} icon={TrendingUp} accent="var(--color-coach)" />
      <KpiCard label="Completed Enrolments" value={totals.completedEnrolments} icon={CheckCircle} accent="var(--color-success)" />
    </div></Section>

    <Section title="Charts"><div className="grid lg:grid-cols-2 gap-4">
      <ChartCard title="Referrals Over Time (Monthly)" empty={overTime.length === 0}><ResponsiveContainer width="100%" height="100%"><BarChart data={overTime}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="month" {...axis} /><YAxis allowDecimals={false} {...axis} /><Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-muted)" }} /><Bar dataKey="Referrals" fill="var(--color-partner)" radius={[4, 4, 0, 0]} maxBarSize={48} /></BarChart></ResponsiveContainer></ChartCard>
      <ChartCard title="Referral Status Distribution" empty={statusData.length === 0}><ResponsiveContainer width="100%" height="100%"><PieChart><Pie isAnimationActive={false} data={statusData} dataKey="count" nameKey="status" innerRadius={50} outerRadius={85} paddingAngle={2} label={({ value }) => value}>{statusData.map(d => <Cell key={d.status} fill={referralColour[d.status]} />)}</Pie><Tooltip contentStyle={tooltipStyle} /><Legend wrapperStyle={{ fontSize: 12 }} /></PieChart></ResponsiveContainer></ChartCard>
      <ChartCard title="Participant Progress Overview" empty={progressData.length === 0}><ResponsiveContainer width="100%" height="100%"><BarChart data={progressData} layout="vertical"><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis type="number" domain={[0, 100]} unit="%" {...axis} /><YAxis type="category" dataKey="name" width={110} {...axis} /><Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-muted)" }} formatter={(v) => `${v}%`} /><Bar dataKey="Progress" fill="var(--color-coach)" radius={[0, 4, 4, 0]} maxBarSize={28} /></BarChart></ResponsiveContainer></ChartCard>
      <ChartCard title="Program Enrolment Status" empty={programData.length === 0}><ResponsiveContainer width="100%" height="100%"><BarChart data={programData}><CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" /><XAxis dataKey="program" {...axis} /><YAxis allowDecimals={false} {...axis} /><Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-muted)" }} /><Legend wrapperStyle={{ fontSize: 12 }} />{enrolmentStatuses.map(s => <Bar key={s} dataKey={s} stackId="status" fill={enrolmentColour[s]} maxBarSize={48} />)}</BarChart></ResponsiveContainer></ChartCard>
    </div></Section>
  </>;
}
