import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Star, Paperclip, Send, MoreHorizontal, Sparkles, Filter } from "@/lib/icons";
import { PageHeader, Card, Badge, Btn } from "@/components/app/primitives";
import { MESSAGES_THREADS } from "@/lib/mock-data";

export const Route = createFileRoute("/messages")({
  head: () => ({ meta: [{ title: "Messages · PropertyOS" }] }),
  component: MessagesPage,
});

const CHANNEL_ICON: Record<string, React.ReactNode> = {
  channel: <span className="text-[11px] font-semibold text-muted-foreground">#</span>,
  dm: <span className="h-2 w-2 rounded-full bg-success" />,
};

function MessagesPage() {
  const [active, setActive] = useState(MESSAGES_THREADS[0]);

  const isChannel = active.type === "channel";
  const threadLabel = isChannel ? active.channel : active.from;
  const composeTarget = isChannel ? active.channel : active.from;

  return (
    <>
      <PageHeader
        title="Messages"
        description="Internal team chat · channels and direct messages"
        breadcrumb={["Workspace", "Messages"]}
        actions={<Btn variant="default"><Filter className="h-3.5 w-3.5" />Filters</Btn>}
      />
      <div className="grid h-[calc(100vh-3.5rem-97px)] grid-cols-[340px_minmax(0,1fr)_320px]">
        {/* Inbox */}
        <aside className="flex flex-col border-r border-border">
          <div className="border-b border-border p-3">
            <div className="flex h-8 items-center gap-2 rounded-md border border-border bg-surface px-2.5 text-sm">
              <Search className="h-3.5 w-3.5 text-muted-foreground" />
              <input placeholder="Search channels and people" className="flex-1 bg-transparent outline-none placeholder:text-muted-foreground" />
            </div>
            <div className="mt-2 flex items-center gap-1">
              {["All", "Unread", "Channels", "DMs"].map((t, i) => (
                <button key={t} className={`rounded-md px-2 py-1 text-[11px] font-medium ${i === 0 ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent/60"}`}>{t}</button>
              ))}
            </div>
          </div>
          <ul className="scrollbar-thin flex-1 divide-y divide-border overflow-y-auto">
            {MESSAGES_THREADS.map((t) => (
              <li key={t.id}>
                <button onClick={() => setActive(t)} className={`flex w-full gap-3 px-3 py-3 text-left transition ${active.id === t.id ? "bg-accent/60" : "hover:bg-accent/40"}`}>
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">
                    {t.type === "channel" ? "#" : t.from.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className={`truncate text-sm ${t.unread ? "font-semibold" : "font-medium"}`}>
                        {t.type === "channel" ? t.channel : t.from}
                      </span>
                      {CHANNEL_ICON[t.type]}
                      <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">{t.time}</span>
                    </div>
                    <div className="truncate text-xs font-medium">{t.subject}</div>
                    <div className="truncate text-[11px] text-muted-foreground">
                      {t.type === "channel" ? `${t.from}: ` : ""}{t.preview}
                    </div>
                  </div>
                  {t.unread && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Thread */}
        <section className="flex min-w-0 flex-col">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">{threadLabel}</span>
                <Badge tone="neutral">{isChannel ? "Channel" : "Direct message"}</Badge>
              </div>
              <div className="text-xs text-muted-foreground">{active.subject}</div>
            </div>
            <div className="flex items-center gap-1.5">
              <Btn variant="ghost" size="sm"><Star className="h-3.5 w-3.5" /></Btn>
              <Btn variant="default" size="sm">{isChannel ? "View property" : "View profile"}</Btn>
              <Btn variant="ghost" size="sm"><MoreHorizontal className="h-3.5 w-3.5" /></Btn>
            </div>
          </div>
          <div className="scrollbar-thin flex-1 overflow-y-auto px-5 py-5">
            <div className="mx-auto max-w-2xl space-y-4">
              <Bubble side="left" name={active.from} time="2m ago">{active.preview}</Bubble>
              <Bubble side="right" name="Lena Ortiz" time="just now">
                {isChannel
                  ? "Thanks — I'll loop in housekeeping and confirm the lockbox code is still active for tonight."
                  : "Yes, go ahead with the compatible relay from stock. Let me know once it's swapped in."}
              </Bubble>
              <Card className="border-ai/30 bg-ai/5">
                <div className="flex items-center gap-2 border-b border-ai/20 px-4 py-2 text-xs font-semibold text-ai">
                  <Sparkles className="h-3.5 w-3.5" />AI suggested replies
                </div>
                <ul className="divide-y divide-ai/10 text-sm">
                  {(isChannel
                    ? [
                        "I'll coordinate with housekeeping and confirm by 4 PM.",
                        "Lockbox code is still 4827 — I'll add a note to the booking.",
                        "Can someone from maintenance do a quick walk-through before they arrive?",
                      ]
                    : [
                        "Approved — use the compatible relay from stock.",
                        "Hold off for now. Let's wait for the backorder to arrive tomorrow.",
                        "Thanks. Please update the maintenance ticket when it's done.",
                      ]
                  ).map((s) => (
                    <li key={s} className="flex items-start gap-2 px-4 py-2.5">
                      <span className="flex-1">{s}</span>
                      <Btn variant="ghost" size="sm">Insert</Btn>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
          <div className="border-t border-border bg-background p-4">
            <div className="mx-auto flex max-w-2xl items-end gap-2 rounded-xl border border-border bg-surface p-2">
              <button className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-accent"><Paperclip className="h-4 w-4" /></button>
              <textarea rows={1} placeholder={`Message ${composeTarget}…`} className="max-h-32 flex-1 resize-none bg-transparent py-1.5 text-sm outline-none placeholder:text-muted-foreground" />
              <Btn variant="primary">Send <Send className="h-3.5 w-3.5" /></Btn>
            </div>
          </div>
        </section>

        {/* Details */}
        <aside className="border-l border-border bg-surface-muted/50 p-4">
          {isChannel ? (
            <>
              <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Channel</div>
              <div className="mt-2 flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-muted text-lg font-semibold">#</span>
                <div>
                  <div className="text-sm font-semibold">{active.channel}</div>
                  <div className="text-xs text-muted-foreground">{active.members} members · {active.subject}</div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-border bg-surface p-2"><div className="text-[10px] uppercase text-muted-foreground">Property</div><div className="mt-0.5 font-semibold">Sundial Court</div></div>
                <div className="rounded-lg border border-border bg-surface p-2"><div className="text-[10px] uppercase text-muted-foreground">Unit</div><div className="mt-0.5 font-semibold">2A</div></div>
                <div className="rounded-lg border border-border bg-surface p-2"><div className="text-[10px] uppercase text-muted-foreground">Ticket</div><div className="mt-0.5 font-semibold">M-0419</div></div>
                <div className="rounded-lg border border-border bg-surface p-2"><div className="text-[10px] uppercase text-muted-foreground">Priority</div><div className="mt-0.5 font-semibold text-destructive">Urgent</div></div>
              </div>
              <div className="mt-5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Members</div>
              <ul className="mt-2 space-y-2">
                {["Lena Ortiz", "Marcus Hale", "Riya Anand", "R. Okwu"].map((m) => (
                  <li key={m} className="flex items-center gap-2 text-xs">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-muted text-[9px] font-semibold">{m.split(" ").map((s) => s[0]).slice(0, 2).join("")}</span>
                    <span className="font-medium">{m}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Team member</div>
              <div className="mt-2 flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-muted text-sm font-semibold">{active.from.split(" ").map((s) => s[0]).slice(0, 2).join("")}</span>
                <div>
                  <div className="text-sm font-semibold">{active.from}</div>
                  <div className="text-xs text-muted-foreground">Lead Technician · On site</div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-border bg-surface p-2"><div className="text-[10px] uppercase text-muted-foreground">Department</div><div className="mt-0.5 font-semibold">Maintenance</div></div>
                <div className="rounded-lg border border-border bg-surface p-2"><div className="text-[10px] uppercase text-muted-foreground">Workload</div><div className="mt-0.5 font-semibold">64%</div></div>
                <div className="rounded-lg border border-border bg-surface p-2"><div className="text-[10px] uppercase text-muted-foreground">Open tickets</div><div className="mt-0.5 font-semibold">3</div></div>
                <div className="rounded-lg border border-border bg-surface p-2"><div className="text-[10px] uppercase text-muted-foreground">Status</div><div className="mt-0.5 font-semibold text-success">On site</div></div>
              </div>
            </>
          )}
          <div className="mt-5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Pinned note</div>
          <textarea className="mt-2 h-24 w-full resize-none rounded-md border border-border bg-surface p-2 text-xs outline-none focus:border-primary" placeholder="Pin context for the team…" />
        </aside>
      </div>
    </>
  );
}

function Bubble({ side, name, time, children }: { side: "left" | "right"; name: string; time: string; children: React.ReactNode }) {
  const right = side === "right";
  return (
    <div className={`flex items-end gap-2 ${right ? "flex-row-reverse" : ""}`}>
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-muted text-[10px] font-semibold">
        {name.split(" ").map((s) => s[0]).slice(0, 2).join("")}
      </span>
      <div className={`max-w-[80%] rounded-2xl border px-3.5 py-2 text-sm ${right ? "rounded-br-md border-primary/20 bg-primary/10" : "rounded-bl-md border-border bg-surface"}`}>
        <div className="mb-0.5 flex items-center gap-2 text-[10px] text-muted-foreground">
          <span className="font-medium text-foreground">{name}</span>
          <span>{time}</span>
        </div>
        {children}
      </div>
    </div>
  );
}
