import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/portal/PageHeader";
import { SampleDataBadge } from "@/components/portal/SampleDataBadge";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/lib/auth";
import {
  cohortCompletion,
  cohortCompletionTrends,
  facilitatorFeedbackSubmitted,
  facilitatorHead,
  ownSessionCompletion,
  sessionAttendanceReport,
  sessionFeedbackDistribution,
} from "@/lib/facilitator-portal-data";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const Route = createFileRoute("/facilitator/reports")({
  head: () =>
    facilitatorHead(
      "Reports",
      "Separate session-level and cohort-level facilitator reports calculated from sample data.",
    ),
  component: FacReports,
});

const COHORT_COLORS = [
  "var(--color-facilitator)",
  "var(--color-primary)",
  "var(--color-success)",
  "var(--color-warning)",
];

function FacReports() {
  const { user } = useAuth();
  const completionRows = ownSessionCompletion(user?.email);
  const cohorts = cohortCompletion(completionRows);
  const attendanceData = sessionAttendanceReport(user?.email);
  const distributionData = sessionFeedbackDistribution(user?.email);
  const trendData = cohortCompletionTrends(user?.email);

  const sessionColumns: Column<(typeof completionRows)[number]>[] = [
    { key: "sessionName", header: "Session" },
    { key: "sessionDate", header: "Date" },
    { key: "cohort", header: "Cohort" },
    {
      key: "feedbackSubmissions",
      header: "Participant Feedback",
      cell: (row) => `${row.feedbackSubmissions} of ${row.eligibleParticipants} submitted`,
    },
    {
      key: "reflectionSubmissions",
      header: "Module Reflections",
      cell: (row) => `${row.reflectionSubmissions} of ${row.eligibleParticipants} submitted`,
    },
    {
      key: "percent",
      header: "Forms Complete",
      cell: (row) =>
        `${Math.round(((row.feedbackSubmissions + row.reflectionSubmissions) / (row.eligibleParticipants * 2)) * 100)}%`,
    },
    {
      key: "facilitatorFeedback",
      header: "Facilitator Feedback",
      cell: (row) =>
        facilitatorFeedbackSubmitted(row.sessionId, user?.email) ? (
          <Badge variant="secondary">Submitted</Badge>
        ) : (
          <Badge variant="destructive">Not submitted</Badge>
        ),
    },
  ];

  const cohortColumns: Column<(typeof cohorts)[number]>[] = [
    { key: "cohort", header: "Cohort" },
    { key: "program", header: "Program" },
    { key: "sessions", header: "Completed Sessions" },
    { key: "eligibleParticipants", header: "Eligible Attending" },
    {
      key: "feedbackSubmissions",
      header: "Feedback",
      cell: (row) =>
        `${row.feedbackSubmissions} / ${row.eligibleParticipants} (${row.feedbackPercent}%)`,
    },
    {
      key: "reflectionSubmissions",
      header: "Reflections",
      cell: (row) =>
        `${row.reflectionSubmissions} / ${row.eligibleParticipants} (${row.reflectionPercent}%)`,
    },
    { key: "percentComplete", header: "All Forms Complete", cell: (row) => `${row.percentComplete}%` },
  ];

  return (
    <>
      <PageHeader
        title="Reports"
        description="Session-level and cohort-level reports calculated from your sample session and feedback data."
        actions={
          <div className="flex items-center gap-2">
            <SampleDataBadge />
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Download className="h-4 w-4 mr-2" /> Export PDF
            </Button>
          </div>
        }
      />
      <Tabs defaultValue="session">
        <TabsList>
          <TabsTrigger value="session">Session level</TabsTrigger>
          <TabsTrigger value="cohort">Cohort level</TabsTrigger>
        </TabsList>

        <TabsContent value="session" className="mt-5 space-y-6">
          <DataTable
            rows={completionRows}
            columns={sessionColumns}
            searchableKeys={["sessionName", "cohort", "program"]}
            pageSize={6}
            sortable
          />
          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Attendance rate by session (%)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={attendanceData}>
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
                      <Line
                        type="monotone"
                        dataKey="rate"
                        name="Attendance %"
                        stroke="var(--color-facilitator)"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Participant rating distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={distributionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis dataKey="rating" stroke="var(--color-muted-foreground)" fontSize={12} />
                      <YAxis stroke="var(--color-muted-foreground)" fontSize={12} allowDecimals={false} />
                      <Tooltip
                        contentStyle={{
                          background: "var(--color-card)",
                          border: "1px solid var(--color-border)",
                          borderRadius: 8,
                          fontSize: 12,
                        }}
                      />
                      <Bar dataKey="count" name="Responses" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cohort" className="mt-5 space-y-6">
          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Completion trends across cohorts (%)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData.points}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={12} />
                      <YAxis domain={[0, 100]} unit="%" stroke="var(--color-muted-foreground)" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          background: "var(--color-card)",
                          border: "1px solid var(--color-border)",
                          borderRadius: 8,
                          fontSize: 12,
                        }}
                      />
                      <Legend />
                      {trendData.cohorts.map((cohort, idx) => (
                        <Line
                          key={cohort}
                          type="monotone"
                          dataKey={cohort}
                          name={`Cohort ${cohort}`}
                          stroke={COHORT_COLORS[idx % COHORT_COLORS.length]}
                          strokeWidth={2}
                          dot={{ r: 4 }}
                          connectNulls
                        />
                      ))}
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Cohort feedback &amp; reflection completion</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={cohorts}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis dataKey="cohort" stroke="var(--color-muted-foreground)" fontSize={12} />
                      <YAxis domain={[0, 100]} unit="%" stroke="var(--color-muted-foreground)" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          background: "var(--color-card)",
                          border: "1px solid var(--color-border)",
                          borderRadius: 8,
                          fontSize: 12,
                        }}
                      />
                      <Legend />
                      <Bar
                        name="Feedback"
                        dataKey="feedbackPercent"
                        unit="%"
                        fill="var(--color-facilitator)"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        name="Reflections"
                        dataKey="reflectionPercent"
                        unit="%"
                        fill="var(--color-primary)"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
          <DataTable
            rows={cohorts}
            columns={cohortColumns}
            searchableKeys={["cohort", "program"]}
            pageSize={5}
          />
        </TabsContent>
      </Tabs>
    </>
  );
}
