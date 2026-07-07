import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from "recharts";
import { Download, Filter, Sparkles } from "@/lib/icons";
import { PageHeader, PageBody, Card, CardHeader, Badge, Btn } from "@/components/app/primitives";
import { BOOKING_SOURCES, OCCUPANCY_SERIES, REVENUE_SERIES } from "@/lib/mock-data";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports · PropertyOS" }] }),
  component: ReportsPage,
});

const HEATMAP_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HEATMAP_WEEKS = 8;
const heatColors = (v: number) => {
  const shades = ["bg-muted", "bg-primary/15", "bg-primary/30", "bg-primary/50", "bg-primary/70", "bg-primary/90"];
  return shades[Math.min(shades.length - 1, Math.floor(v / 17))];
};

function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports"
        description="Executive analytics across the portfolio"
        breadcrumb={["Workspace", "Reports"]}
        actions={<><Btn variant="default"><Filter className="h-3.5 w-3.5" />Last 90 days</Btn><Btn variant="default"><Download className="h-3.5 w-3.5" />Export PDF</Btn></>}
      />
      <PageBody className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          {[
            { label: "Revenue (90d)", value: "$842,310", delta: "+14.2%" },
            { label: "Occupancy", value: "87.4%", delta: "+2.1%" },
            { label: "ADR", value: "$284", delta: "+$12" },
            { label: "RevPAR", value: "$248", delta: "+$18" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4">
              <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{s.label}</div>
              <div className="mt-1.5 text-xl font-semibold tabular-nums">{s.value}</div>
              <div className="mt-0.5 text-xs text-success">{s.delta}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader title="Revenue trend" description="Monthly net" />
            <div className="h-[240px] px-2 pb-4 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_SERIES}>
                  <defs><linearGradient id="r2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.28} /><stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="month" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}k`} />
                  <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={2} fill="url(#r2)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <CardHeader title="Booking sources" description="Share %" />
            <div className="h-[240px] px-2 pb-4 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={BOOKING_SOURCES} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11 }} stroke="var(--color-muted-foreground)" axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="source" tick={{ fontSize: 11 }} stroke="var(--color-muted-foreground)" axisLine={false} tickLine={false} width={80} />
                  <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} maxBarSize={20}>
                    {BOOKING_SOURCES.map((_, i) => (
                      <Cell key={i} fill={["var(--color-primary)", "var(--color-info)", "var(--color-success)", "var(--color-warning)", "var(--color-ai)"][i]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader title="Occupancy heatmap" description="Last 8 weeks · darker = higher occupancy" action={<Badge tone="ai"><Sparkles className="h-3 w-3" />AI optimized</Badge>} />
          <div className="p-5">
            <div className="flex gap-2 text-xs">
              <div className="flex w-10 flex-col justify-around text-[10px] text-muted-foreground">
                {HEATMAP_DAYS.map((d) => <div key={d}>{d}</div>)}
              </div>
              <div className="grid flex-1 grid-cols-8 gap-1.5">
                {Array.from({ length: HEATMAP_WEEKS * 7 }).map((_, i) => {
                  const week = Math.floor(i / 7);
                  const v = OCCUPANCY_SERIES[week]?.occupancy ?? 70;
                  const variance = ((i * 13) % 17) - 8;
                  const val = Math.max(40, Math.min(99, v + variance));
                  return <div key={i} title={`${val}%`} className={`aspect-square rounded ${heatColors(val)}`} />;
                })}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-end gap-2 text-[10px] text-muted-foreground">
              <span>Less</span>
              {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className={`h-3 w-3 rounded ${heatColors(i * 18)}`} />)}
              <span>More</span>
            </div>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader title="Owner profitability" description="Top performing accounts" />
          <table className="w-full text-sm">
            <thead className="bg-surface-muted text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr><th className="px-4 py-2.5 font-medium">Owner</th><th className="px-4 py-2.5 text-right font-medium">Revenue</th><th className="px-4 py-2.5 text-right font-medium">Costs</th><th className="px-4 py-2.5 text-right font-medium">Margin</th><th className="px-4 py-2.5 font-medium">Trend</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { o: "Halcyon Holdings", r: 84210, c: 18420, m: 78.1 },
                { o: "Northpoint Capital", r: 51890, c: 11340, m: 78.2 },
                { o: "Lone Star Ventures", r: 33620, c: 7820, m: 76.7 },
                { o: "Lakeshore Group", r: 28950, c: 8920, m: 69.2 },
                { o: "South Beach Estates", r: 26340, c: 7140, m: 72.9 },
              ].map((row) => (
                <tr key={row.o} className="hover:bg-accent/40">
                  <td className="px-4 py-3 font-medium">{row.o}</td>
                  <td className="px-4 py-3 text-right tabular-nums">${row.r.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">${row.c.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-semibold tabular-nums">{row.m}%</td>
                  <td className="px-4 py-3"><div className="h-1.5 w-32 overflow-hidden rounded-full bg-muted"><div className="h-full bg-success" style={{ width: `${row.m}%` }} /></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </PageBody>
    </>
  );
}
