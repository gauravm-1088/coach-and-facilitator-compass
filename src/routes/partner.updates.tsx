import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/portal/PageHeader";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { usePartner } from "@/components/partner/PartnerProvider";
import { Button } from "@/components/ui/button";
import { partnerHead } from "@/lib/partner-data";
export const Route = createFileRoute("/partner/updates")({ head: () => partnerHead("Updates", "Illustrative referral and request activity from your organisation’s demo records."), component: Updates });
function Updates() {
  const { referrals, requests, enrolments } = usePartner();
  const updates = [
    ...referrals.map(r => ({ id: r.id, kind: "referral" as const, title: `Referral ${r.status.toLowerCase()}`, description: `${r.name} · ${r.program}`, date: r.date, status: r.status })),
    ...requests.map(r => ({ id: r.id, kind: "request" as const, title: r.type === "Support" ? "Support request saved" : r.status === "Link Sent" ? "Jotform link marked as sent (Demo)" : r.status === "Under Review" ? "Referral request reviewed (Demo)" : "Referral link request saved", description: r.type === "Support" ? r.subject : r.program, date: r.date, status: r.status })),
    ...enrolments.filter(e => e.status === "Completed" && e.completionDate).flatMap(e => { const referral = referrals.find(r => r.participantId === e.participantId && r.programId === e.programId); return referral ? [{ id: referral.id, kind: "referral" as const, title: "Program completion recorded (Demo)", description: `${e.name} · ${e.program}`, date: e.completionDate ?? "", status: e.status }] : []; }),
  ].sort((a,b) => b.date.localeCompare(a.date));
  return <><PageHeader title="Updates" description="Demo activity from your organisation’s referrals and requests. Live notifications are not connected." /><div className="divide-y divide-border border-y border-border">{updates.map((u,i) => <article key={`${u.kind}-${u.id}-${i}`} className="flex items-start gap-4 py-5"><Bell className="h-5 w-5 text-partner shrink-0 mt-1" /><div className="flex-1 min-w-0"><div className="flex flex-wrap gap-2 items-center"><h2 className="text-sm font-semibold">{u.title}</h2><StatusBadge status={u.status} /></div><p className="text-sm text-muted-foreground mt-1">{u.description}</p><p className="text-xs text-muted-foreground mt-2 break-all">{u.date.slice(0,10)} · {u.id} · Demo update</p></div><Button asChild variant="ghost" size="icon" aria-label={`View update ${u.id}`}>{u.kind === "request" ? <Link to="/partner/requests/$id" params={{ id: u.id }}><ArrowRight className="h-4 w-4" /></Link> : <Link to="/partner/referrals/$id" params={{ id: u.id }}><ArrowRight className="h-4 w-4" /></Link>}</Button></article>)}</div></>;
}
