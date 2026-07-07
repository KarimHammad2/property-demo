import { createFileRoute } from "@tanstack/react-router";
import { Plus, FileSignature, Eye, Download } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";
import { CONTRACTS } from "@/lib/mock-data";

export const Route = createFileRoute("/contracts")({
  head: () => ({ meta: [{ title: "Contracts · PropertyOS" }] }),
  component: ContractsPage,
});

const TONE = { Active: "success", Renewing: "warning", "Pending signature": "info", Expired: "destructive" } as const;

function ContractsPage() {
  return (
    <>
      <PageHeader
        title="Contracts"
        description="Property, owner, vendor and SLA agreements"
        breadcrumb={["Finance", "Contracts"]}
        actions={<Btn variant="primary"><Plus className="h-3.5 w-3.5" />New contract</Btn>}
      />
      <PageBody>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {CONTRACTS.map((c) => (
            <Card key={c.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <FileSignature className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono text-muted-foreground">{c.id}</span>
                      <Badge tone="neutral">{c.type}</Badge>
                    </div>
                    <div className="mt-0.5 text-sm font-semibold">{c.title}</div>
                    <div className="text-xs text-muted-foreground">{c.party}</div>
                  </div>
                </div>
                <Badge tone={TONE[c.status as keyof typeof TONE]}>{c.status}</Badge>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-3 text-xs">
                <div><div className="text-[10px] uppercase text-muted-foreground">Signed</div><div className="mt-0.5 font-medium">{c.signed}</div></div>
                <div><div className="text-[10px] uppercase text-muted-foreground">Expires</div><div className="mt-0.5 font-medium">{c.expires}</div></div>
              </div>
              <div className="mt-3 flex items-center justify-end gap-2">
                <Btn variant="ghost" size="sm"><Download className="h-3 w-3" />PDF</Btn>
                <Btn variant="default" size="sm"><Eye className="h-3 w-3" />Preview</Btn>
              </div>
            </Card>
          ))}
        </div>
      </PageBody>
    </>
  );
}
