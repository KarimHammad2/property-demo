import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send, Sparkles, Bot, Paperclip, ChevronRight, History, BookOpen, Plus, MoreHorizontal, TrendingUp, Users, Wrench, Receipt } from "@/lib/icons";
import { PageHeader, Card, Badge, Btn } from "@/components/app/primitives";
import { AI_SUGGESTIONS } from "@/lib/mock-data";

export const Route = createFileRoute("/ai-assistant")({
  head: () => ({ meta: [{ title: "AI Assistant · PropertyOS" }] }),
  component: AIPage,
});

type Msg = { role: "user" | "ai"; content: React.ReactNode };

const SEED: Msg[] = [
  { role: "user", content: "How many units will be empty next week?" },
  { role: "ai", content: (
      <div>
        <p>You'll have <strong>23 unit-nights</strong> empty between <strong>Nov 3 – Nov 9</strong> across 6 properties. Largest gaps:</p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <MiniCard title="Quay 12 · 9A" sub="5 nights vacant" />
          <MiniCard title="Atelier 19 · 5C" sub="4 nights vacant" />
          <MiniCard title="Northgate · 6B" sub="3 nights vacant" />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Recommendation: enable a <strong>last-minute discount</strong> of 8% for Quay 12 and Atelier 19. Projected lift: <strong>+$1,820</strong>.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Btn variant="ai" size="sm"><Sparkles className="h-3 w-3" />Apply discount</Btn>
          <Btn variant="default" size="sm">Open units</Btn>
          <Btn variant="ghost" size="sm">Explain</Btn>
        </div>
      </div>
    )},
];

function AIPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>(SEED);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", content: text }, { role: "ai", content: <Thinking /> }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => {
        const copy = m.slice(0, -1);
        return [...copy, { role: "ai", content: <p>Live AI responses aren't connected yet. Here's a static example based on your portfolio data.</p> }];
      });
    }, 900);
  };

  return (
    <>
      <PageHeader
        title="AI Assistant"
        description="Ask anything about your portfolio. Connected to bookings, finance, maintenance and guests."
        breadcrumb={["Intelligence", "AI Assistant"]}
        actions={
          <>
            <Btn variant="default"><History className="h-3.5 w-3.5" />History</Btn>
            <Btn variant="ai"><Plus className="h-3.5 w-3.5" />New conversation</Btn>
          </>
        }
      />
      <div className="grid h-[calc(100vh-3.5rem-97px)] grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_320px]">
        {/* History */}
        <aside className="hidden border-r border-border bg-surface-muted/50 p-3 lg:block">
          <div className="px-2 pb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Conversations</div>
          <ul className="space-y-0.5">
            {[
              { t: "Empty units next week", time: "Now", active: true },
              { t: "October owner report — Halcyon", time: "1h" },
              { t: "Forecast Q4 revenue", time: "Yesterday" },
              { t: "Guest complaints summary", time: "Yesterday" },
              { t: "Find low occupancy properties", time: "Mon" },
              { t: "Schedule deep clean at Quay 12", time: "Mon" },
              { t: "Executive summary · September", time: "Sep 30" },
            ].map((c, i) => (
              <li key={i}>
                <button className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-[13px] ${c.active ? "bg-accent" : "hover:bg-accent/60"}`}>
                  <span className="truncate">{c.t}</span>
                  <span className="shrink-0 text-[10px] text-muted-foreground">{c.time}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 px-2 pb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Knowledge</div>
          <ul className="space-y-0.5 text-[13px]">
            {["Operations playbook", "Cleaning SOPs", "Owner agreements", "Pricing strategy 2025"].map((k) => (
              <li key={k}><button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 hover:bg-accent/60"><BookOpen className="h-3.5 w-3.5 text-muted-foreground" /><span className="truncate">{k}</span></button></li>
            ))}
          </ul>
        </aside>

        {/* Chat */}
        <section className="flex min-w-0 flex-col">
          <div className="scrollbar-thin flex-1 overflow-y-auto px-6 py-6">
            <div className="mx-auto max-w-3xl space-y-5">
              {messages.map((m, i) => <Message key={i} role={m.role}>{m.content}</Message>)}
            </div>
          </div>

          {/* Suggested prompts */}
          {messages.length <= 2 && (
            <div className="mx-auto w-full max-w-3xl px-6">
              <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Try asking</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {AI_SUGGESTIONS.slice(0, 8).map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted-foreground transition hover:border-ai/40 hover:bg-ai/5 hover:text-ai">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Composer */}
          <div className="border-t border-border bg-background p-4">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-end gap-2 rounded-xl border border-border bg-surface p-2 shadow-xs focus-within:border-ai/40 focus-within:ring-2 focus-within:ring-ai/20">
                <button className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-accent"><Paperclip className="h-4 w-4" /></button>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
                  placeholder="Ask the assistant — try 'forecast revenue for November'"
                  rows={1}
                  className="max-h-32 flex-1 resize-none bg-transparent py-1.5 text-sm outline-none placeholder:text-muted-foreground"
                />
                <Btn variant="ai" onClick={() => send(input)} disabled={!input.trim()}>
                  Send <Send className="h-3.5 w-3.5" />
                </Btn>
              </div>
              <div className="mt-1.5 px-1 text-[11px] text-muted-foreground">AI uses your live portfolio data. Always double-check before acting.</div>
            </div>
          </div>
        </section>

        {/* Context panel */}
        <aside className="hidden border-l border-border bg-surface-muted/50 lg:block">
          <div className="p-4">
            <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Context</div>
            <div className="mt-2 space-y-2">
              <ContextChip icon={<TrendingUp className="h-3.5 w-3.5 text-success" />} title="Portfolio · 135 units" sub="Occupancy 87.4% · MTD $284,910" />
              <ContextChip icon={<Users className="h-3.5 w-3.5 text-info" />} title="42 active guests" sub="8 VIP · 5 checking in today" />
              <ContextChip icon={<Wrench className="h-3.5 w-3.5 text-destructive" />} title="11 open maintenance" sub="2 urgent · 1 guest-impacted" />
              <ContextChip icon={<Receipt className="h-3.5 w-3.5 text-warning" />} title="9 pending invoices" sub="$18,240 · 2 overdue >30d" />
            </div>
          </div>
          <div className="border-t border-border p-4">
            <div className="flex items-center justify-between">
              <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Recent insights</div>
              <button className="text-muted-foreground hover:text-foreground"><MoreHorizontal className="h-3.5 w-3.5" /></button>
            </div>
            <ul className="mt-2 space-y-2">
              {[
                "Raise weekend rates at Marlow by 8%",
                "Deep-clean Quay 12 before relaunch",
                "Send Halcyon owner statement",
              ].map((s) => (
                <li key={s}><button className="group flex w-full items-start gap-2 rounded-md p-2 text-left text-xs hover:bg-accent/60">
                  <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-ai" />
                  <span className="flex-1">{s}</span>
                  <ChevronRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100" />
                </button></li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}

function Message({ role, children }: { role: "user" | "ai"; children: React.ReactNode }) {
  if (role === "user") {
    return (
      <div className="flex items-start justify-end gap-2.5">
        <div className="max-w-[80%] rounded-2xl rounded-tr-md border border-border bg-surface px-4 py-2.5 text-sm">{children}</div>
        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-info text-[10px] font-semibold text-primary-foreground">LO</span>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ai/10 text-ai">
        <Bot className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0 flex-1 text-sm leading-relaxed">{children}</div>
    </div>
  );
}

function Thinking() {
  return (
    <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
      <span className="flex gap-1">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ai" />
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ai [animation-delay:0.15s]" />
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ai [animation-delay:0.3s]" />
      </span>
      Thinking…
    </div>
  );
}

function MiniCard({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-3">
      <div className="text-sm font-medium">{title}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}

function ContextChip({ icon, title, sub }: { icon: React.ReactNode; title: string; sub: string }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-border bg-surface p-2.5">
      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-muted">{icon}</span>
      <div className="min-w-0">
        <div className="truncate text-xs font-semibold">{title}</div>
        <div className="truncate text-[11px] text-muted-foreground">{sub}</div>
      </div>
    </div>
  );
}
