import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Eye, MessageSquare, Plus } from "lucide-react";
import { PageHeader } from "@/components/portal/PageHeader";
import { SampleDataBadge } from "@/components/portal/SampleDataBadge";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { StatusBadge } from "@/components/portal/StatusBadge";
import { RequestForm } from "@/components/partner/RequestForm";
import { FilterSelect, Section } from "@/components/partner/PartnerControls";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth";
import type { RequestInput } from "@/lib/partner-data";
import {
  createFacilitatorRequest,
  facilitatorDemoRequests,
  facilitatorHead,
  ownFacilitatorRequests,
  readFacilitatorRequests,
  type FacilitatorRequest,
} from "@/lib/facilitator-portal-data";

export const Route = createFileRoute("/facilitator/requests")({
  head: () =>
    facilitatorHead(
      "Requests",
      "Request participant referrals and ask about missing Jotform feedback links.",
    ),
  component: FacilitatorRequestsPage,
});

function FacilitatorRequestsPage() {
  const { user } = useAuth();
  const email = user?.email?.trim().toLowerCase() ?? "";
  const storageKey = `pp.facilitator.requests.v1.${email || "none"}`;

  const [stored, setStored] = useState<FacilitatorRequest[]>([]);
  const [formType, setFormType] = useState<"Referral Link" | "Support" | null>(null);
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [savedBanner, setSavedBanner] = useState<{ id: string; support: boolean } | null>(null);
  const [selected, setSelected] = useState<FacilitatorRequest | null>(null);

  useEffect(() => {
    try {
      setStored(email ? readFacilitatorRequests(localStorage.getItem(storageKey), email) : []);
    } catch {
      setStored([]);
    }
  }, [email, storageKey]);

  const allOwnRequests = ownFacilitatorRequests(
    [...facilitatorDemoRequests, ...stored],
    user?.email,
  );
  const rows = allOwnRequests.filter(
    (r) => (!typeFilter || r.type === typeFilter) && (!statusFilter || r.status === statusFilter),
  );

  const saveRequest = (input: RequestInput) => {
    if (!user || !email) throw new Error("Sign in as a facilitator to submit a request.");
    const fresh = readFacilitatorRequests(localStorage.getItem(storageKey), email);
    const created = createFacilitatorRequest(
      input,
      { email, name: user.name },
      `REQ-${crypto.randomUUID()}`,
      new Date().toISOString(),
    );
    const next = [...fresh, created];
    localStorage.setItem(storageKey, JSON.stringify(next));
    setStored(next);
    return created;
  };

  const columns: Column<FacilitatorRequest>[] = [
    {
      key: "id",
      header: "Request ID",
      cell: (r) => (
        <button
          type="button"
          className="text-primary font-medium hover:underline"
          onClick={() => setSelected(r)}
        >
          {r.id.startsWith("REQ-FAC-DEMO") ? r.id : `${r.id.slice(0, 12)}…`}
        </button>
      ),
    },
    { key: "type", header: "Request Type" },
    { key: "date", header: "Submission Date", cell: (r) => r.date.slice(0, 10) },
    {
      key: "program",
      header: "Program / Subject",
      cell: (r) => (r.type === "Support" ? r.subject : r.program) || "—",
    },
    {
      key: "classification",
      header: "Classification",
      cell: (r) => r.classification || "—",
    },
    { key: "status", header: "Current Status", cell: (r) => <StatusBadge status={r.status} /> },
    {
      key: "action",
      header: "Details",
      cell: (r) => (
        <Button
          variant="ghost"
          size="icon"
          aria-label={`View request ${r.id}`}
          onClick={() => setSelected(r)}
        >
          <Eye className="h-4 w-4" />
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Requests"
        description="Submit participant referral requests or ask if a Jotform feedback link has not been received."
        actions={<SampleDataBadge />}
      />

      {savedBanner && (
        <div role="status" className="mb-6 border border-success/30 bg-success/10 rounded-md p-4 text-sm">
          <p>
            {savedBanner.support
              ? "Your Jotform link / support request has been saved in demo storage. No real email or Salesforce notification has been sent."
              : "Your referral request has been submitted successfully in demo storage. No email or Salesforce notification has been sent."}
          </p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-6 mb-6 border-y border-border py-5">
        <Section title="Referral Link Requests">
          <Button size="sm" onClick={() => setFormType("Referral Link")}>
            <Plus className="h-4 w-4 mr-2" /> Request a New Referral
          </Button>
        </Section>
        <Section title="Missing Jotform Link / Support">
          <Button size="sm" variant="outline" onClick={() => setFormType("Support")}>
            <MessageSquare className="h-4 w-4 mr-2" /> Ask for Missing Jotform Link / Support
          </Button>
        </Section>
      </div>

      <Section title="My Past Requests">
        <DataTable
          key={`${typeFilter}-${statusFilter}`}
          rows={rows}
          columns={columns}
          searchableKeys={["id", "program", "subject", "type", "participantName", "classification"]}
          pageSize={5}
          sortable
          rightSlot={
            <div className="flex flex-col sm:flex-row gap-2">
              <FilterSelect
                label="Request Types"
                value={typeFilter}
                options={["Referral Link", "Support"]}
                onChange={setTypeFilter}
              />
              <FilterSelect
                label="Statuses"
                value={statusFilter}
                options={["Submitted", "Under Review", "Link Sent", "Form Received"]}
                onChange={setStatusFilter}
              />
            </div>
          }
        />
      </Section>

      {formType && (
        <RequestForm
          key={formType}
          type={formType}
          save={saveRequest}
          onClose={() => setFormType(null)}
          onSaved={(id) => {
            setSavedBanner({ id, support: formType === "Support" });
            setFormType(null);
          }}
        />
      )}

      <Dialog open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="sm:max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {selected.type === "Support" ? selected.subject : "Referral Link Request"}
                </DialogTitle>
                <DialogDescription>{selected.id}</DialogDescription>
              </DialogHeader>
              <dl className="grid grid-cols-2 gap-4 text-sm py-2">
                <div>
                  <dt className="text-xs text-muted-foreground">Request Type</dt>
                  <dd className="font-medium mt-0.5">{selected.type}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Submission Date</dt>
                  <dd className="font-medium mt-0.5">{selected.date.slice(0, 10)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Facilitator</dt>
                  <dd className="font-medium mt-0.5">{selected.facilitatorName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Status</dt>
                  <dd className="mt-0.5">
                    <StatusBadge status={selected.status} />
                  </dd>
                </div>
                {selected.type === "Referral Link" ? (
                  <>
                    <div>
                      <dt className="text-xs text-muted-foreground">Intended Program</dt>
                      <dd className="font-medium mt-0.5">{selected.program}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Classification</dt>
                      <dd className="font-medium mt-0.5">{selected.classification || "—"}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Participant Name</dt>
                      <dd className="font-medium mt-0.5">{selected.participantName || "—"}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Participant Email</dt>
                      <dd className="font-medium mt-0.5">{selected.participantEmail || "—"}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-xs text-muted-foreground">Reason for Referral</dt>
                      <dd className="font-medium mt-0.5">{selected.referralReason || "—"}</dd>
                    </div>
                  </>
                ) : (
                  <div className="col-span-2">
                    <dt className="text-xs text-muted-foreground">Subject</dt>
                    <dd className="font-medium mt-0.5">{selected.subject}</dd>
                  </div>
                )}
                <div className="col-span-2">
                  <dt className="text-xs text-muted-foreground">Message</dt>
                  <dd className="font-medium mt-0.5 whitespace-pre-wrap">
                    {selected.message || "No message provided"}
                  </dd>
                </div>
              </dl>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
