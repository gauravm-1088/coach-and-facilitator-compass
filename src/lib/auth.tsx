import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Persona } from "./mock-data";

type User = { email: string; name: string; persona: Persona; partnerId?: string } | null;

type AuthCtx = {
  user: User;
  ready: boolean;
  login: (email: string, password: string) => { ok: boolean; persona?: Persona; error?: string };
  logout: () => void;
};

const Ctx = createContext<AuthCtx | null>(null);
const KEY = "pp.user";

const ACCOUNTS: Record<string, { password: string; name: string; persona: Persona; partnerId?: string }> = {
  "coach@demo.com": { password: "demo", name: "Jordan Avery", persona: "coach" },
  "facilitator@demo.com": { password: "demo", name: "Riley Chen", persona: "facilitator" },
  "partner@demo.com": { password: "demo", name: "Alex Morgan", persona: "partner", partnerId: "ORG-DEMO-01" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        const account = typeof saved.email === "string" ? ACCOUNTS[saved.email.trim().toLowerCase()] : undefined;
        if (account) setUser({ email: saved.email, name: account.name, persona: account.persona, ...(account.partnerId ? { partnerId: account.partnerId } : {}) });
      }
    } catch {}
    setReady(true);
  }, []);

  const login: AuthCtx["login"] = (email, password) => {
    const acct = ACCOUNTS[email.trim().toLowerCase()];
    if (!acct || acct.password !== password) return { ok: false, error: "Invalid credentials" };
    const u = { email, name: acct.name, persona: acct.persona, ...(acct.partnerId ? { partnerId: acct.partnerId } : {}) };
    localStorage.setItem(KEY, JSON.stringify(u));
    setUser(u);
    return { ok: true, persona: acct.persona };
  };

  const logout = () => {
    localStorage.removeItem(KEY);
    setUser(null);
  };

  return <Ctx.Provider value={{ user, ready, login, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used within AuthProvider");
  return c;
}
