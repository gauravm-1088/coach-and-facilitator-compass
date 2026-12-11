import { Link } from "@tanstack/react-router";
import { StatusBadge } from "@/components/portal/StatusBadge";
import type { Column } from "@/components/portal/DataTable";
import type { PartnerReferral, PartnerEnrolment, PartnerRequest } from "@/lib/partner-data";
import { ProgressValue } from "./PartnerControls";
export const referralColumns: Column<PartnerReferral>[] = [
  { key: "id", header: "Referral ID", cell: r => <Link className="text-primary font-medium hover:underline" to="/partner/referrals/$id" params={{ id: r.id }}>{r.id}</Link> },
  { key: "name", header: "Participant Name" }, { key: "date", header: "Referral Date" }, { key: "program", header: "Program" },
  { key: "classification", header: "Classification", cell: r => <StatusBadge status={r.classification} /> },
  { key: "status", header: "Referral Status", cell: r => <StatusBadge status={r.status} /> },
];
export const enrolmentColumns: Column<PartnerEnrolment>[] = [
  { key: "name", header: "Participant Name", cell: r => <Link className="text-primary font-medium hover:underline" to="/partner/progress/$id" params={{ id: r.id }}>{r.name}</Link> }, { key: "program", header: "Program" }, { key: "progress", header: "Progress", cell: r => <ProgressValue value={r.progress} /> },
  { key: "sessionsAttended", header: "Sessions Attended" }, { key: "status", header: "Current Status", cell: r => <StatusBadge status={r.status} /> },
];
export const requestColumns: Column<PartnerRequest>[] = [
  { key: "id", header: "Request ID", cell: r => <Link className="text-primary font-medium hover:underline" to="/partner/requests/$id" params={{ id: r.id }}>{r.id.startsWith("REQ-DEMO") ? r.id : `${r.id.slice(0, 12)}…`}</Link> },
  { key: "type", header: "Request Type" }, { key: "date", header: "Submission Date", cell: r => r.date.slice(0,10) }, { key: "program", header: "Intended Program", cell: r => r.program || "—" },
  { key: "classification", header: "Classification", cell: r => r.classification ? <StatusBadge status={r.classification} /> : "—" },
  { key: "status", header: "Current Status", cell: r => <StatusBadge status={r.status} /> },
];
