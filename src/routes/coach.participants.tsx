import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Progress } from "@/components/ui/progress";
import { participants } from "@/lib/mock-data";

export const Route = createFileRoute("/coach/participants")({
  component: ParticipantsPage,
});

function ParticipantsPage() {
  const cols: Column<(typeof participants)[number]>[] = [
    { key: "id", header: "ID" },
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    { key: "program", header: "Program" },
    {
      key: "progress",
      header: "Progress",
      cell: (r) => (
        <div className="flex items-center gap-2 min-w-32">
          <Progress value={r.progress} className="h-1.5" />
          <span className="text-xs tabular-nums text-muted-foreground w-9">{r.progress}%</span>
        </div>
      ),
    },
    { key: "lastContact", header: "Last contact" },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  ];
  return (
    <>
      <PageHeader title="Participants" description="People currently enrolled in your coaching programs." />
      <DataTable rows={participants} columns={cols} searchableKeys={["name", "email", "program", "status"]} />
    </>
  );
}
