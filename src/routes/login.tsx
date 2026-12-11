import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { personaHome } from "@/lib/partner-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Users, GraduationCap, Handshake } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [{ title: "Sign in · Partner Portal" }],
  }),
  component: Login,
});

const demoAccounts = [
  { label: "Life Coach", email: "coach@demo.com", colour: "var(--color-coach)" },
  { label: "Facilitator", email: "facilitator@demo.com", colour: "var(--color-facilitator)" },
  { label: "Referral Partner", email: "partner@demo.com", colour: "var(--color-partner)" },
] as const;

const panelRoles = [
  { label: "Life Coach", detail: "Referrals, participants, outcomes", Icon: Users },
  { label: "Facilitator", detail: "Sessions, attendance, feedback", Icon: GraduationCap },
  { label: "Referral Partner", detail: "Requests, progress, reports", Icon: Handshake },
] as const;

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error ?? "Login failed");
      return;
    }
    if (res.persona) navigate({ to: personaHome(res.persona) });
  };

  const fill = (account: (typeof demoAccounts)[number]) => {
    setEmail(account.email);
    setPassword("demo");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div
        className="hidden lg:flex flex-col justify-between p-12 text-white relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.35 0.12 245), oklch(0.25 0.08 270))",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-white/15 grid place-items-center backdrop-blur">
            <Cloud className="h-5 w-5" />
          </div>
          <div className="font-semibold text-lg">Partner Portal</div>
        </div>

        <div className="relative">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight">
            One workspace for coaches, facilitators and referral partners.
          </h1>
          <p className="mt-4 text-white/80 max-w-md">
            Track referrals, progress, sessions, feedback and partner requests — all in a single Salesforce-powered partner experience.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-3 xl:grid-cols-3">
            {panelRoles.map(({ label, detail, Icon }) => (
              <div
                key={label}
                className="flex h-full items-start gap-3 rounded-lg bg-white/10 backdrop-blur p-4 border border-white/15 xl:flex-col xl:gap-2"
              >
                <Icon className="h-5 w-5 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-medium">{label}</div>
                  <div className="text-xs text-white/70 mt-1">{detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-xs text-white/60">© 2026 Partner Portal · Salesforce Experience Cloud</div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <Card className="w-full max-w-md border-border">
          <CardHeader>
            <CardTitle className="text-2xl">Sign in</CardTitle>
            <CardDescription>Use a demo account to enter the portal.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <div className="text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2">
                  {error}
                </div>
              )}
              <Button type="submit" className="w-full">
                Sign in
              </Button>
            </form>

            <div className="mt-6 pt-5 border-t border-border">
              <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">Demo accounts</p>
              <div className="grid gap-2">
                {demoAccounts.map((account) => (
                  <Button
                    key={account.email}
                    type="button"
                    variant="outline"
                    onClick={() => fill(account)}
                    className="h-auto w-full justify-start gap-3 whitespace-normal px-4 py-3 text-left"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: account.colour }} />
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                      <span className="text-sm font-medium">{account.label}</span>
                      <span className="text-xs font-normal text-muted-foreground break-all">{account.email}</span>
                    </span>
                  </Button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">Password: <code className="font-mono">demo</code></p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
