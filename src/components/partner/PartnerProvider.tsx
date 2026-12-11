import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";
import { createDemoRequest, demoRequests, ownRecords, partnerEnrolments, partnerReferrals, partnerTotals, readStoredRequests, type PartnerRequest, type RequestInput } from "@/lib/partner-data";

type PartnerContext = { referrals: ReturnType<typeof ownReferrals>; enrolments: ReturnType<typeof ownEnrolments>; requests: PartnerRequest[]; totals: ReturnType<typeof partnerTotals>; loading: boolean; error: string; save: (input: RequestInput) => PartnerRequest };
const ownReferrals = (id: string | undefined) => ownRecords(partnerReferrals, id);
const ownEnrolments = (id: string | undefined) => ownRecords(partnerEnrolments, id);
const Context = createContext<PartnerContext | null>(null);
export function PartnerProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const partnerId = user?.persona === "partner" ? user.partnerId : undefined;
  const [stored, setStored] = useState<PartnerRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const key = `pp.partner.requests.v1.${partnerId ?? "none"}`;
  useEffect(() => {
    setLoading(true);
    setError("");
    try { setStored(partnerId ? readStoredRequests(localStorage.getItem(key), partnerId) : []); }
    catch { setStored([]); setError("Saved demo requests could not be read. Request saving is paused to protect your history."); }
    setLoading(false);
  }, [key, partnerId]);
  const referrals = ownReferrals(partnerId);
  const enrolments = ownEnrolments(partnerId);
  const requests = [...ownRecords(demoRequests, partnerId), ...ownRecords(stored, partnerId)].sort((a,b) => b.date.localeCompare(a.date));
  const save = (input: RequestInput) => {
    if (!user || !partnerId || loading || error) throw new Error("Unable to save. Check your demo session and storage.");
    const fresh = readStoredRequests(localStorage.getItem(key), partnerId);
    const request = createDemoRequest(input, { partnerId, name: user.name, email: user.email }, `REQ-${crypto.randomUUID()}`, new Date().toISOString());
    const next = [...fresh, request];
    localStorage.setItem(key, JSON.stringify(next));
    setStored(next);
    return request;
  };
  return <Context.Provider value={{ referrals, enrolments, requests, totals: partnerTotals(referrals, enrolments), loading, error, save }}>{children}</Context.Provider>;
}
export function usePartner() { const value = useContext(Context); if (!value) throw new Error("Partner workspace is required."); return value; }
