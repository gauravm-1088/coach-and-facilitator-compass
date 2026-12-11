import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { usePartner } from "@/components/partner/PartnerProvider";
import { PartnerTable } from "@/components/partner/PartnerControls";
import { enrolmentColumns } from "@/components/partner/PartnerColumns";
import { partnerHead } from "@/lib/partner-data";
export const Route = createFileRoute("/partner/progress")({ head: () => partnerHead("Participant Progress", "Approved enrolment progress and attendance for your referred participants."), component: ProgressPage });
function ProgressPage() { const { enrolments } = usePartner(); return <><PageHeader title="Participant Progress" description="Approved program progress and session attendance." /><PartnerTable rows={enrolments} columns={enrolmentColumns} searchableKeys={["name", "program"]} statuses={["Waiting to Enrol", "In Progress", "Completed", "Not Enrolled"]} /></>; }
