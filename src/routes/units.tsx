import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BedDouble, Bath, Wifi, Plus, Filter, MoreHorizontal } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";
import { PROPERTIES, UNITS, type Unit } from "@/lib/mock-data";
import { CreateUnitDialog } from "@/components/app/create-unit-dialog";

export const Route = createFileRoute("/units")({
  head: () => ({ meta: [{ title: "Units · PropertyOS" }] }),
  component: UnitsPage,
});

const STATUS_TONE: Record<string, "success" | "info" | "warning" | "destructive" | "neutral"> = {
  Occupied: "success", Reserved: "info", Cleaning: "warning", Maintenance: "destructive", Available: "neutral",
};

function nextUnitId(units: Unit[]) {
  const nums = units.map((u) => parseInt(u.id.replace("U-", ""), 10)).filter((n) => !Number.isNaN(n));
  const max = nums.length ? Math.max(...nums) : 160;
  return `U-${max + 1}`;
}

function UnitsPage() {
  const [units, setUnits] = useState(UNITS);
  const [dialogOpen, setDialogOpen] = useState(false);

  const nextId = useMemo(() => nextUnitId(units), [units]);
  const propertyCount = new Set(units.map((u) => u.property)).size;

  return (
    <>
      <PageHeader
        title="Units"
        description={`${units.length} units across ${propertyCount} properties`}
        breadcrumb={["Portfolio", "Units"]}
        actions={
          <>
            <Btn variant="default"><Filter className="h-3.5 w-3.5" />Filters</Btn>
            <Btn variant="primary" onClick={() => setDialogOpen(true)}><Plus className="h-3.5 w-3.5" />Add unit</Btn>
          </>
        }
      />
      <PageBody>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {units.map((u) => (
            <Card key={u.id} className="overflow-hidden transition hover:shadow-md">
              <div className="relative h-32 bg-muted">
                <img src={u.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute left-3 top-3"><Badge tone={STATUS_TONE[u.status]}>{u.status}</Badge></div>
                <button className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-md bg-background/80 backdrop-blur"><MoreHorizontal className="h-3.5 w-3.5" /></button>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{u.name}</div>
                    <div className="truncate text-xs text-muted-foreground">{u.property}</div>
                  </div>
                  <div className="text-right text-xs">
                    <div className="text-[10px] uppercase text-muted-foreground">MTD</div>
                    <div className="font-semibold tabular-nums">${u.revenue.toLocaleString()}</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3 border-t border-border pt-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" />{u.beds || "Studio"}</span>
                  <span className="inline-flex items-center gap-1"><Bath className="h-3.5 w-3.5" />{u.baths}</span>
                  <span className="inline-flex items-center gap-1"><Wifi className="h-3.5 w-3.5" />Wi-Fi</span>
                  <span className="ml-auto">Next: <span className="font-medium text-foreground">{u.nextTurnover}</span></span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </PageBody>
      <CreateUnitDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        nextId={nextId}
        properties={PROPERTIES}
        onCreate={(u) => setUnits((prev) => [u, ...prev])}
      />
    </>
  );
}
