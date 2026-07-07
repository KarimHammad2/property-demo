import { createFileRoute } from "@tanstack/react-router";
import { Star, Plus, Filter, MoreHorizontal } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";
import { GUESTS } from "@/lib/mock-data";

export const Route = createFileRoute("/guests")({
  head: () => ({ meta: [{ title: "Guests · PropertyOS" }] }),
  component: GuestsPage,
});

function GuestsPage() {
  return (
    <>
      <PageHeader
        title="Guests"
        description="Profiles, preferences and lifetime value"
        breadcrumb={["People", "Guests"]}
        actions={<><Btn variant="default"><Filter className="h-3.5 w-3.5" />Filters</Btn><Btn variant="primary"><Plus className="h-3.5 w-3.5" />Add guest</Btn></>}
      />
      <PageBody>
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface-muted text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Guest</th>
                <th className="px-4 py-2.5 font-medium">Email</th>
                <th className="px-4 py-2.5 text-right font-medium">Stays</th>
                <th className="px-4 py-2.5 text-right font-medium">Lifetime value</th>
                <th className="px-4 py-2.5 font-medium">Last stay</th>
                <th className="px-4 py-2.5 font-medium">Tags</th>
                <th className="w-8 px-2 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {GUESTS.map((g) => (
                <tr key={g.email} className="transition hover:bg-accent/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-muted text-xs font-semibold">
                        {g.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5 font-medium">{g.name} {g.vip && <Star className="h-3 w-3 fill-warning text-warning" />}</div>
                        <div className="text-xs text-muted-foreground">Customer since 2022</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{g.email}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{g.stays}</td>
                  <td className="px-4 py-3 text-right font-medium tabular-nums">${g.lifetime.toLocaleString()}</td>
                  <td className="px-4 py-3 text-muted-foreground">{g.last}</td>
                  <td className="px-4 py-3"><div className="flex gap-1">{g.vip && <Badge tone="ai">VIP</Badge>}<Badge tone="neutral">Returning</Badge></div></td>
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
