import { createFileRoute } from "@tanstack/react-router";
import { Plus, Filter, MoreHorizontal } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";
import { OWNERS } from "@/lib/mock-data";

export const Route = createFileRoute("/owners")({
  head: () => ({ meta: [{ title: "Owners · PropertyOS" }] }),
  component: OwnersPage,
});

function OwnersPage() {
  return (
    <>
      <PageHeader
        title="Owners"
        description="Owner relationships, payouts and statements"
        breadcrumb={["People", "Owners"]}
        actions={<><Btn variant="default"><Filter className="h-3.5 w-3.5" />Filters</Btn><Btn variant="primary"><Plus className="h-3.5 w-3.5" />Add owner</Btn></>}
      />
      <PageBody className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total owners", value: OWNERS.length },
            { label: "MTD payouts", value: "$247,880" },
            { label: "Avg. satisfaction", value: "4.82 / 5" },
            { label: "Pending statements", value: 3 },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4">
              <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{s.label}</div>
              <div className="mt-1.5 text-xl font-semibold tabular-nums">{s.value}</div>
            </div>
          ))}
        </div>
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface-muted text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Owner</th>
                <th className="px-4 py-2.5 font-medium">Primary contact</th>
                <th className="px-4 py-2.5 text-right font-medium">Properties</th>
                <th className="px-4 py-2.5 text-right font-medium">Units</th>
                <th className="px-4 py-2.5 text-right font-medium">MTD payout</th>
                <th className="px-4 py-2.5 text-right font-medium">YTD payout</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="w-8 px-2 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {OWNERS.map((o) => (
                <tr key={o.name} className="transition hover:bg-accent/40">
                  <td className="px-4 py-3"><div className="font-medium">{o.name}</div></td>
                  <td className="px-4 py-3 text-muted-foreground">{o.contact}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{o.properties}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{o.units}</td>
                  <td className="px-4 py-3 text-right font-medium tabular-nums">${o.mtd.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right tabular-nums">${o.ytd.toLocaleString()}</td>
                  <td className="px-4 py-3"><Badge tone={o.status === "Active" ? "success" : "info"}>{o.status}</Badge></td>
                  <td className="px-2 py-3"><button className="grid h-7 w-7 place-items-center rounded hover:bg-accent"><MoreHorizontal className="h-3.5 w-3.5" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </PageBody>
    </>
  );
}
