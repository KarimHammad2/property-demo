import { createFileRoute } from "@tanstack/react-router";
import { Plus, Filter, MoreHorizontal } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";
import { STAFF } from "@/lib/mock-data";

export const Route = createFileRoute("/staff")({
  head: () => ({ meta: [{ title: "Staff · PropertyOS" }] }),
  component: StaffPage,
});

function StaffPage() {
  return (
    <>
      <PageHeader
        title="Staff"
        description="Team members, roles and current workload"
        breadcrumb={["People", "Staff"]}
        actions={<><Btn variant="default"><Filter className="h-3.5 w-3.5" />Filters</Btn><Btn variant="primary"><Plus className="h-3.5 w-3.5" />Invite member</Btn></>}
      />
      <PageBody>
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface-muted text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Member</th>
                <th className="px-4 py-2.5 font-medium">Role</th>
                <th className="px-4 py-2.5 font-medium">Department</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Workload</th>
                <th className="w-8 px-2 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {STAFF.map((s) => (
                <tr key={s.name} className="transition hover:bg-accent/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-muted text-xs font-semibold">{s.name.split(" ").map((x) => x[0]).slice(0, 2).join("")}</span>
                      <div>
                        <div className="font-medium">{s.name}</div>
                        <div className="text-xs text-muted-foreground">@{s.name.toLowerCase().replace(/[^a-z]/g, "")}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{s.role}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.dept}</td>
                  <td className="px-4 py-3"><Badge tone={s.status === "Active" ? "success" : s.status === "On site" ? "info" : "neutral"}>{s.status}</Badge></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-32 overflow-hidden rounded-full bg-muted">
                        <div className={`h-full ${s.load > 75 ? "bg-warning" : "bg-primary"}`} style={{ width: `${s.load}%` }} />
                      </div>
                      <span className="text-xs tabular-nums text-muted-foreground">{s.load}%</span>
                    </div>
                  </td>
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
