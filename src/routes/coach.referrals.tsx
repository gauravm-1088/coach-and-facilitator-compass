import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { referrals } from "@/lib/mock-data";

export const Route = createFileRoute("/coach/referrals")({
  component: ReferralsPage,
});

function ReferralsPage() {
  const cols: Column<(typeof referrals)[number]>[] = [
    { key: "id", header: "Referral ID" },
    { key: "name", header: "Participant" },
    { key: "program", header: "Program" },
    { key: "cohort", header: "Cohort" },
    { key: "source", header: "Source" },
    { key: "date", header: "Date" },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <>
      <PageHeader
        title="Referrals"
        description="View, search and manage all participant referrals across programs."
        actions={
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" /> New referral
          </Button>
        }
      />
      <DataTable
        rows={referrals}
        columns={cols}
        searchableKeys={["name", "program", "cohort", "source", "status", "id"]}
      />
    </>
  );
}
