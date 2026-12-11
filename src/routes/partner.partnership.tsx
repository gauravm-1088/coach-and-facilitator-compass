import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, Download, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/portal/PageHeader";
import { SampleDataBadge } from "@/components/portal/SampleDataBadge";
import { DetailFields, Section } from "@/components/partner/PartnerControls";
import { mouExpirationStatus, partnerHead, partnerOrganisation as org } from "@/lib/partner-data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/partner/partnership")({
  head: () => partnerHead("My Partnership & MOU", "Partnership details, sample MOU dates and upcoming expiration notifications."),
  component: Partnership,
});

function Partnership() {
  const today = new Date().toISOString().slice(0, 10);
  const expiration = mouExpirationStatus(org.mouExpiryDate, today);
  return <>
    <PageHeader title="My Partnership & MOU" description="Organisation and partnership information — fictional demo profile." actions={<SampleDataBadge />} />
    <Section title="MOU Expiration Notifications">
      <div role="status" className={`rounded-md border p-4 flex items-start gap-3 ${expiration.upcoming ? "border-warning/40 bg-warning/10" : expiration.expired ? "border-destructive/30 bg-destructive/10" : "border-border bg-muted/40"}`}>
        <CalendarClock className="h-5 w-5 shrink-0" />
        <div><p className="text-sm font-medium">{expiration.upcoming ? `MOU expires in ${expiration.daysRemaining} days` : expiration.expired ? "MOU expiration date has passed" : "No upcoming MOU expiration within 60 days"}</p><p className="text-sm text-muted-foreground mt-1">Demo MOU expiry date: {org.mouExpiryDate}.{expiration.upcoming ? " Please plan the renewal with your partnership contact." : ""}</p></div>
      </div>
    </Section>
    <Section title="Organisation Details"><DetailFields fields={[["Organisation Name", org.name], ["Organisation Type", org.type], ["Address", org.address], ["Website", org.website], ["Main Contact", org.contact], ["Contact Email", org.email], ["Contact Phone", org.phone]]} /></Section>
    <Section title="Partner Contacts"><DetailFields fields={[["Contact Name", org.contact], ["Designation", org.designation], ["Email", org.email], ["Phone", org.phone]]} /></Section>
    <Section title="Partnership Information"><DetailFields fields={[["Partnership Status", org.partnershipStatus], ["MOU Status", org.mouStatus], ["MOU Start Date", org.mouStartDate], ["MOU Expiry Date", org.mouExpiryDate]]} /></Section>
    <Section title="Agreement Documents">{org.documents.length ? org.documents.map(d => <div key={d.url} className="flex flex-wrap items-center gap-3"><span>{d.name}</span><Button asChild variant="outline" size="sm"><a href={d.url} target="_blank" rel="noreferrer"><ExternalLink className="h-4 w-4" />View</a></Button><Button asChild variant="outline" size="sm"><a href={d.url} download><Download className="h-4 w-4" />Download</a></Button></div>) : <p className="text-sm text-muted-foreground">No agreement documents are available in the demo records.</p>}</Section>
  </>;
}
