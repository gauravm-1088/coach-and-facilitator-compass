import type { ReactNode } from "react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Plus, MessageSquare, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DataTable, type Column } from "@/components/portal/DataTable";
import { partnerPrograms } from "@/lib/partner-data";
import { Progress } from "@/components/ui/progress";
export function RequestAction({ support = false }: { support?: boolean }) {
  return <Button asChild size="sm" variant={support ? "outline" : "default"}><Link to="/partner/requests" search={{ form: support ? "support" : "referral" }}>{support ? <MessageSquare className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{support ? "Submit a Support Request" : "Request a New Referral"}</Link></Button>;
}
export function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return <Select value={value || "all"} onValueChange={v => onChange(v === "all" ? "" : v)}><SelectTrigger aria-label={label} className="w-full sm:w-48"><SelectValue placeholder={label} /></SelectTrigger><SelectContent><SelectItem value="all">All {label.toLowerCase()}</SelectItem>{options.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent></Select>;
}
export function PartnerTable<T extends Record<string, unknown>>({ rows, columns, searchableKeys, statuses, query = "", pageSize = 5 }: { rows: T[]; columns: Column<T>[]; searchableKeys: (keyof T)[]; statuses?: string[]; query?: string; pageSize?: number }) {
  const [program, setProgram] = useState("");
  const [status, setStatus] = useState("");
  const filtered = rows.filter(r => (!program || r['program'] === program) && (!status || r['status'] === status) && (!query || searchableKeys.some(k => String(r[k] ?? "").toLowerCase().includes(query.toLowerCase()))));
  return <DataTable key={`${program}-${status}-${query}`} rows={filtered} columns={columns} searchableKeys={searchableKeys} pageSize={pageSize} sortable rightSlot={<div className="flex flex-col sm:flex-row gap-2">{rows.some(r => typeof r['program'] === "string") && <FilterSelect label="Programs" value={program} onChange={setProgram} options={partnerPrograms.map(p => p.name)} />}{statuses && <FilterSelect label="Statuses" value={status} onChange={setStatus} options={statuses} />}</div>} />;
}
export function ProgressValue({ value }: { value: number }) { return <div className="flex items-center gap-2 min-w-32"><Progress value={value} className="h-1.5" /><span className="w-10 text-xs tabular-nums">{value}%</span></div>; }
export function Section({ title, children }: { title: string; children: ReactNode }) { return <section className="mb-6 min-w-0"><h2 className="text-base font-semibold mb-3">{title}</h2>{children}</section>; }
export function EmptyRecord({ kind }: { kind: string }) { return <div className="py-12 text-center"><h1 className="text-xl font-semibold">{kind} unavailable</h1><p className="text-muted-foreground mt-2">This record is not available to your organisation.</p><Button asChild variant="outline" className="mt-4"><Link to="/partner">Return to Dashboard<ArrowRight className="h-4 w-4" /></Link></Button></div>; }
export function DetailFields({ fields }: { fields: [string, ReactNode][] }) { return <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5 border-y border-border py-6 mb-6">{fields.map(([label, value]) => <div key={label} className="min-w-0"><dt className="text-xs text-muted-foreground mb-1">{label}</dt><dd className="text-sm font-medium break-words">{value || "Not recorded"}</dd></div>)}</dl>; }
