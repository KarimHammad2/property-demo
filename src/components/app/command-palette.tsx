import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, ArrowRight, Building2, BedDouble, Users, UserCog, Wrench, Receipt, FileSignature, ListChecks, FolderOpen, IdCard, Bot } from "@/lib/icons";
import { cn } from "@/lib/utils";

const ITEMS = [
  { type: "Property", label: "The Marlow Residences", sub: "118 Greenwich Ave · 24 units", to: "/properties", icon: Building2 },
  { type: "Property", label: "Harborline Lofts", sub: "402 Wharf Street · 18 units", to: "/properties", icon: Building2 },
  { type: "Booking", label: "BK-10248 · Eleanor Whitcomb", sub: "Marlow 4B · Oct 28 – Nov 02", to: "/bookings", icon: BedDouble },
  { type: "Booking", label: "BK-10246 · Saoirse O'Neill", sub: "Sundial 2A · Oct 29 – Nov 05", to: "/bookings", icon: BedDouble },
  { type: "Guest", label: "Eleanor Whitcomb", sub: "VIP · 7 stays · $14,820 lifetime", to: "/guests", icon: Users },
  { type: "Owner", label: "Halcyon Holdings", sub: "3 properties · 48 units", to: "/owners", icon: UserCog },
  { type: "Maintenance", label: "M-0421 · Water leak Sundial 2A", sub: "Urgent · M. Hale", to: "/maintenance", icon: Wrench },
  { type: "Invoice", label: "INV-2031 · Lakeshore Group", sub: "$2,140 · Overdue 32 days", to: "/invoices", icon: Receipt },
  { type: "Contract", label: "C-1042 · Management agreement", sub: "Halcyon Holdings · expires 2026", to: "/contracts", icon: FileSignature },
  { type: "Task", label: "Prepare November owner statements", sub: "Due Nov 1 · Finance", to: "/tasks", icon: ListChecks },
  { type: "Document", label: "Sundial 2A · Inspection report", sub: "PDF · uploaded Oct 24", to: "/documents", icon: FolderOpen },
  { type: "Staff", label: "Marcus Hale", sub: "Lead Technician · Maintenance", to: "/staff", icon: IdCard },
];

const QUICK = [
  { icon: Bot, label: "Ask AI: forecast November revenue", to: "/ai-assistant" },
  { icon: Bot, label: "Ask AI: find units empty next week", to: "/ai-assistant" },
];

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  useEffect(() => { if (!open) setQ(""); }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;
  const ql = q.trim().toLowerCase();
  const filtered = ql ? ITEMS.filter((i) => (i.label + i.sub + i.type).toLowerCase().includes(ql)) : ITEMS.slice(0, 8);
  const quick = ql ? QUICK.filter((i) => i.label.toLowerCase().includes(ql)) : QUICK;

  const go = (to: string) => { navigate({ to }); onOpenChange(false); };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-foreground/30 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={() => onOpenChange(false)}>
      <div
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-md border border-border bg-popover shadow-lg"
      >
        <div className="flex items-center gap-2 border-b border-border px-3.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search properties, bookings, guests, invoices…"
            className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">esc</kbd>
        </div>
        <div className="scrollbar-thin max-h-[420px] overflow-y-auto p-2">
          {quick.length > 0 && (
            <Section title="AI quick actions">
              {quick.map((i, idx) => (
                <Row key={idx} onClick={() => go(i.to)} icon={<i.icon className="h-4 w-4 text-ai" />} label={i.label} type="AI" />
              ))}
            </Section>
          )}
          <Section title={ql ? `Results · ${filtered.length}` : "Suggested"}>
            {filtered.length === 0 && (
              <div className="px-2 py-6 text-center text-sm text-muted-foreground">No results for "{q}"</div>
            )}
            {filtered.map((i, idx) => (
              <Row key={idx} onClick={() => go(i.to)} icon={<i.icon className="h-4 w-4 text-muted-foreground" />} label={i.label} sub={i.sub} type={i.type} />
            ))}
          </Section>
        </div>
        <div className="flex items-center justify-between border-t border-border bg-surface-muted px-3 py-2 text-[11px] text-muted-foreground">
          <div className="flex items-center gap-3">
            <Kbd>↑↓</Kbd><span>navigate</span>
            <Kbd>↵</Kbd><span>open</span>
          </div>
          <div>Powered by Celestalink AI</div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-1">
      <div className="px-2 pb-1 pt-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{title}</div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function Row({ icon, label, sub, type, onClick }: { icon: React.ReactNode; label: string; sub?: string; type: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className={cn("group flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left hover:bg-accent")}>
      <span className="grid h-7 w-7 place-items-center rounded-md border border-border bg-surface">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium">{label}</div>
        {sub && <div className="truncate text-xs text-muted-foreground">{sub}</div>}
      </div>
      <span className="rounded border border-border bg-muted px-1.5 py-px text-[10px] font-medium text-muted-foreground">{type}</span>
      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
    </button>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="rounded border border-border bg-background px-1 py-px font-mono text-[10px]">{children}</kbd>;
}
