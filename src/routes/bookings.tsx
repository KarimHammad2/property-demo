import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Plus, Filter, Search, ArrowUpDown, MoreHorizontal, CalendarDays } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";
import { BOOKINGS, type Booking } from "@/lib/mock-data";
import { CreateBookingDialog } from "@/components/app/create-booking-dialog";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/bookings")({
  head: () => ({ meta: [{ title: "Bookings · PropertyOS" }] }),
  validateSearch: (search: Record<string, unknown>) => ({
    create: search.create === "1" || search.create === true,
  }),
  component: BookingsPage,
});

const STATUS_TONE = {
  "Confirmed": "info",
  "Checked-in": "success",
  "Checked-out": "neutral",
  "Pending": "warning",
  "Cancelled": "destructive",
} as const;

const FILTERS = ["All", "Today", "This week", "Pending", "Overdue"] as const;

function nextBookingId(bookings: Booking[]) {
  const nums = bookings.map((b) => parseInt(b.id.replace("BK-", ""), 10)).filter((n) => !Number.isNaN(n));
  const max = nums.length ? Math.max(...nums) : 10248;
  return `BK-${max + 1}`;
}

function BookingsPage() {
  const { create } = Route.useSearch();
  const [bookings, setBookings] = useState(BOOKINGS);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [sortAsc, setSortAsc] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    if (create) setDialogOpen(true);
  }, [create]);

  const nextId = useMemo(() => nextBookingId(bookings), [bookings]);

  const filtered = useMemo(() => {
    let list = [...bookings];
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (b) =>
          b.guest.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q) ||
          b.property.toLowerCase().includes(q) ||
          b.unit.toLowerCase().includes(q),
      );
    }
    if (filter === "Pending") list = list.filter((b) => b.status === "Pending");
    if (filter === "Today") list = list.filter((b) => b.checkInIso === "2025-10-28" || b.checkOutIso === "2025-10-28");
    if (filter === "This week") list = list.filter((b) => b.checkInIso >= "2025-10-27" && b.checkInIso <= "2025-11-02");
    list.sort((a, b) => (sortAsc ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id)));
    return list;
  }, [bookings, search, filter, sortAsc]);

  const stats = useMemo(() => ({
    confirmed: bookings.filter((b) => b.status === "Confirmed" || b.status === "Checked-in").length,
    pending: bookings.filter((b) => b.status === "Pending").length,
    revenue: bookings.filter((b) => b.status !== "Cancelled").reduce((s, b) => s + b.total, 0),
  }), [bookings]);

  return (
    <>
      <PageHeader
        title="Bookings"
        description="All reservations across channels"
        breadcrumb={["Operations", "Bookings"]}
        actions={
          <>
            <Link to="/calendar">
              <Btn variant="default"><CalendarDays className="h-3.5 w-3.5" />Calendar view</Btn>
            </Link>
            <Btn variant="default"><Filter className="h-3.5 w-3.5" />Filters</Btn>
            <Btn variant="primary" onClick={() => setDialogOpen(true)}><Plus className="h-3.5 w-3.5" />New booking</Btn>
          </>
        }
      />
      <PageBody className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <Card className="p-4">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Active stays</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">{stats.confirmed}</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Pending</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums text-warning">{stats.pending}</div>
          </Card>
          <Card className="p-4">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Total value</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">${stats.revenue.toLocaleString()}</div>
          </Card>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-9 flex-1 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-sm shadow-sm">
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guest, booking id, property…"
              className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
            />
          </div>
          {FILTERS.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "h-9 rounded-lg border px-3 text-xs font-medium transition",
                filter === c
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-surface text-muted-foreground hover:bg-accent",
              )}
            >
              {c}
            </button>
          ))}
          <div className="ml-auto text-xs text-muted-foreground">{filtered.length} bookings</div>
        </div>

        <Card className="overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface-muted text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="w-8 px-4 py-3"><input type="checkbox" className="rounded border-border" /></th>
                <th className="px-4 py-3 font-medium">
                  <button type="button" onClick={() => setSortAsc((v) => !v)} className="inline-flex items-center gap-1 hover:text-foreground">
                    Booking <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3 font-medium">Guest</th>
                <th className="px-4 py-3 font-medium">Property · Unit</th>
                <th className="px-4 py-3 font-medium">Stay</th>
                <th className="px-4 py-3 text-right font-medium">Nights</th>
                <th className="px-4 py-3 text-right font-medium">Total</th>
                <th className="px-4 py-3 font-medium">Channel</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="w-8 px-2 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((b) => (
                <tr key={b.id} className="transition hover:bg-accent/40">
                  <td className="px-4 py-3.5"><input type="checkbox" className="rounded border-border" /></td>
                  <td className="px-4 py-3.5 font-mono text-xs">{b.id}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                        {b.guest.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                      </span>
                      <span className="font-medium">{b.guest}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="text-sm">{b.property}</div>
                    <div className="text-xs text-muted-foreground">Unit {b.unit}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-muted/60 px-2 py-1 text-xs">
                      <span className="font-medium text-foreground">{b.checkIn}</span>
                      <span className="text-muted-foreground">→</span>
                      <span className="font-medium text-foreground">{b.checkOut}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right tabular-nums">{b.nights}</td>
                  <td className="px-4 py-3.5 text-right font-semibold tabular-nums">${b.total.toLocaleString()}</td>
                  <td className="px-4 py-3.5"><Badge tone="neutral">{b.channel}</Badge></td>
                  <td className="px-4 py-3.5"><Badge tone={STATUS_TONE[b.status]}>{b.status}</Badge></td>
                  <td className="px-2 py-3.5"><button type="button" className="grid h-7 w-7 place-items-center rounded hover:bg-accent"><MoreHorizontal className="h-3.5 w-3.5" /></button></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-4 py-12 text-center text-sm text-muted-foreground">No bookings match your search.</td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="flex items-center justify-between border-t border-border bg-surface-muted px-4 py-2.5 text-xs text-muted-foreground">
            <div>Showing {filtered.length} of {bookings.length}</div>
            <div className="flex items-center gap-1">
              <Btn variant="ghost" size="sm" disabled>Previous</Btn>
              <Btn variant="default" size="sm" disabled>Next</Btn>
            </div>
          </div>
        </Card>
      </PageBody>

      <CreateBookingDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        nextId={nextId}
        onCreate={(booking) => setBookings((prev) => [booking, ...prev])}
      />
    </>
  );
}
