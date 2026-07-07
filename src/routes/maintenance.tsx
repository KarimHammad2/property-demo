import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Plus, Filter, MessageSquare, Paperclip, Clock } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";
import { KanbanBoard } from "@/components/app/kanban-board";
import { CreateMaintenanceDialog } from "@/components/app/create-maintenance-dialog";
import { MAINTENANCE_TICKETS, MAINTENANCE_COLUMNS, type MaintenanceTicket, type MaintenanceStatus } from "@/lib/mock-data";

export const Route = createFileRoute("/maintenance")({
  head: () => ({ meta: [{ title: "Maintenance · PropertyOS" }] }),
  validateSearch: (search: Record<string, unknown>) => ({
    create: search.create === "1" || search.create === true,
  }),
  component: MaintenancePage,
});

const PRIO_TONE = { Urgent: "destructive", High: "warning", Medium: "info", Low: "neutral" } as const;

function nextTicketId(tickets: MaintenanceTicket[]) {
  const nums = tickets.map((t) => parseInt(t.id.replace("M-", ""), 10)).filter((n) => !Number.isNaN(n));
  const max = nums.length ? Math.max(...nums) : 426;
  return `M-${String(max + 1).padStart(4, "0")}`;
}

function MaintenancePage() {
  const { create } = Route.useSearch();
  const [tickets, setTickets] = useState(MAINTENANCE_TICKETS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState<MaintenanceStatus>("Backlog");

  function openCreate(status: MaintenanceStatus = "Backlog") {
    setDefaultStatus(status);
    setDialogOpen(true);
  }

  useEffect(() => {
    if (create) openCreate();
  }, [create]);

  const openCount = useMemo(() => tickets.filter((t) => t.status !== "Resolved").length, [tickets]);
  const nextId = useMemo(() => nextTicketId(tickets), [tickets]);

  return (
    <>
      <PageHeader
        title="Maintenance"
        description={`Tickets across the portfolio · ${openCount} open · Drag cards between columns`}
        breadcrumb={["Operations", "Maintenance"]}
        actions={
          <>
            <Btn variant="default"><Filter className="h-3.5 w-3.5" />Filters</Btn>
            <Btn variant="primary" onClick={() => openCreate()}><Plus className="h-3.5 w-3.5" />New ticket</Btn>
          </>
        }
      />
      <PageBody>
        <KanbanBoard
          columns={MAINTENANCE_COLUMNS}
          items={tickets}
          onItemsChange={setTickets}
          onAddToColumn={(colId) => openCreate(colId as MaintenanceStatus)}
          renderCard={(t) => (
            <Card className="p-3 transition hover:border-border-strong hover:shadow-sm">
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="font-mono">{t.id}</span>
                <Badge tone={PRIO_TONE[t.priority]}>{t.priority}</Badge>
              </div>
              <div className="mt-1.5 text-sm font-medium leading-snug">{t.title}</div>
              <div className="mt-1 text-xs text-muted-foreground">{t.property}</div>
              {t.tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {t.tags.map((tag) => <span key={tag} className="rounded bg-muted px-1.5 py-px text-[10px] text-muted-foreground">{tag}</span>)}
                </div>
              )}
              <div className="mt-2.5 flex items-center justify-between border-t border-border pt-2 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1"><MessageSquare className="h-3 w-3" />{t.comments}</span>
                  <span className="inline-flex items-center gap-1"><Paperclip className="h-3 w-3" />{t.attachments}</span>
                  {t.cost != null && <span className="tabular-nums">${t.cost}</span>}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3 w-3" />{t.due}
                  <span className="ml-1.5 grid h-5 w-5 place-items-center rounded-full bg-muted text-[9px] font-semibold">
                    {t.assignee === "Unassigned" ? "?" : t.assignee.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                  </span>
                </div>
              </div>
            </Card>
          )}
        />
      </PageBody>

      <CreateMaintenanceDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        defaultStatus={defaultStatus}
        nextId={nextId}
        onCreate={(ticket) => setTickets((prev) => [ticket, ...prev])}
      />
    </>
  );
}
