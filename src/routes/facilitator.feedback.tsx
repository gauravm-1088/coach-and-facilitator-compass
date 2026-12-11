import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Star } from "lucide-react";
import { PageHeader } from "@/components/portal/PageHeader";
import { SampleDataBadge } from "@/components/portal/SampleDataBadge";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/lib/auth";
import { facilitatorFeedback, feedbackFields, ownFeedback } from "@/lib/facilitator-data";
import { facilitatorHead, participantFeedbackReport } from "@/lib/facilitator-portal-data";

export const Route = createFileRoute("/facilitator/feedback")({
  head: () =>
    facilitatorHead(
      "Feedback",
      "Your facilitator feedback and separate aggregated participant feedback summaries.",
    ),
  component: FeedbackPage,
});

function FeedbackPage() {
  const { user } = useAuth();
  const rows = ownFeedback(facilitatorFeedback, user?.email);
  const participantRows = participantFeedbackReport(user?.email);

  const participantColumns: Column<(typeof participantRows)[number]>[] = [
    { key: "sessionName", header: "Session" },
    { key: "sessionDate", header: "Session Date" },
    { key: "cohort", header: "Cohort", cell: (row) => <Badge variant="outline">{row.cohort}</Badge> },
    { key: "responses", header: "Responses" },
    {
      key: "averageRating",
      header: "Average Rating",
      cell: (row) => (
        <span className="inline-flex items-center gap-1 tabular-nums">
          <Star className="h-3.5 w-3.5 text-warning" />
          {row.averageRating.toFixed(1)} / 5
        </span>
      ),
    },
    {
      key: "themes",
      header: "Approved Summary Themes",
      cell: (row) => (
        <div className="flex min-w-64 flex-wrap gap-1">
          {row.themes.map((theme) => (
            <Badge key={theme} variant="secondary" className="font-normal">
              {theme}
            </Badge>
          ))}
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Feedback"
        description="Your own session feedback and participant feedback for your sessions are kept separate."
        actions={<SampleDataBadge />}
      />

      <Tabs defaultValue="my-feedback">
        <TabsList>
          <TabsTrigger value="my-feedback">My Feedback ({rows.length})</TabsTrigger>
          <TabsTrigger value="participant-feedback">
            Participant Feedback ({participantRows.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="my-feedback" className="mt-5">
          {rows.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-sm text-muted-foreground">
                No facilitator feedback yet.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {rows.map((f) => (
                <Card key={f.id}>
                  <CardContent className="p-5">
                    <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
                      {feedbackFields.map(([label, key], i) => (
                        <div key={key} className={i < 4 ? "min-w-0" : "min-w-0 sm:col-span-2"}>
                          <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                            {label}
                          </dt>
                          <dd className="text-sm mt-1 whitespace-pre-wrap break-words">
                            {f[key] || "—"}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="participant-feedback" className="mt-5">
          <div className="mb-4 rounded-md border border-border bg-muted/40 p-4 text-sm text-muted-foreground flex gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-facilitator" />
            <p>
              Aggregated feedback for your sessions only. Participant identities, full contact details,
              raw comments, journal content, and safety, legal or sensitive personal records are not shown.
            </p>
          </div>
          <DataTable
            rows={participantRows}
            columns={participantColumns}
            searchableKeys={["sessionName", "cohort"]}
            pageSize={6}
          />
        </TabsContent>
      </Tabs>
    </>
  );
}
