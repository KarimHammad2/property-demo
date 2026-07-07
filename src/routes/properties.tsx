import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Grid3x3, List, Filter, Plus, MapPin, MoreHorizontal, TrendingUp } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";
import { PROPERTIES, type Property } from "@/lib/mock-data";
import { CreatePropertyDialog } from "@/components/app/create-property-dialog";

export const Route = createFileRoute("/properties")({
  head: () => ({ meta: [{ title: "Properties · PropertyOS" }] }),
  validateSearch: (search: Record<string, unknown>) => ({
    create: search.create === "1" || search.create === true,
  }),
  component: PropertiesPage,
});

function nextPropertyId(properties: Property[]) {
  const nums = properties.map((p) => parseInt(p.id.replace("p-", ""), 10)).filter((n) => !Number.isNaN(n));
  const max = nums.length ? Math.max(...nums) : 8;
  return `p-${String(max + 1).padStart(3, "0")}`;
}

function PropertiesPage() {
  const { create } = Route.useSearch();
  const [properties, setProperties] = useState(PROPERTIES);
  const [view, setView] = useState<"grid" | "table">("grid");
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    if (create) setDialogOpen(true);
  }, [create]);

  const nextId = useMemo(() => nextPropertyId(properties), [properties]);
  const totalUnits = properties.reduce((a, p) => a + p.units, 0);

  return (
    <>
      <PageHeader
        title="Properties"
        description={`${properties.length} properties · ${totalUnits} units under management`}
        breadcrumb={["Portfolio", "Properties"]}
        actions={
          <>
            <div className="flex items-center rounded-md border border-border bg-surface p-0.5">
              <button onClick={() => setView("grid")} className={`grid h-7 w-7 place-items-center rounded ${view === "grid" ? "bg-accent" : "text-muted-foreground"}`}><Grid3x3 className="h-3.5 w-3.5" /></button>
              <button onClick={() => setView("table")} className={`grid h-7 w-7 place-items-center rounded ${view === "table" ? "bg-accent" : "text-muted-foreground"}`}><List className="h-3.5 w-3.5" /></button>
            </div>
            <Btn variant="default"><Filter className="h-3.5 w-3.5" />Filters</Btn>
            <Btn variant="primary" onClick={() => setDialogOpen(true)}><Plus className="h-3.5 w-3.5" />Add property</Btn>
          </>
        }
      />
      <PageBody>
        {view === "grid" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {properties.map((p) => (
              <Card key={p.id} className="overflow-hidden transition hover:shadow-md">
                <div className="relative h-36 bg-muted">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                  <div className="absolute left-3 top-3"><Badge tone={p.status === "Active" ? "success" : p.status === "Paused" ? "warning" : "info"}>{p.status}</Badge></div>
                  <button className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-md bg-background/80 backdrop-blur hover:bg-background"><MoreHorizontal className="h-3.5 w-3.5" /></button>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{p.name}</div>
                      <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{p.city}</div>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border pt-3 text-xs">
                    <Stat label="Units" value={p.units} />
                    <Stat label="Occupancy" value={`${p.occupancy}%`} />
                    <Stat label="MTD" value={`$${(p.revenueMtd / 1000).toFixed(1)}k`} />
                  </div>
                  <div className="mt-3 text-[11px] text-muted-foreground">Owner · <span className="font-medium text-foreground">{p.owner}</span></div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-surface-muted text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                <tr>
                  <Th>Property</Th><Th>City</Th><Th>Owner</Th><Th align="right">Units</Th><Th align="right">Occupancy</Th><Th align="right">MTD revenue</Th><Th>Status</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {properties.map((p) => (
                  <tr key={p.id} className="transition hover:bg-accent/40">
                    <Td>
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt="" className="h-8 w-12 rounded object-cover" />
                        <div>
                          <div className="font-medium">{p.name}</div>
                          <div className="text-xs text-muted-foreground">{p.address}</div>
                        </div>
                      </div>
                    </Td>
                    <Td><span className="text-muted-foreground">{p.city}</span></Td>
                    <Td>{p.owner}</Td>
                    <Td align="right" className="tabular-nums">{p.units}</Td>
                    <Td align="right" className="tabular-nums">
                      <span className="inline-flex items-center gap-1"><TrendingUp className="h-3 w-3 text-success" />{p.occupancy}%</span>
                    </Td>
                    <Td align="right" className="tabular-nums">${p.revenueMtd.toLocaleString()}</Td>
                    <Td><Badge tone={p.status === "Active" ? "success" : p.status === "Paused" ? "warning" : "info"}>{p.status}</Badge></Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </PageBody>
      <CreatePropertyDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        nextId={nextId}
        onCreate={(p) => setProperties((prev) => [p, ...prev])}
      />
    </>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 text-sm font-semibold tabular-nums">{value}</div>
    </div>
  );
}

export function Th({ children, align = "left" }: { children: React.ReactNode; align?: "left" | "right" }) {
  return <th className={`px-4 py-2.5 font-medium ${align === "right" ? "text-right" : ""}`}>{children}</th>;
}
export function Td({ children, align = "left", className = "" }: { children: React.ReactNode; align?: "left" | "right"; className?: string }) {
  return <td className={`px-4 py-3 ${align === "right" ? "text-right" : ""} ${className}`}>{children}</td>;
}
