import { createFileRoute } from "@tanstack/react-router";
import { Plus, Filter, Download, MoreHorizontal, FileText } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";
import { INVOICES } from "@/lib/mock-data";

export const Route = createFileRoute("/invoices")({
  head: () => ({ meta: [{ title: "Invoices · PropertyOS" }] }),
  component: InvoicesPage,
});

const TONE = { Sent: "info", Paid: "success", Overdue: "destructive", Draft: "neutral" } as const;

function InvoicesPage() {
  return (
    <>
      <PageHeader
        title="Invoices"
        description="$72,320 outstanding · $284,910 collected this month"
        breadcrumb={["Finance", "Invoices"]}
        actions={
          <>
            <Btn variant="default"><Filter className="h-3.5 w-3.5" />Filters</Btn>
            <Btn variant="default"><Download className="h-3.5 w-3.5" />Export</Btn>
            <Btn variant="primary"><Plus className="h-3.5 w-3.5" />New invoice</Btn>
          </>
        }
      />
      <PageBody className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          {[
            { label: "Draft", value: "1", tone: "neutral" },
            { label: "Sent", value: "2 · $37,300", tone: "info" },
            { label: "Paid", value: "2 · $27,540", tone: "success" },
            { label: "Overdue", value: "1 · $2,140", tone: "destructive" },
          ].map((s) => (
            <div key={s.label} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{s.label}</div>
                <div className="mt-1 text-base font-semibold tabular-nums">{s.value}</div>
              </div>
              <Badge tone={s.tone as any}>{s.label}</Badge>
            </div>
          ))}
        </div>

        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface-muted text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Invoice</th>
                <th className="px-4 py-2.5 font-medium">Client</th>
                <th className="px-4 py-2.5 font-medium">Issued</th>
                <th className="px-4 py-2.5 font-medium">Due</th>
                <th className="px-4 py-2.5 text-right font-medium">Amount</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="w-8 px-2 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {INVOICES.map((i) => (
                <tr key={i.id} className="transition hover:bg-accent/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="font-mono text-xs font-medium">{i.id}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">{i.client}</td>
                  <td className="px-4 py-3 text-muted-foreground">{i.issued}</td>
                  <td className="px-4 py-3 text-muted-foreground">{i.due}</td>
                  <td className="px-4 py-3 text-right font-medium tabular-nums">${i.amount.toLocaleString()}</td>
                  <td className="px-4 py-3"><Badge tone={TONE[i.status as keyof typeof TONE]}>{i.status}</Badge></td>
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
