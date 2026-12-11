import { z } from "zod";
import { participants, programs } from "./mock-data";

export const PARTNER_ID = "ORG-DEMO-01";
export const partnerOrganisation = {
  id: PARTNER_ID,
  name: "Community Pathways (Demo)",
  type: "Community organisation — fictional demo",
  address: "Not provided in demo records",
  website: "Not provided",
  contact: "Alex Morgan",
  email: "partner@demo.com",
  phone: "Not provided",
  designation: "Partner liaison (Demo)",
  partnershipStatus: "Demo partnership",
  mouStatus: "Active (Demo)",
  mouStartDate: "2026-02-01",
  mouExpiryDate: "2027-01-15",
  documents: [] as { name: string; url: string }[],
};
/** Organisation name for a partner account; requests carry only the partner id. */
export function organisationName(partnerId: string | undefined) {
  return partnerId === partnerOrganisation.id ? partnerOrganisation.name : "";
}
export const partnerPrograms = programs.map(({ id, name, cohort }) => ({ id, name, cohort }));
export type ReferralStatus = "Pending" | "Accepted" | "Rejected" | "Enrolled";
export type EnrolmentStatus = "Waiting to Enrol" | "In Progress" | "Completed" | "Not Enrolled";
export type ReferralClassification = "Internal Referral" | "External Referral";
export type PartnerReferral = { id: string; partnerId: string; participantId: string; name: string; date: string; program: string; programId: string; cohort: string; classification: ReferralClassification; status: ReferralStatus };
export type PartnerEnrolment = { id: string; partnerId: string; participantId: string; name: string; programId: string; program: string; status: EnrolmentStatus; progress: number; sessionsAttended: number; completionDate?: string };
const aisha = participants.find(p => p.id === "P-001");
const marcus = participants.find(p => p.id === "P-002");
const priya = participants.find(p => p.id === "P-003");
const emma = participants.find(p => p.id === "P-005");
// Only explicitly approved fields are projected into this independent fictional dataset.
export const partnerReferrals: PartnerReferral[] = [
  { id: "PR-1042", partnerId: PARTNER_ID, participantId: "P-001", name: aisha?.name ?? "Aisha Khan", date: "2026-05-18", program: "Resilience 8-Week", programId: "PRG-01", cohort: "C-24A", classification: "External Referral", status: "Enrolled" },
  { id: "PR-1041", partnerId: PARTNER_ID, participantId: "P-002", name: marcus?.name ?? "Marcus Johnson", date: "2026-05-17", program: "Career Foundations", programId: "PRG-02", cohort: "C-24B", classification: "External Referral", status: "Accepted" },
  { id: "PR-1040", partnerId: PARTNER_ID, participantId: "P-003", name: priya?.name ?? "Priya Sharma", date: "2026-05-15", program: "Resilience 8-Week", programId: "PRG-01", cohort: "C-24A", classification: "Internal Referral", status: "Enrolled" },
  { id: "PR-1039", partnerId: PARTNER_ID, participantId: "P-005", name: emma?.name ?? "Emma Wright", date: "2026-05-12", program: "Wellness Track", programId: "PRG-03", cohort: "C-23F", classification: "External Referral", status: "Pending" },
  { id: "PR-1038", partnerId: PARTNER_ID, participantId: "P-002", name: marcus?.name ?? "Marcus Johnson", date: "2026-05-10", program: "Wellness Track", programId: "PRG-03", cohort: "", classification: "Internal Referral", status: "Rejected" },
  { id: "PR-OTHER", partnerId: "ORG-DEMO-02", participantId: "P-OTHER", name: "Other organisation participant", date: "2026-05-18", program: "Wellness Track", programId: "PRG-03", cohort: "", classification: "External Referral", status: "Enrolled" },
];
export const partnerEnrolments: PartnerEnrolment[] = [
  { id: "EN-001", partnerId: PARTNER_ID, participantId: "P-001", name: aisha?.name ?? "Aisha Khan", programId: "PRG-01", program: "Resilience 8-Week", status: "In Progress", progress: aisha?.progress ?? 75, sessionsAttended: 6 },
  { id: "EN-002", partnerId: PARTNER_ID, participantId: "P-002", name: marcus?.name ?? "Marcus Johnson", programId: "PRG-02", program: "Career Foundations", status: "Waiting to Enrol", progress: 0, sessionsAttended: 0 },
  { id: "EN-003", partnerId: PARTNER_ID, participantId: "P-003", name: priya?.name ?? "Priya Sharma", programId: "PRG-01", program: "Resilience 8-Week", status: "Completed", progress: 100, sessionsAttended: 8, completionDate: "2026-05-26" },
  { id: "EN-004", partnerId: PARTNER_ID, participantId: "P-005", name: emma?.name ?? "Emma Wright", programId: "PRG-03", program: "Wellness Track", status: "Not Enrolled", progress: 0, sessionsAttended: 0 },
  { id: "EN-OTHER", partnerId: "ORG-DEMO-02", participantId: "P-OTHER", name: "Other organisation participant", programId: "PRG-03", program: "Wellness Track", status: "Completed", progress: 100, sessionsAttended: 8 },
];
export type PartnerRequest = { id: string; partnerId: string; type: "Referral Link" | "Support"; contact: string; date: string; program: string; classification: ReferralClassification | ""; status: "Submitted" | "Under Review" | "Link Sent" | "Form Received"; participantName: string; participantEmail: string; participantPhone: string; referralReason: string; subject: string; message: string };
export const demoRequests: PartnerRequest[] = [
  { id: "REQ-DEMO-001", partnerId: PARTNER_ID, type: "Referral Link", contact: "Alex Morgan", date: "2026-05-19T10:00:00Z", program: "Career Foundations", classification: "External Referral", status: "Under Review", participantName: "Jordan Lee", participantEmail: "jordan.lee@example.com", participantPhone: "", referralReason: "Looking for support returning to work.", subject: "", message: "Please share the program referral form." },
  { id: "REQ-DEMO-002", partnerId: PARTNER_ID, type: "Referral Link", contact: "Alex Morgan", date: "2026-05-16T10:00:00Z", program: "Resilience 8-Week", classification: "Internal Referral", status: "Link Sent", participantName: "Sam Rivera", participantEmail: "sam.rivera@example.com", participantPhone: "", referralReason: "Interested in building resilience skills.", subject: "", message: "Illustrative internal-team update; no email was sent." },
];
export function ownRecords<T extends { partnerId: string }>(rows: readonly T[], partnerId: string | undefined): T[] {
  return partnerId ? rows.filter(row => row.partnerId === partnerId) : [];
}
export type ReportFilters = { from?: string; to?: string; program?: string; status?: string };
export function scopeReport(referrals: PartnerReferral[], enrolments: PartnerEnrolment[], filters: ReportFilters) {
  const scopedReferrals = referrals.filter(r => (!filters.from || r.date >= filters.from) && (!filters.to || r.date <= filters.to) && (!filters.program || r.program === filters.program) && (!filters.status || r.status === filters.status));
  const scopedEnrolments = enrolments.filter(e => scopedReferrals.some(r => r.participantId === e.participantId && r.programId === e.programId));
  return { referrals: scopedReferrals, enrolments: scopedEnrolments };
}
export function partnerTotals(referrals: PartnerReferral[], enrolments: PartnerEnrolment[]) {
  const completed = enrolments.filter(e => e.status === "Completed");
  const inProgress = enrolments.filter(e => e.status === "In Progress");
  return {
    totalReferrals: referrals.length,
    pendingReferrals: referrals.filter(r => r.status === "Pending").length,
    acceptedReferrals: referrals.filter(r => r.status === "Accepted").length,
    rejectedReferrals: referrals.filter(r => r.status === "Rejected").length,
    enrolledReferrals: referrals.filter(r => r.status === "Enrolled").length,
    uniqueParticipants: new Set(referrals.map(r => r.participantId)).size,
    enrolledParticipants: new Set(enrolments.filter(e => e.status === "In Progress" || e.status === "Completed").map(e => e.participantId)).size,
    activeParticipants: new Set(inProgress.map(e => e.participantId)).size,
    inProgress: new Set(inProgress.map(e => e.participantId)).size,
    completedParticipants: new Set(completed.map(e => e.participantId)).size,
    completedEnrolments: completed.length,
  };
}
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** Referral counts per calendar month, oldest first, including empty months in between. */
export function referralsByMonth(referrals: readonly { date: string }[]) {
  const keys = referrals.map(r => r.date.slice(0, 7)).sort();
  const first = keys[0], last = keys.at(-1);
  if (!first || !last) return [];
  const out: { month: string; Referrals: number }[] = [];
  let year = Number(first.slice(0, 4)), month = Number(first.slice(5, 7));
  for (;;) {
    const key = `${year}-${String(month).padStart(2, "0")}`;
    if (key > last) break;
    out.push({ month: `${monthNames[month - 1] ?? ""} ${year}`, Referrals: keys.filter(k => k === key).length });
    month += 1; if (month > 12) { month = 1; year += 1; }
  }
  return out;
}
export const requestSchema = z.object({
  type: z.enum(["Referral Link", "Support"]),
  program: z.string(),
  classification: z.enum(["Internal Referral", "External Referral"]).or(z.literal("")),
  participantName: z.string(), participantEmail: z.string(), participantPhone: z.string(), referralReason: z.string(),
  subject: z.string(), message: z.string(),
}).superRefine((v, ctx) => {
  const issue = (path: string, message: string) => ctx.addIssue({ code: z.ZodIssueCode.custom, path: [path], message });
  if (v.type === "Referral Link") {
    if (!partnerPrograms.some(p => p.name === v.program) && v.program !== "Not Sure") issue("program", "Choose an intended program.");
    if (!v.classification) issue("classification", "Choose Internal Referral or External Referral.");
    if (!v.participantName.trim()) issue("participantName", "Enter the participant’s name.");
    if (!z.string().email().safeParse(v.participantEmail.trim()).success) issue("participantEmail", "Enter a valid participant email.");
    if (v.participantPhone.trim() && !/^[+\d][\d\s()-]{5,}$/.test(v.participantPhone.trim())) issue("participantPhone", "Enter a valid phone number.");
    if (!v.referralReason.trim()) issue("referralReason", "Enter the reason for this referral.");
  } else {
    if (!v.subject.trim()) issue("subject", "Enter a subject.");
    if (!v.message.trim()) issue("message", "Enter your message.");
  }
});
export type RequestInput = z.infer<typeof requestSchema>;
export function createDemoRequest(input: RequestInput, identity: { partnerId: string; name: string; email: string }, id: string, date: string): PartnerRequest {
  const data = requestSchema.parse(input);
  if (!identity.partnerId) throw new Error("Partner organisation is required.");
  return { ...data, id, partnerId: identity.partnerId, contact: identity.name, date, status: "Submitted", program: data.type === "Support" ? "" : data.program, classification: data.type === "Support" ? "" : data.classification, participantEmail: data.type === "Support" ? "" : data.participantEmail.trim(), participantName: data.type === "Support" ? "" : data.participantName.trim(), participantPhone: data.type === "Support" ? "" : data.participantPhone.trim(), referralReason: data.type === "Support" ? "" : data.referralReason.trim() };
}
const storedRequestSchema = z.object({ id: z.string().startsWith("REQ-"), partnerId: z.string(), type: z.enum(["Referral Link", "Support"]), contact: z.string(), date: z.string().datetime(), program: z.string(), classification: z.enum(["Internal Referral", "External Referral"]).or(z.literal("")).default(""), status: z.literal("Submitted"), participantName: z.string().default(""), participantEmail: z.string().default(""), participantPhone: z.string().default(""), referralReason: z.string().default(""), subject: z.string(), message: z.string() });
export function readStoredRequests(raw: string | null, partnerId: string) {
  const parsed = z.array(storedRequestSchema).safeParse(raw ? JSON.parse(raw) : []);
  if (!parsed.success) throw new Error("Saved demo requests could not be read.");
  return ownRecords(parsed.data, partnerId);
}
export function mouExpirationStatus(expiryDate: string, today: string) {
  const daysRemaining = Math.ceil((Date.parse(`${expiryDate}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000);
  return { daysRemaining, upcoming: daysRemaining >= 0 && daysRemaining <= 60, expired: daysRemaining < 0 };
}
export function personaHome(persona: "coach" | "facilitator" | "partner") {
  return persona === "partner" ? "/partner" : persona === "coach" ? "/coach" : "/facilitator";
}
export function partnerHead(title: string, description: string) {
  const fullTitle = `${title} · Referral Partner · Partner Portal`;
  return { meta: [{ title: fullTitle }, { name: "description", content: description }, { property: "og:title", content: fullTitle }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] };
}
