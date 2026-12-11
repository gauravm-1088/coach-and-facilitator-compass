import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/portal/PageHeader";
import { DataTable } from "@/components/portal/DataTable";
import { usePartner } from "@/components/partner/PartnerProvider";
import { FilterSelect, RequestAction, Section } from "@/components/partner/PartnerControls";
import { requestColumns } from "@/components/partner/PartnerColumns";
import { RequestForm } from "@/components/partner/RequestForm";
import { partnerHead } from "@/lib/partner-data";
export const Route = createFileRoute("/partner/requests")({ validateSearch: (s: Record<string, unknown>): { form?: "referral" | "support" } => s['form'] === "referral" || s['form'] === "support" ? { form: s['form'] } : {}, head: () => partnerHead("Referral Requests & Support", "Request referral links and save support requests in isolated demo storage."), component: Requests });
function Requests() {
  const { requests, save } = usePartner(); const { form } = Route.useSearch(); const navigate = useNavigate();
  const [type, setType] = useState(""); const [status, setStatus] = useState(""); const [saved, setSaved] = useState<{ id: string; support: boolean } | null>(null);
  const close = () => navigate({ to: "/partner/requests", search: {} });
  const rows = requests.filter(r => (!type || r.type === type) && (!status || r.status === status));
  return <><PageHeader title="Referral Requests & Support" description="Referral-link requests and general support for your organisation." />
    {saved && <div role="status" className="mb-6 border border-success/30 bg-success/10 rounded-md p-4 text-sm"><p>{saved.support ? "Demo support request saved successfully. No real support notification has been sent." : "Your referral link request has been submitted successfully. This is a demo request. No email or Salesforce notification has been sent."}</p><Link className="text-primary underline break-all" to="/partner/requests/$id" params={{ id: saved.id }}>View submitted request</Link></div>}
    <div className="grid sm:grid-cols-2 gap-6 mb-6 border-y border-border py-5"><Section title="Referral Link Requests"><RequestAction /></Section><Section title="General Support Requests"><RequestAction support /></Section></div>
    <Section title="Previous Requests"><DataTable key={`${type}-${status}`} rows={rows} columns={requestColumns} searchableKeys={["id", "program", "subject", "type", "participantName"]} pageSize={5} sortable rightSlot={<div className="flex flex-col sm:flex-row gap-2"><FilterSelect label="Request Types" value={type} options={["Referral Link", "Support"]} onChange={setType} /><FilterSelect label="Statuses" value={status} options={["Submitted", "Under Review", "Link Sent", "Form Received"]} onChange={setStatus} /></div>} /></Section>
    {form && <RequestForm key={form} type={form === "support" ? "Support" : "Referral Link"} save={save} onClose={close} onSaved={id => { setSaved({ id, support: form === "support" }); close(); }} />}
  </>;
}
