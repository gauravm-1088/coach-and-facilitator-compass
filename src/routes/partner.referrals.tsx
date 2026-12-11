import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { usePartner } from "@/components/partner/PartnerProvider";
import { PartnerTable, RequestAction } from "@/components/partner/PartnerControls";
import { referralColumns } from "@/components/partner/PartnerColumns";
import { partnerHead } from "@/lib/partner-data";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/partner/referrals")({ validateSearch: (s: Record<string, unknown>): { q?: string } => typeof s['q'] === "string" ? { q: s['q'] } : {}, head: () => partnerHead("My Referrals", "Search and track referrals from your organisation."), component: Referrals });
function Referrals() { const { referrals } = usePartner(); const { q } = Route.useSearch(); return <><PageHeader title="My Referrals" description="Referrals submitted by your organisation." actions={<RequestAction />} />{q && <div className="mb-4 flex gap-2 items-center"><span>Search: {q}</span><Button asChild variant="ghost" size="sm"><Link to="/partner/referrals" search={{}}>Clear</Link></Button></div>}<PartnerTable rows={referrals} columns={referralColumns} searchableKeys={["name", "id"]} query={q ?? ""} statuses={["Pending", "Accepted", "Rejected", "Enrolled"]} /></>; }
