import { useState, type FormEvent } from "react";
import { partnerPrograms, requestSchema, type RequestInput } from "@/lib/partner-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Send } from "lucide-react";
export function RequestForm({ type, onClose, onSaved, save }: { type: "Referral Link" | "Support"; onClose: () => void; onSaved: (id: string) => void; save: (input: RequestInput) => { id: string } }) {
  const [values, setValues] = useState<RequestInput>({ type, program: "", classification: "", participantName: "", participantEmail: "", participantPhone: "", referralReason: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const field = (key: keyof RequestInput, value: string) => setValues(v => ({ ...v, [key]: value }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = requestSchema.safeParse(values);
    if (!parsed.success) { setErrors(Object.fromEntries(parsed.error.issues.map(i => [i.path[0], i.message]))); return; }
    setErrors({}); setSaving(true);
    try { const result = save(parsed.data); onSaved(result.id); }
    catch { setErrors({ save: "Your request could not be submitted. Check that browser storage is available and try again." }); setSaving(false); }
  };
  const error = (key: string) => errors[key] ? <p id={`error-${key}`} role="alert" className="text-xs text-destructive">{errors[key]}</p> : null;
  const textField = (key: "subject" | "participantName" | "participantEmail" | "participantPhone", label: string, inputType = "text") => <div className="space-y-2"><Label htmlFor={key}>{label}</Label><Input id={key} type={inputType} value={values[key]} onChange={e => field(key, e.target.value)} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `error-${key}` : undefined} />{error(key)}</div>;
  return <Dialog open onOpenChange={open => { if (!open && !saving) onClose(); }}><DialogContent className="max-h-[90dvh] overflow-y-auto w-[calc(100%-2rem)] sm:max-w-lg"><DialogHeader><DialogTitle>{type === "Referral Link" ? "Request a New Referral" : "Submit a Support Request"}</DialogTitle><DialogDescription>Demo request · no Salesforce notification or email delivery.</DialogDescription></DialogHeader><form noValidate onSubmit={submit} className="space-y-4">
    {type === "Referral Link" ? <>
      <div className="space-y-2"><Label htmlFor="program">Intended Program</Label><Select value={values.program} onValueChange={v => field("program", v)}><SelectTrigger id="program" aria-invalid={Boolean(errors['program'])} aria-describedby={errors['program'] ? "error-program" : undefined}><SelectValue placeholder="Select a program" /></SelectTrigger><SelectContent>{partnerPrograms.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}<SelectItem value="Not Sure">Not Sure</SelectItem></SelectContent></Select>{error("program")}</div>
      <div className="space-y-2"><Label htmlFor="classification">Referral Classification</Label><Select value={values.classification} onValueChange={v => field("classification", v)}><SelectTrigger id="classification" aria-invalid={Boolean(errors['classification'])} aria-describedby={errors['classification'] ? "error-classification" : undefined}><SelectValue placeholder="Select a classification" /></SelectTrigger><SelectContent><SelectItem value="Internal Referral">Internal Referral</SelectItem><SelectItem value="External Referral">External Referral</SelectItem></SelectContent></Select>{error("classification")}</div>
      <fieldset className="space-y-4 border-t border-border pt-4"><legend className="text-sm font-semibold">Additional Details</legend>
        {textField("participantName", "Participant Name")}{textField("participantEmail", "Participant Email", "email")}{textField("participantPhone", "Participant Phone (optional)", "tel")}
        <div className="space-y-2"><Label htmlFor="referralReason">Reason for Referral</Label><Textarea id="referralReason" value={values.referralReason} onChange={e => field("referralReason", e.target.value)} rows={3} aria-invalid={Boolean(errors['referralReason'])} aria-describedby={errors['referralReason'] ? "error-referralReason" : undefined} />{error("referralReason")}</div>
      </fieldset>
    </> : textField("subject", "Subject")}
    <div className="space-y-2"><Label htmlFor="requestMessage">{type === "Support" ? "Message" : "Optional Message"}</Label><Textarea id="requestMessage" value={values.message} onChange={e => field("message", e.target.value)} rows={3} aria-invalid={Boolean(errors['message'])} aria-describedby={errors['message'] ? "error-message" : undefined} />{error("message")}</div>
    {error("save")}<div className="flex justify-end gap-2"><Button type="button" variant="outline" onClick={onClose} disabled={saving}>Cancel</Button><Button type="submit" disabled={saving}><Send className="h-4 w-4" />{saving ? "Submitting…" : "Submit Request"}</Button></div>
  </form></DialogContent></Dialog>;
}
