import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { usePartner } from "@/components/partner/PartnerProvider";
import { DetailFields, EmptyRecord, RequestAction, Section } from "@/components/partner/PartnerControls";
import { partnerHead, partnerOrganisation } from "@/lib/partner-data";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/partner/referrals_/$id")({ head: () => partnerHead("Referral Details", "Partner-visible details of an organisation referral."), component: Details });
function Details() {
  const { id } = Route.useParams(); const { referrals, enrolments } = usePartner();
  const row = referrals.find(r => r.id === id); if (!row) return <EmptyRecord kind="Referral" />;
  const enrolment = enrolments.find(e => e.participantId === row.participantId && e.programId === row.programId);
  return <><PageHeader title={row.id} description={row.name} actions={<RequestAction />} /><Button asChild variant="outline" size="sm" className="mb-4"><Link to="/partner/referrals">Back to My Referrals</Link></Button><DetailFields fields={[["Referral ID", row.id], ["Participant Name", row.name], ["Referral Date", row.date], ["Referring Organisation", partnerOrganisation.name], ["Assigned Program", row.program], ["Cohort", row.cohort], ["Referral Classification", row.classification], ["Referral Status", <StatusBadge status={row.status} />]]} /><Section title="Associated Participant Progress">{enrolment ? <><DetailFields fields={[["Enrolment Status", <StatusBadge status={enrolment.status} />], ["Progress", `${enrolment.progress}%`], ["Sessions Attended", enrolment.sessionsAttended]]} /><Button asChild variant="outline"><Link to="/partner/progress/$id" params={{ id: enrolment.id }}>View Participant Progress</Link></Button></> : <p className="text-muted-foreground">No enrolment progress is recorded for this referral.</p>}</Section></>;
}
