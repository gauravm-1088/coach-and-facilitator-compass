import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { Bell, ChevronDown, LogOut, Menu, Moon, Search, Sun } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export type NavItem = { label: string; to: string; icon: LucideIcon };

type Props = {
  persona: "coach" | "facilitator" | "partner";
  personaLabel: string;
  nav: NavItem[];
  children: ReactNode;
};

export function PortalShell({ persona, personaLabel, nav, children }: Props) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [dark, setDark] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("pp.theme") === "dark";
    setDark(saved);
    document.documentElement.classList.toggle("dark", saved);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("pp.theme", next ? "dark" : "light");
  };

  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };

  const accentVar = persona === "partner" ? "var(--color-partner)" : persona === "coach" ? "var(--color-coach)" : "var(--color-facilitator)";
  const accentClass = persona === "partner" ? "bg-partner text-partner-foreground" : persona === "coach" ? "bg-coach text-coach-foreground" : "bg-facilitator text-facilitator-foreground";
  const initials = (user?.name ?? "U")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      <aside className="hidden md:flex w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
        <div className="px-5 py-5 flex items-center gap-2 border-b border-sidebar-border">
          <div
            className={`h-9 w-9 rounded-md grid place-items-center font-bold text-sm ${accentClass}`}
          >
            PP
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">Partner Portal</span>
            <span className="text-xs opacity-70">{personaLabel}</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {nav.map((item) => {
            const active = pathname === item.to || (item.to !== `/${persona}` && pathname.startsWith(item.to));
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                }`}
                style={active ? { boxShadow: `inset 3px 0 0 ${accentVar}` } : undefined}
              >
                <Icon className="h-4 w-4" />
                <span className="min-w-0">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-3 border-t border-sidebar-border text-xs opacity-70">
          v1.0 · Mock data
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-border bg-card flex items-center gap-3 px-4 sticky top-0 z-10">
          {persona !== "coach" && <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="md:hidden shrink-0" aria-label="Open navigation"><Menu className="h-5 w-5" /></Button></DropdownMenuTrigger><DropdownMenuContent align="start" className="w-64"><DropdownMenuLabel>{personaLabel}</DropdownMenuLabel>{nav.map(item => <DropdownMenuItem key={item.to} asChild><Link to={item.to}><item.icon className="h-4 w-4 mr-2" />{item.label}</Link></DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            {persona === "partner" ? <Input aria-label="Search partner referrals" placeholder="Search referrals…" className="pl-9 h-9 bg-background" value={globalSearch} onChange={e => setGlobalSearch(e.target.value)} onKeyDown={e => { if (e.key === "Enter") navigate({ to: "/partner/referrals", search: { q: globalSearch.trim() } }); }} /> : <Input placeholder="Search records, participants, sessions…" className="pl-9 h-9 bg-background" />}
          </div>

          <Badge
            variant="outline"
            className={`hidden sm:inline-flex border-transparent ${accentClass}`}
          >
            {personaLabel}
          </Badge>

          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          {persona === "partner" ? <Button asChild variant="ghost" size="icon" aria-label="Notifications"><Link to="/partner/updates"><Bell className="h-4 w-4" /></Link></Button> : <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive" />
          </Button>}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2 h-9 px-2">
                <Avatar className="h-7 w-7">
                  <AvatarFallback className={accentClass}>{initials}</AvatarFallback>
                </Avatar>
                <span className="hidden sm:inline text-sm">{user?.name}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span>{user?.name}</span>
                  <span className="text-xs text-muted-foreground font-normal">{user?.email}</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
