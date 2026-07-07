import { createFileRoute } from "@tanstack/react-router";
import { Folder, File, FileText, Image as ImageIcon, FileSpreadsheet, Search, Upload, Plus, MoreHorizontal } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";

export const Route = createFileRoute("/documents")({
  head: () => ({ meta: [{ title: "Documents · PropertyOS" }] }),
  component: DocumentsPage,
});

const FOLDERS = [
  { name: "Property documents", count: 218, color: "primary" },
  { name: "Owner statements", count: 84, color: "info" },
  { name: "Guest IDs", count: 152, color: "neutral" },
  { name: "Invoices", count: 96, color: "success" },
  { name: "Inspection reports", count: 47, color: "warning" },
  { name: "Contracts", count: 32, color: "ai" },
];

const FILES = [
  { name: "Marlow 4B – Inspection Oct 2025.pdf", type: "PDF", size: "2.4 MB", updated: "Oct 28", tag: "Inspection", icon: FileText },
  { name: "Halcyon – October statement.pdf", type: "PDF", size: "812 KB", updated: "Oct 26", tag: "Owners", icon: FileText },
  { name: "Sundial 2A – Leak photos.zip", type: "ZIP", size: "18.2 MB", updated: "Oct 26", tag: "Maintenance", icon: ImageIcon },
  { name: "INV-2031 – Lakeshore.pdf", type: "PDF", size: "412 KB", updated: "Oct 24", tag: "Invoice", icon: FileText },
  { name: "Q4 pricing strategy.xlsx", type: "XLSX", size: "240 KB", updated: "Oct 22", tag: "Revenue", icon: FileSpreadsheet },
  { name: "Harborline – Floor plans.pdf", type: "PDF", size: "5.1 MB", updated: "Oct 20", tag: "Property", icon: FileText },
  { name: "Cleaning SOPs v3.docx", type: "DOCX", size: "138 KB", updated: "Oct 18", tag: "Operations", icon: File },
];

function DocumentsPage() {
  return (
    <>
      <PageHeader
        title="Documents"
        description="629 files · 8.2 GB used of 50 GB"
        breadcrumb={["Workspace", "Documents"]}
        actions={<><Btn variant="default"><Upload className="h-3.5 w-3.5" />Upload</Btn><Btn variant="primary"><Plus className="h-3.5 w-3.5" />New folder</Btn></>}
      />
      <PageBody className="space-y-4">
        <div className="flex h-9 items-center gap-2 rounded-md border border-border bg-surface px-3">
          <Search className="h-3.5 w-3.5 text-muted-foreground" />
          <input placeholder="Search documents, tags, properties…" className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
        </div>

        <div>
          <div className="mb-2 px-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Folders</div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {FOLDERS.map((f) => (
              <Card key={f.name} className="cursor-pointer p-3 transition hover:shadow-md">
                <Folder className={`h-6 w-6 ${
                  f.color === "primary" ? "text-primary" : f.color === "info" ? "text-info" : f.color === "success" ? "text-success" : f.color === "warning" ? "text-warning" : f.color === "ai" ? "text-ai" : "text-muted-foreground"
                }`} />
                <div className="mt-2 truncate text-sm font-medium">{f.name}</div>
                <div className="text-xs text-muted-foreground">{f.count} files</div>
              </Card>
            ))}
          </div>
        </div>

        <Card className="overflow-hidden">
          <div className="border-b border-border px-5 py-3 text-sm font-semibold">Recent files</div>
          <table className="w-full text-sm">
            <thead className="bg-surface-muted text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr><th className="px-4 py-2.5 font-medium">Name</th><th className="px-4 py-2.5 font-medium">Type</th><th className="px-4 py-2.5 font-medium">Size</th><th className="px-4 py-2.5 font-medium">Updated</th><th className="px-4 py-2.5 font-medium">Tag</th><th className="w-8 px-2 py-2.5" /></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {FILES.map((f) => (
                <tr key={f.name} className="transition hover:bg-accent/40">
                  <td className="px-4 py-3"><div className="flex items-center gap-2.5"><f.icon className="h-4 w-4 text-muted-foreground" /><span className="font-medium">{f.name}</span></div></td>
                  <td className="px-4 py-3 text-muted-foreground">{f.type}</td>
                  <td className="px-4 py-3 text-muted-foreground tabular-nums">{f.size}</td>
                  <td className="px-4 py-3 text-muted-foreground">{f.updated}</td>
                  <td className="px-4 py-3"><Badge tone="neutral">{f.tag}</Badge></td>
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
