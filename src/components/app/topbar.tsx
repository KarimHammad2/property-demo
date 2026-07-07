import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Search, Bell, Plus, ChevronDown, Moon, Sun, Check, Building2, BedDouble,
  Users, Wrench, Receipt, ListChecks, Sparkles, PanelLeft,
} from "@/lib/icons";
import { cn } from "@/lib/utils";

export function TopBar({
  onOpenPalette,
  onOpenMobileNav,
}: {
  onOpenPalette: () => void;
  onOpenMobileNav?: () => void;
}) {
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [wsOpen, setWsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("[data-popover]")) {
        setNotifOpen(false); setCreateOpen(false); setWsOpen(false); setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-[52px] items-center gap-2 border-b border-border bg-surface px-3 safe-top sm:gap-3 sm:px-5">
      {/* Mobile menu */}
      <button
        onClick={onOpenMobileNav}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-md text-muted-foreground transition hover:bg-accent hover:text-foreground lg:hidden"
        aria-label="Open navigation"
      >
        <PanelLeft weight="bold" className="h-5 w-5" />
      </button>

      {/* Workspace switcher */}
      <div className="relative shrink-0" data-popover>
        <button
          onClick={() => setWsOpen((v) => !v)}
          className="flex items-center gap-2 rounded-md px-1.5 py-1.5 text-sm font-medium text-foreground transition hover:bg-accent sm:px-2"
        >
          <span className="grid h-6 w-6 place-items-center rounded-md bg-primary text-[11px] font-bold text-primary-foreground">H</span>
          <span className="hidden sm:inline">Halcyon</span>
          <ChevronDown weight="bold" className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
        {wsOpen && (
          <div className="absolute left-0 top-full z-50 mt-1 w-64 rounded-md border border-border bg-popover p-1.5 shadow-lg">
            <div className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Workspaces</div>
            {[
              { name: "Halcyon Holdings", units: 48, active: true },
              { name: "Northpoint Capital", units: 32, active: false },
              { name: "Evergreen Trust", units: 9, active: false },
            ].map((w) => (
              <button key={w.name} className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-sm hover:bg-accent">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-muted text-[11px] font-semibold">{w.name[0]}</span>
                <div className="flex-1 text-left">
                  <div className="text-sm font-medium leading-tight">{w.name}</div>
                  <div className="text-[11px] text-muted-foreground">{w.units} units</div>
                </div>
                {w.active && <Check weight="bold" className="h-4 w-4 text-primary" />}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="hidden h-5 w-px bg-border sm:block" />

      {/* Search */}
      <button
        onClick={onOpenPalette}
        className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-md border border-border bg-surface-muted px-2.5 text-sm text-muted-foreground transition hover:border-border-strong hover:bg-surface sm:max-w-lg sm:gap-2.5 sm:px-3"
      >
        <Search weight="bold" className="h-4 w-4 shrink-0" />
        <span className="flex-1 truncate text-left">Search CRM</span>
        <kbd className="hidden rounded border border-border bg-surface px-1.5 py-px font-mono text-[10px] text-muted-foreground md:inline">⌘K</kbd>
      </button>

      <div className="hidden flex-1 lg:block" />

      {/* Quick create */}
      <div className="relative shrink-0" data-popover>
        <button
          onClick={() => setCreateOpen((v) => !v)}
          className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-105 sm:px-4"
        >
          <Plus weight="bold" className="h-4 w-4" />
          <span className="hidden sm:inline">Create</span>
        </button>
        {createOpen && (
          <div className="absolute right-0 top-full z-50 mt-1 w-56 rounded-md border border-border bg-popover p-1 shadow-lg">
            {[
              { icon: BedDouble, label: "New booking", kbd: "B", action: () => navigate({ to: "/bookings", search: { create: "1" } }) },
              { icon: Building2, label: "Add property", kbd: "P", action: () => navigate({ to: "/properties", search: { create: "1" } }) },
              { icon: Users, label: "Add guest", kbd: "G" },
              { icon: Wrench, label: "Maintenance ticket", kbd: "M", action: () => navigate({ to: "/maintenance", search: { create: "1" } }) },
              { icon: Receipt, label: "Create invoice", kbd: "I" },
              { icon: ListChecks, label: "New task", kbd: "T", action: () => navigate({ to: "/tasks", search: { create: "1" } }) },
            ].map((i) => (
              <button
                key={i.label}
                type="button"
                onClick={() => { i.action?.(); setCreateOpen(false); }}
                className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm hover:bg-accent"
              >
                <i.icon weight="regular" className="h-4 w-4 text-muted-foreground" />
                <span className="flex-1 text-left">{i.label}</span>
                <kbd className="hidden rounded border border-border bg-muted px-1 py-px font-mono text-[10px] text-muted-foreground sm:inline">{i.kbd}</kbd>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Notifications */}
      <div className="relative shrink-0" data-popover>
        <button
          onClick={() => setNotifOpen((v) => !v)}
          className="relative grid h-9 w-9 place-items-center rounded-md text-muted-foreground transition hover:bg-accent hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell weight="regular" className="h-[18px] w-[18px]" />
          <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">5</span>
        </button>
        {notifOpen && <NotificationsPanel />}
      </div>

      {/* Theme */}
      <button
        onClick={() => setDark((v) => !v)}
        className="hidden h-9 w-9 shrink-0 place-items-center rounded-md text-muted-foreground transition hover:bg-accent hover:text-foreground sm:grid"
        aria-label="Toggle theme"
      >
        {dark ? <Sun weight="regular" className="h-[18px] w-[18px]" /> : <Moon weight="regular" className="h-[18px] w-[18px]" />}
      </button>

      {/* Profile */}
      <div className="relative shrink-0" data-popover>
        <button
          onClick={() => setProfileOpen((v) => !v)}
          className="flex items-center gap-1.5 rounded-md px-1 py-1 transition hover:bg-accent"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">LO</span>
          <ChevronDown weight="bold" className="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
        </button>
        {profileOpen && (
          <div className="absolute right-0 top-full z-50 mt-1 w-56 rounded-md border border-border bg-popover p-1.5 shadow-lg">
            <div className="px-2.5 py-2">
              <div className="text-sm font-semibold">Lena Ortiz</div>
              <div className="text-xs text-muted-foreground">lena@halcyon.co</div>
            </div>
            <div className="my-1 border-t border-border" />
            {["Account settings", "Team & billing", "Keyboard shortcuts", "Help & docs"].map((l) => (
              <button key={l} className="block w-full rounded-md px-2.5 py-2 text-left text-sm hover:bg-accent">{l}</button>
            ))}
            <div className="my-1 border-t border-border" />
            <button className="block w-full rounded-md px-2.5 py-2 text-left text-sm text-destructive hover:bg-accent">Sign out</button>
          </div>
        )}
      </div>
    </header>
  );
}

function NotificationsPanel() {
  const items = [
    { icon: Wrench, tone: "destructive", title: "Urgent: water leak at Sundial 2A", time: "5m", body: "Marked urgent by Marcus Hale." },
    { icon: Receipt, tone: "warning", title: "Invoice INV-2031 overdue 32 days", time: "1h", body: "Lakeshore Group · $2,140" },
    { icon: BedDouble, tone: "info", title: "New booking · Harborline PH-1", time: "2h", body: "Mateus Ribeiro · 3 nights · $1,290" },
    { icon: Sparkles, tone: "ai", title: "AI insight: raise weekend rates", time: "3h", body: "Marlow demand exceeds supply by 12%." },
    { icon: Users, tone: "info", title: "Eleanor Whitcomb checked in", time: "Yesterday", body: "VIP guest · 5 night stay" },
  ] as const;
  return (
    <div className="fixed inset-x-3 top-14 z-50 overflow-hidden rounded-md border border-border bg-popover shadow-lg sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-1 sm:w-[380px]">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <div className="text-sm font-semibold">Notifications</div>
        <button className="text-xs font-medium text-primary hover:underline">Mark all read</button>
      </div>
      <div className="max-h-[min(420px,70vh)] divide-y divide-border overflow-y-auto">
        {items.map((n, i) => (
          <button key={i} className="flex w-full gap-3 px-4 py-3 text-left hover:bg-accent">
            <span className={cn(
              "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md",
              n.tone === "destructive" && "bg-destructive/10 text-destructive",
              n.tone === "warning" && "bg-warning/15 text-warning",
              n.tone === "info" && "bg-info/10 text-info",
              n.tone === "ai" && "bg-ai/10 text-ai",
            )}>
              <n.icon weight="fill" className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <div className="truncate text-sm font-medium">{n.title}</div>
                <div className="ml-auto shrink-0 text-[11px] text-muted-foreground">{n.time}</div>
              </div>
              <div className="truncate text-xs text-muted-foreground">{n.body}</div>
            </div>
          </button>
        ))}
      </div>
      <div className="border-t border-border bg-surface-muted px-4 py-2.5 text-center">
        <button className="text-xs font-semibold text-primary hover:underline">View all notifications</button>
      </div>
    </div>
  );
}
