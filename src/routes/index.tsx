import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  ArrowDownRight, ArrowUpRight, ChevronRight, Sparkles, Wrench, Bot, Filter, Download,
  Star, Clock, AlertTriangle, CheckCircle2, Plus,
} from "@/lib/icons";
import { PageHeader, PageBody, Card, CardHeader, Badge, Btn } from "@/components/app/primitives";
import {
  KPIS, REVENUE_SERIES, OCCUPANCY_SERIES, BOOKING_SOURCES, BOOKINGS,
  RECENT_ACTIVITY, UPCOMING_ARRIVALS, URGENT_MAINTENANCE, CLEANING_QUEUE, AI_INSIGHTS,
  type Booking,
} from "@/lib/mock-data";
import { CreateBookingDialog } from "@/components/app/create-booking-dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · Celestalink PropertyOS" },
      { name: "description", content: "Real-time operational overview for your property portfolio." },
    ],
  }),
  component: DashboardPage,
});

function nextBookingId(bookings: Booking[]) {
  const nums = bookings.map((b) => parseInt(b.id.replace("BK-", ""), 10)).filter((n) => !Number.isNaN(n));
  const max = nums.length ? Math.max(...nums) : 10248;
  return `BK-${max + 1}`;
}

function DashboardPage() {
  const [bookings, setBookings] = useState(BOOKINGS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const nextId = useMemo(() => nextBookingId(bookings), [bookings]);

  return (
    <>
      <PageHeader
        title="Good morning, Lena"
        description="Here's what's happening across your 8 properties and 135 units today."
        actions={
          <>
            <Btn variant="default"><Filter className="h-3.5 w-3.5" />Last 30 days</Btn>
            <Btn variant="default"><Download className="h-3.5 w-3.5" />Export</Btn>
            <Btn variant="primary" onClick={() => setDialogOpen(true)}><Plus className="h-3.5 w-3.5" />New booking</Btn>
          </>
        }
      />
      <PageBody className="space-y-6">
        {/* KPI grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {KPIS.map((k) => (
            <KpiCard key={k.label} {...k} />
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader
              title="Revenue & forecast"
              description="Monthly net revenue vs AI forecast"
              action={
                <div className="flex items-center gap-1">
                  <Btn variant="ghost" size="sm">12M</Btn>
                  <Btn variant="default" size="sm">YTD</Btn>
                  <Btn variant="ghost" size="sm">Q4</Btn>
                </div>
              }
            />
            <div className="h-[280px] px-2 pb-4 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_SERIES} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.28} />
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="month" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}k`} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`$${v}k`, "Revenue"]} />
                  <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={2} fill="url(#rev)" />
                  <Line type="monotone" dataKey="forecast" stroke="var(--color-ai)" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <CardHeader title="Occupancy" description="Portfolio vs. market" />
            <div className="h-[280px] px-2 pb-4 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={OCCUPANCY_SERIES} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="week" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} domain={[60, 100]} tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v}%`} />
                  <Line type="monotone" dataKey="occupancy" stroke="var(--color-primary)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="market" stroke="var(--color-muted-foreground)" strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card>
            <CardHeader title="Booking sources" description="Mix this month" />
            <div className="h-[220px] px-2 pb-4 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={BOOKING_SOURCES} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="source" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v}%`} />
                  <Bar dataKey="value" fill="var(--color-primary)" radius={[6, 6, 0, 0]} maxBarSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* AI insights */}
          <Card className="lg:col-span-2 border-ai/20">
            <CardHeader
              title={
                <span className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded bg-ai/10 text-ai"><Sparkles className="h-3 w-3" /></span>
                  AI insights
                </span>
              }
              description="Recommendations from the past 24 hours"
              action={<Btn variant="ghost" size="sm">View all <ChevronRight className="h-3 w-3" /></Btn>}
            />
            <ul className="divide-y divide-border">
              {AI_INSIGHTS.map((i) => (
                <li key={i.title} className="flex items-start gap-3 px-5 py-3.5 transition hover:bg-accent/40">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md border border-ai/20 bg-ai/5 text-ai">
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <div className="truncate text-sm font-medium">{i.title}</div>
                      <Badge tone="ai">{i.impact}</Badge>
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">{i.detail}</div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Btn variant="ghost" size="sm">Dismiss</Btn>
                    <Btn variant="default" size="sm">Apply</Btn>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Operational lists */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card>
            <CardHeader title="Upcoming arrivals" description="Today · 14 properties" action={<Btn variant="ghost" size="sm">All arrivals</Btn>} />
            <ul className="divide-y divide-border">
              {UPCOMING_ARRIVALS.map((a) => (
                <li key={a.guest} className="flex items-center gap-3 px-5 py-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">
                    {a.guest.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-medium">{a.guest}</span>
                      {a.vip && <Star className="h-3 w-3 fill-warning text-warning" />}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">{a.property} · {a.nights} nights</div>
                  </div>
                  <div className="text-xs text-muted-foreground"><Clock className="mr-1 inline h-3 w-3" />{a.time}</div>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Urgent maintenance" description="Needs attention" action={<Btn variant="ghost" size="sm">Open board</Btn>} />
            <ul className="divide-y divide-border">
              {URGENT_MAINTENANCE.map((m) => (
                <li key={m.id} className="flex items-start gap-3 px-5 py-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-destructive/10 text-destructive">
                    <Wrench className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{m.title}</div>
                    <div className="truncate text-xs text-muted-foreground">{m.property} · {m.assignee}</div>
                  </div>
                  <Badge tone={m.priority === "Urgent" ? "destructive" : "warning"}>{m.priority}</Badge>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Cleaning queue" description="Live status" action={<Btn variant="ghost" size="sm">Schedule</Btn>} />
            <ul className="divide-y divide-border">
              {CLEANING_QUEUE.map((c) => (
                <li key={c.unit} className="flex items-center gap-3 px-5 py-3">
                  <span className={`mt-0 grid h-7 w-7 shrink-0 place-items-center rounded-md ${
                    c.status === "Done" ? "bg-success/10 text-success" : c.status === "In progress" ? "bg-info/10 text-info" : "bg-muted text-muted-foreground"
                  }`}>
                    {c.status === "Done" ? <CheckCircle2 className="h-3.5 w-3.5" /> : c.status === "In progress" ? <Clock className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{c.unit}</div>
                    <div className="truncate text-xs text-muted-foreground">{c.cleaner} · {c.eta}</div>
                  </div>
                  <Badge tone={c.status === "Done" ? "success" : c.status === "In progress" ? "info" : "neutral"}>{c.status}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Activity feed */}
        <Card>
          <CardHeader title="Recent activity" description="Across the workspace" action={<Btn variant="ghost" size="sm">View timeline</Btn>} />
          <ul className="divide-y divide-border">
            {RECENT_ACTIVITY.map((a, i) => (
              <li key={i} className="flex items-start gap-3 px-5 py-3.5">
                <span className={`mt-1 grid h-2 w-2 shrink-0 rounded-full ${
                  a.tone === "success" ? "bg-success" : a.tone === "warning" ? "bg-warning" : a.tone === "ai" ? "bg-ai" : "bg-info"
                }`} />
                <div className="min-w-0 flex-1 text-sm">
                  <span className="font-medium">{a.who}</span>{" "}
                  <span className="text-muted-foreground">{a.what}</span>{" "}
                  <span className="font-medium">{a.target}</span>{" "}
                  <span className="text-muted-foreground">— {a.detail}</span>
                </div>
                <div className="shrink-0 text-xs text-muted-foreground">{a.time}</div>
              </li>
            ))}
          </ul>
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

const tooltipStyle = {
  background: "var(--color-popover)",
  border: "1px solid var(--color-border)",
  borderRadius: 8,
  fontSize: 12,
  padding: "6px 10px",
  boxShadow: "var(--shadow-md)",
  color: "var(--color-foreground)",
} as const;

function KpiCard({ label, value, delta, trend, hint }: { label: string; value: string; delta: string; trend: string; hint: string }) {
  const isUp = trend === "up";
  const isDown = trend === "down";
  return (
    <div className="group rounded-xl border border-border bg-card p-4 shadow-xs transition hover:border-border-strong">
      <div className="flex items-center justify-between">
        <div className="text-[12px] font-medium text-muted-foreground">{label}</div>
        <Badge tone={isUp ? "success" : isDown ? "destructive" : "neutral"}>
          {isUp ? <ArrowUpRight className="h-3 w-3" /> : isDown ? <ArrowDownRight className="h-3 w-3" /> : null}
          {delta}
        </Badge>
      </div>
      <div className="mt-2 text-[24px] font-semibold tracking-tight tabular-nums">{value}</div>
      <div className="mt-0.5 text-xs text-muted-foreground">{hint}</div>
    </div>
  );
}
