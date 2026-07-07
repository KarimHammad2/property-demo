import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, Plus, ListChecks, Clock, AlertTriangle, CheckCircle2 } from "@/lib/icons";
import { PageHeader, PageBody, Card, CardHeader, Badge, Btn } from "@/components/app/primitives";

export const Route = createFileRoute("/cleaning")({
  head: () => ({ meta: [{ title: "Cleaning · PropertyOS" }] }),
  component: CleaningPage,
});

const JOBS = [
  { time: "08:00", unit: "Marlow 4B", cleaner: "A. Mendes", status: "Done", duration: "1h 45m", checklist: 18, completed: 18 },
  { time: "09:30", unit: "Harborline 3F", cleaner: "T. Park", status: "In progress", duration: "30m elapsed", checklist: 16, completed: 11 },
  { time: "10:30", unit: "Cedar Cabin 3", cleaner: "Riverside Crew", status: "Queued", duration: "Est. 90m", checklist: 14, completed: 0 },
  { time: "11:30", unit: "Atelier 19 · 5C", cleaner: "L. Diaz", status: "Queued", duration: "Est. 60m", checklist: 12, completed: 0 },
  { time: "13:00", unit: "Northgate 11D", cleaner: "T. Park", status: "Delayed", duration: "Was 12:00", checklist: 14, completed: 0 },
  { time: "14:30", unit: "Ashbury Studio 7", cleaner: "L. Diaz", status: "Done", duration: "55m", checklist: 10, completed: 10 },
];

const STATUS = {
  Done: { tone: "success", icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
  "In progress": { tone: "info", icon: <Clock className="h-3.5 w-3.5" /> },
  Queued: { tone: "neutral", icon: <Clock className="h-3.5 w-3.5" /> },
  Delayed: { tone: "warning", icon: <AlertTriangle className="h-3.5 w-3.5" /> },
} as const;

function CleaningPage() {
  return (
    <>
      <PageHeader
        title="Cleaning"
        description="Today's schedule · 27 turnovers · 6 cleaners on duty"
        breadcrumb={["Operations", "Cleaning"]}
        actions={<Btn variant="primary"><Plus className="h-3.5 w-3.5" />Schedule cleaning</Btn>}
      />
      <PageBody className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          {[
            { label: "Completed today", value: "21", tone: "success" },
            { label: "In progress", value: "6", tone: "info" },
            { label: "Delayed", value: "1", tone: "warning" },
            { label: "Avg. turnover time", value: "1h 32m", tone: "neutral" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4">
              <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{s.label}</div>
              <div className="mt-1.5 text-xl font-semibold tabular-nums">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
          <Card>
            <CardHeader title="Schedule" description="Tuesday · Oct 29" action={<div className="text-xs text-muted-foreground">All cleaners</div>} />
            <ul className="divide-y divide-border">
              {JOBS.map((j) => {
                const s = STATUS[j.status as keyof typeof STATUS];
                return (
                  <li key={j.unit + j.time} className="flex items-center gap-4 px-5 py-3.5">
                    <div className="w-14 shrink-0 font-mono text-xs text-muted-foreground">{j.time}</div>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-md ${
                      s.tone === "success" ? "bg-success/10 text-success" : s.tone === "info" ? "bg-info/10 text-info" : s.tone === "warning" ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground"
                    }`}>{s.icon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium">{j.unit}</span>
                        <Badge tone={s.tone}>{j.status}</Badge>
                      </div>
                      <div className="mt-0.5 text-xs text-muted-foreground">{j.cleaner} · {j.duration}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground"><ListChecks className="mr-1 inline h-3 w-3" />{j.completed}/{j.checklist}</div>
                      <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                        <div className="h-full bg-primary" style={{ width: `${(j.completed / j.checklist) * 100}%` }} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>

          <Card>
            <CardHeader title={<span className="flex items-center gap-2"><Sparkles className="h-3.5 w-3.5 text-ai" />Performance</span>} description="This week" />
            <ul className="divide-y divide-border">
              {[
                { name: "A. Mendes", jobs: 14, score: 4.9, onTime: "100%" },
                { name: "T. Park", jobs: 12, score: 4.7, onTime: "92%" },
                { name: "L. Diaz", jobs: 11, score: 4.8, onTime: "100%" },
                { name: "Riverside Crew", jobs: 9, score: 4.6, onTime: "89%" },
                { name: "R. Okwu", jobs: 7, score: 4.7, onTime: "94%" },
              ].map((c) => (
                <li key={c.name} className="flex items-center gap-3 px-5 py-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-muted text-[10px] font-semibold">{c.name.split(" ").map((s) => s[0]).slice(0, 2).join("")}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.jobs} jobs · {c.onTime} on time</div>
                  </div>
                  <div className="text-sm font-semibold tabular-nums">{c.score}</div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </PageBody>
    </>
  );
}
