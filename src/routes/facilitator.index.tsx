import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { SampleDataBadge } from "@/components/portal/SampleDataBadge";
import { KpiCard } from "@/components/portal/KpiCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { useAuth } from "@/lib/auth";
import { facilitatorFeedback, ownFeedback } from "@/lib/facilitator-data";
import {
  facilitatorKpisFor,
  ownSessions,
  sessionAttendanceReport,
} from "@/lib/facilitator-portal-data";
import { CalendarDays, ClipboardCheck, Star, Activity, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/facilitator/")({
  component: FacDashboard,
});

function FacDashboard() {
  const { user } = useAuth();
  const latest = ownFeedback(facilitatorFeedback, user?.email).slice(0, 3);
  const mySessions = ownSessions(user?.email);
  const upcoming = mySessions.filter((s) => s.status === "Upcoming");
  const kpis = facilitatorKpisFor(user?.email);
  const trendData = sessionAttendanceReport(user?.email);

  const cols: Column<(typeof mySessions)[number]>[] = [
    { key: "id", header: "ID" },
    { key: "title", header: "Session" },
    { key: "date", header: "Date" },
    { key: "time", header: "Time" },
    {
      key: "attendees",
      header: "Capacity",
      cell: (r) => (
        <span className="tabular-nums">
          {r.attendees} / {r.capacity}
        </span>
      ),
    },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <>
      <PageHeader
        title="Welcome back, Riley"
        description="Your assigned sessions and feedback at a glance."
        actions={
          <div className="flex items-center gap-2">
            <SampleDataBadge />
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Download className="h-4 w-4 mr-2" /> Export
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          label="Sessions Conducted"
          value={kpis.sessionsConducted}
          icon={CalendarDays}
          accent="var(--color-facilitator)"
        />
        <KpiCard
          label="Attendance Rate"
          value={`${kpis.attendanceRate}%`}
          icon={ClipboardCheck}
          accent="var(--color-success)"
        />
        <KpiCard
          label="Avg Rating"
          value={kpis.avgRating.toFixed(1)}
          icon={Star}
          accent="var(--color-warning)"
        />
        <KpiCard
          label="Upcoming Sessions"
          value={kpis.upcomingSessions}
          icon={Activity}
          accent="var(--color-primary)"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Attendance trend (%)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-facilitator)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="var(--color-facilitator)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="label" stroke="var(--color-muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12} domain={[50, 100]} unit="%" />
                  <Tooltip
                    contentStyle={{
                      background: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="rate"
                    name="Attendance %"
                    stroke="var(--color-facilitator)"
                    fill="url(#g2)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Latest feedback</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {latest.length === 0 && (
              <p className="text-sm text-muted-foreground">No facilitator feedback yet.</p>
            )}
            {latest.map((f) => (
              <div key={f.id} className="text-sm border-b border-border last:border-0 pb-3 last:pb-0">
                <div className="flex justify-between gap-3 mb-1">
                  <span className="font-medium min-w-0 truncate">{f.sessionName}</span>
                  <span className="text-xs text-muted-foreground shrink-0">{f.sessionDate}</span>
                </div>
                <p className="text-muted-foreground text-xs line-clamp-2">
                  {f.finalComment || f.engagementSummary}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <h2 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">
        Upcoming sessions
      </h2>
      <DataTable rows={upcoming} columns={cols} pageSize={6} searchableKeys={["title", "id"]} />
    </>
  );
}
