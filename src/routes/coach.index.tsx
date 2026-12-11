import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { KpiCard } from "@/components/portal/KpiCard";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { coachKpis, progressOverTime, referrals, participants } from "@/lib/mock-data";
import { UserPlus, Users, Target, Award, Download } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const Route = createFileRoute("/coach/")({
  component: CoachDashboard,
});

function CoachDashboard() {
  const recent: Column<(typeof referrals)[number]>[] = [
    { key: "id", header: "ID" },
    { key: "name", header: "Participant" },
    { key: "program", header: "Program" },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
    { key: "date", header: "Created" },
  ];

  const followUps = participants.filter((p) => p.status !== "On Track");
  const followCols: Column<(typeof participants)[number]>[] = [
    { key: "name", header: "Participant" },
    { key: "program", header: "Program" },
    { key: "progress", header: "Progress", cell: (r) => `${r.progress}%` },
    { key: "lastContact", header: "Last contact" },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <>
      <PageHeader
        title="Welcome back, Jordan"
        description="Here's how your participants are progressing this week."
        actions={
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" /> Export
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Active Participants" value={coachKpis.activeParticipants} delta={8} icon={Users} accent="var(--color-coach)" />
        <KpiCard label="Referrals Created" value={coachKpis.referralsCreated} delta={12} icon={UserPlus} accent="var(--color-primary)" />
        <KpiCard label="Completion Rate" value={`${coachKpis.completionRate}%`} delta={4} icon={Award} accent="var(--color-success)" />
        <KpiCard label="Outcomes Recorded" value={coachKpis.outcomesRecorded} delta={-3} icon={Target} accent="var(--color-warning)" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Progress over time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressOverTime}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-coach)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="var(--color-coach)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="week" stroke="var(--color-muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                  <Area type="monotone" dataKey="avgScore" stroke="var(--color-coach)" fill="url(#g1)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">This week</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Sessions attended", value: "12 / 14" },
              { label: "New referrals", value: "8" },
              { label: "Outcomes logged", value: "23" },
              { label: "Avg satisfaction", value: "4.7 / 5" },
            ].map((s) => (
              <div key={s.label} className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">{s.label}</span>
                <span className="font-medium tabular-nums">{s.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div>
          <h2 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">Recent referrals</h2>
          <DataTable rows={referrals.slice(0, 6)} columns={recent} pageSize={6} searchableKeys={["name", "program", "status"]} />
        </div>
        <div>
          <h2 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">Needs follow-up</h2>
          <DataTable rows={followUps} columns={followCols} pageSize={6} searchableKeys={["name", "program"]} />
        </div>
      </div>
    </>
  );
}
