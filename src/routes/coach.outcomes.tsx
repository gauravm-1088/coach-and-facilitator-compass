import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { outcomes } from "@/lib/mock-data";

export const Route = createFileRoute("/coach/outcomes")({
  component: OutcomesPage,
});

function OutcomesPage() {
  const cols: Column<(typeof outcomes)[number]>[] = [
    { key: "id", header: "ID" },
    { key: "participant", header: "Participant" },
    { key: "milestone", header: "Milestone" },
    { key: "metric", header: "Metric" },
    {
      key: "score",
      header: "Score",
      cell: (r) => (
        <span className="tabular-nums font-medium" style={{ color: r.score >= 7 ? "var(--color-success)" : "var(--color-warning)" }}>
          {r.score.toFixed(1)}
        </span>
      ),
    },
    { key: "recorded", header: "Recorded" },
  ];
  return (
    <>
      <PageHeader
        title="Outcomes"
        description="Recorded outcome metrics and milestone achievements."
        actions={
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" /> Record outcome
          </Button>
        }
      />
      <DataTable rows={outcomes} columns={cols} searchableKeys={["participant", "milestone", "metric"]} />
    </>
  );
}
