import { createFileRoute } from "@tanstack/react-router";
import { Plus, Zap, GitBranch, CheckCircle2, Pause, Play, MoreHorizontal, ArrowRight, Bell, Mail, Wrench, Receipt } from "@/lib/icons";
import { PageHeader, PageBody, Card, CardHeader, Badge, Btn } from "@/components/app/primitives";
import { AUTOMATIONS } from "@/lib/mock-data";

export const Route = createFileRoute("/automation")({
  head: () => ({ meta: [{ title: "Automation · PropertyOS" }] }),
  component: AutomationPage,
});

function AutomationPage() {
  return (
    <>
      <PageHeader
        title="Automation"
        description="Workflows that run your operations automatically"
        breadcrumb={["Intelligence", "Automation"]}
        actions={<Btn variant="primary"><Plus className="h-3.5 w-3.5" />New automation</Btn>}
      />
      <PageBody className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          {[
            { label: "Active workflows", value: "12" },
            { label: "Runs (30d)", value: "2,448" },
            { label: "Avg. success", value: "98.6%" },
            { label: "Hours saved", value: "184" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4">
              <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{s.label}</div>
              <div className="mt-1.5 text-xl font-semibold tabular-nums">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Featured canvas */}
        <Card>
          <CardHeader
            title="Booking · Pre-arrival workflow"
            description="Trigger → conditions → actions"
            action={<><Btn variant="default" size="sm"><Play className="h-3 w-3" />Test</Btn><Btn variant="default" size="sm">Edit</Btn></>}
          />
          <div className="p-6">
            <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
              <Node tone="ai" icon={<Zap className="h-3.5 w-3.5" />} title="Trigger" sub="Booking · 24h before check-in" />
              <Arrow />
              <Node tone="info" icon={<GitBranch className="h-3.5 w-3.5" />} title="Condition" sub="Channel = Direct OR Airbnb" />
              <Arrow />
              <div className="flex flex-col gap-2">
                <Node tone="primary" icon={<Mail className="h-3.5 w-3.5" />} title="Action" sub="Send check-in instructions" />
                <Node tone="primary" icon={<Bell className="h-3.5 w-3.5" />} title="Action" sub="Notify cleaner team" />
                <Node tone="primary" icon={<Wrench className="h-3.5 w-3.5" />} title="Action" sub="Create pre-stay inspection" />
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3 rounded-lg border border-dashed border-border bg-surface-muted/60 p-3 text-xs text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-success" />
              Last run 4 minutes ago · Sent reminder to <span className="font-medium text-foreground">Eleanor Whitcomb</span> for BK-10248. <span className="ml-auto">Next run in 12h</span>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="All automations" description="Most recent runs" action={<Btn variant="ghost" size="sm">Templates</Btn>} />
          <ul className="divide-y divide-border">
            {AUTOMATIONS.map((a) => (
              <li key={a.name} className="flex items-center gap-3 px-5 py-3.5">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-md ${a.status === "Active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                  {a.status === "Active" ? <CheckCircle2 className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{a.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{a.trigger}</div>
                </div>
                <div className="hidden text-right sm:block">
                  <div className="text-xs tabular-nums">{a.runs.toLocaleString()} runs</div>
                  <div className="text-[11px] text-muted-foreground">{a.success}% success</div>
                </div>
                <Badge tone={a.status === "Active" ? "success" : "neutral"}>{a.status}</Badge>
                <button className="grid h-7 w-7 place-items-center rounded hover:bg-accent"><MoreHorizontal className="h-3.5 w-3.5" /></button>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader title="Templates" description="Start from a proven recipe" />
          <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Mail, title: "Welcome message on booking", sub: "Send guest a welcome email instantly" },
              { icon: Receipt, title: "Auto-send invoice on check-out", sub: "Generate and email final invoice" },
              { icon: Wrench, title: "Maintenance escalation", sub: "Notify manager if unresolved 48h" },
              { icon: Bell, title: "Low occupancy alert", sub: "Ping owner if <70% for 7 days" },
              { icon: Zap, title: "Dynamic pricing sync", sub: "Push prices to OTAs every morning" },
              { icon: GitBranch, title: "Post-stay review request", sub: "Auto-request review 48h after stay" },
            ].map((t) => (
              <button key={t.title} className="group rounded-lg border border-border bg-surface p-3 text-left transition hover:border-border-strong hover:shadow-md">
                <div className="flex items-center gap-2"><t.icon className="h-4 w-4 text-primary" /><span className="text-sm font-medium">{t.title}</span></div>
                <div className="mt-1 text-xs text-muted-foreground">{t.sub}</div>
                <div className="mt-2 text-xs font-medium text-primary opacity-0 transition group-hover:opacity-100">Use template →</div>
              </button>
            ))}
          </div>
        </Card>
      </PageBody>
    </>
  );
}

function Node({ tone, icon, title, sub }: { tone: "primary" | "info" | "ai"; icon: React.ReactNode; title: string; sub: string }) {
  const toneClass = tone === "primary" ? "border-primary/30 bg-primary/5" : tone === "info" ? "border-info/30 bg-info/5" : "border-ai/30 bg-ai/5";
  const iconClass = tone === "primary" ? "bg-primary text-primary-foreground" : tone === "info" ? "bg-info text-info-foreground" : "bg-ai text-ai-foreground";
  return (
    <div className={`flex w-[220px] shrink-0 items-center gap-3 rounded-lg border px-3 py-2.5 ${toneClass}`}>
      <span className={`grid h-7 w-7 place-items-center rounded-md ${iconClass}`}>{icon}</span>
      <div className="min-w-0">
        <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{title}</div>
        <div className="truncate text-xs font-medium">{sub}</div>
      </div>
    </div>
  );
}
function Arrow() { return <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground sm:block" />; }
