import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { SampleDataBadge } from "@/components/portal/SampleDataBadge";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { useAuth } from "@/lib/auth";
import { ownAttendance } from "@/lib/facilitator-portal-data";

export const Route = createFileRoute("/facilitator/attendance")({
  component: AttendancePage,
});

function AttendancePage() {
  const { user } = useAuth();
  const rows = ownAttendance(user?.email);

  const cols: Column<(typeof rows)[number]>[] = [
    { key: "id", header: "ID" },
    { key: "session", header: "Session" },
    { key: "participant", header: "Participant" },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  ];
  return (
    <>
      <PageHeader
        title="Attendance"
        description="Per-session participant attendance records for your assigned sessions."
        actions={<SampleDataBadge />}
      />
      <DataTable rows={rows} columns={cols} searchableKeys={["session", "participant", "status"]} />
    </>
  );
}
