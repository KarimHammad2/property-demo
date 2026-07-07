import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { ArrowDownRight, ArrowUpRight, Download, Filter } from "@/lib/icons";
import { PageHeader, PageBody, Card, CardHeader, Badge, Btn } from "@/components/app/primitives";
import { PAYMENTS, REVENUE_SERIES } from "@/lib/mock-data";

export const Route = createFileRoute("/payments")({
  head: () => ({ meta: [{ title: "Payments · PropertyOS" }] }),
  component: PaymentsPage,
});

const TONE = { Succeeded: "success", Pending: "warning", Scheduled: "info", Sent: "info" } as const;

function PaymentsPage() {
  return (
    <>
      <PageHeader
        title="Payments"
        description="Cash flow across guest charges, deposits and owner payouts"
        breadcrumb={["Finance", "Payments"]}
        actions={<><Btn variant="default"><Filter className="h-3.5 w-3.5" />Filters</Btn><Btn variant="default"><Download className="h-3.5 w-3.5" />Export</Btn></>}
      />
      <PageBody className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          {[
            { label: "Gross volume", value: "$284,910", delta: "+12.4%", up: true },
            { label: "Refunds", value: "$1,820", delta: "-3.1%", up: false },
            { label: "Owner payouts", value: "$247,880", delta: "+9.8%", up: true },
            { label: "Net to operator", value: "$35,210", delta: "+18.2%", up: true },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{s.label}</div>
                <Badge tone={s.up ? "success" : "destructive"}>{s.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}{s.delta}</Badge>
              </div>
              <div className="mt-1.5 text-xl font-semibold tabular-nums">{s.value}</div>
            </div>
          ))}
        </div>

        <Card>
          <CardHeader title="Cash flow" description="Trailing 12 months" />
          <div className="h-[260px] px-2 pb-4 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_SERIES}>
                <defs>
                  <linearGradient id="cf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-success)" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="var(--color-success)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}k`} />
                <Tooltip contentStyle={{ background: "var(--color-popover)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="revenue" stroke="var(--color-success)" strokeWidth={2} fill="url(#cf)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader title="Transactions" description="Latest activity across all accounts" />
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface-muted text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Transaction</th>
                <th className="px-4 py-2.5 font-medium">From / To</th>
                <th className="px-4 py-2.5 font-medium">Method</th>
                <th className="px-4 py-2.5 font-medium">Type</th>
                <th className="px-4 py-2.5 text-right font-medium">Amount</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {PAYMENTS.map((p) => (
                <tr key={p.id} className="transition hover:bg-accent/40">
                  <td className="px-4 py-3 font-mono text-xs">{p.id}</td>
                  <td className="px-4 py-3">{p.from}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.method}</td>
                  <td className="px-4 py-3"><Badge tone={p.amount < 0 ? "warning" : "neutral"}>{p.type}</Badge></td>
                  <td className={`px-4 py-3 text-right font-medium tabular-nums ${p.amount < 0 ? "text-destructive" : "text-success"}`}>
                    {p.amount < 0 ? "-" : "+"}${Math.abs(p.amount).toLocaleString()}
                  </td>
                  <td className="px-4 py-3"><Badge tone={TONE[p.status as keyof typeof TONE]}>{p.status}</Badge></td>
                  <td className="px-4 py-3 text-muted-foreground">{p.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </PageBody>
    </>
  );
}
