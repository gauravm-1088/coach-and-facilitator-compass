import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send } from "lucide-react";
import { PageHeader } from "@/components/portal/PageHeader";
import { SampleDataBadge } from "@/components/portal/SampleDataBadge";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { FilterSelect } from "@/components/partner/PartnerControls";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/lib/auth";
import {
  facilitatorFeedbackSubmitted,
  facilitatorHead,
  initialFormLinkStatus,
  ownSessionCompletion,
  ownSessions,
  sessionProgress,
  type FormLinkStatus,
} from "@/lib/facilitator-portal-data";

export const Route = createFileRoute("/facilitator/sessions")({
  head: () =>
    facilitatorHead(
      "Sessions",
      "Your completed and remaining sessions with feedback completion and form link status.",
    ),
  component: SessionsPage,
});

function SessionsPage() {
  const { user } = useAuth();
  const allRows = ownSessions(user?.email);
  const completionRows = ownSessionCompletion(user?.email);
  const progress = sessionProgress(user?.email);
  const [statusFilter, setStatusFilter] = useState("");
  const [linkStatus, setLinkStatus] = useState<Record<string, FormLinkStatus>>(initialFormLinkStatus);

  const hasMissingForms = (sessionId: string, status: string) => {
    if (status !== "Completed") return false;
    const completion = completionRows.find((item) => item.sessionId === sessionId);
    if (!completion) return false;
    return (
      completion.feedbackSubmissions < completion.eligibleParticipants ||
      !facilitatorFeedbackSubmitted(sessionId, user?.email)
    );
  };

  const rows = allRows.filter((row) =>
    !statusFilter
      ? true
      : statusFilter === "Completed"
        ? row.status === "Completed"
        : row.status !== "Completed",
  );

  const cols: Column<(typeof rows)[number]>[] = [
    {
      key: "title",
      header: "Session",
      cell: (row) => (
        <div>
          <div className="font-medium">{row.title}</div>
          <div className="text-xs text-muted-foreground">
            {row.cohort} · {row.date} · {row.time}
          </div>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (row) => {
        const missing = hasMissingForms(row.id, row.status);
        return (
          <div className="space-y-1">
            <StatusBadge status={row.status === "Completed" ? "Completed" : "Remaining"} />
            {missing && (
              <div className="text-[11px] font-medium text-destructive">Missing forms</div>
            )}
          </div>
        );
      },
    },
    {
      key: "feedback",
      header: "Participant Feedback",
      cell: (row) => {
        const completion = completionRows.find((item) => item.sessionId === row.id);
        if (!completion || row.status !== "Completed") {
          return <span className="text-xs text-muted-foreground">—</span>;
        }
        const percent = completion.eligibleParticipants
          ? Math.round((completion.feedbackSubmissions / completion.eligibleParticipants) * 100)
          : 0;
        return (
          <div className="space-y-1.5 min-w-40">
            <div className="text-xs tabular-nums">
              {completion.feedbackSubmissions} of {completion.eligibleParticipants} submitted
            </div>
            <div className="flex items-center gap-2">
              <Progress value={percent} className="h-1.5" aria-label={`${percent}% complete`} />
              <span className="text-xs text-muted-foreground tabular-nums w-9">{percent}%</span>
            </div>
          </div>
        );
      },
    },
    {
      key: "facilitatorFeedback",
      header: "Facilitator Feedback",
      cell: (row) =>
        row.status !== "Completed" ? (
          <span className="text-xs text-muted-foreground">—</span>
        ) : facilitatorFeedbackSubmitted(row.id, user?.email) ? (
          <StatusBadge status="Submitted" />
        ) : (
          <StatusBadge status="Not submitted" />
        ),
    },
    {
      key: "formLink",
      header: "Form Link",
      cell: (row) => {
        const status = linkStatus[row.id] ?? "Not Sent";
        return (
          <div className="flex items-center gap-2">
            <StatusBadge status={status} />
            {status === "Not Sent" && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-7 text-xs px-2"
                onClick={() => setLinkStatus((prev) => ({ ...prev, [row.id]: "Requested" }))}
              >
                <Send className="h-3 w-3 mr-1" /> Request Link
              </Button>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <>
      <PageHeader
        title="Sessions"
        description={`${progress.completed} completed · ${progress.remaining} remaining. Highlighted rows have missing forms.`}
        actions={<SampleDataBadge />}
      />
      <DataTable
        key={statusFilter}
        rows={rows}
        columns={cols}
        searchableKeys={["title", "cohort", "status"]}
        pageSize={8}
        rightSlot={
          <FilterSelect
            label="Statuses"
            value={statusFilter}
            options={["Completed", "Remaining"]}
            onChange={setStatusFilter}
          />
        }
        rowClassName={(row) =>
          hasMissingForms(row.id, row.status) ? "bg-warning/10 hover:bg-warning/15" : undefined
        }
      />
    </>
  );
}
