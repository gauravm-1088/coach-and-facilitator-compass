import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { usePartner } from "@/components/partner/PartnerProvider";
import { DetailFields, EmptyRecord, ProgressValue } from "@/components/partner/PartnerControls";
import { partnerHead } from "@/lib/partner-data";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/partner/progress_/$id")({ head: () => partnerHead("Participant Progress Details", "Approved read-only program progress and session attendance."), component: Details });
function Details() { const { id } = Route.useParams(); const { enrolments } = usePartner(); const row = enrolments.find(e => e.id === id); if (!row) return <EmptyRecord kind="Participant" />; return <><PageHeader title={row.name} description={row.program} /><Button asChild variant="outline" size="sm" className="mb-4"><Link to="/partner/progress">Back to Participant Progress</Link></Button><DetailFields fields={[["Participant Name", row.name], ["Program", row.program], ["Current Status", <StatusBadge status={row.status} />], ["Progress Percentage", <ProgressValue value={row.progress} />], ["Sessions Attended", row.sessionsAttended], ...(row.status === "Completed" ? [["Completion Date", row.completionDate ?? "Not recorded"] as [string, string]] : [])]} /></>; }
