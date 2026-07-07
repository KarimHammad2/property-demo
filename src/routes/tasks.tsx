import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Plus, MessageSquare, Paperclip, Sparkles } from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge, Btn } from "@/components/app/primitives";
import { KanbanBoard } from "@/components/app/kanban-board";
import { CreateTaskDialog } from "@/components/app/create-task-dialog";
import { TASKS, TASK_COLUMNS, type Task, type TaskStatus } from "@/lib/mock-data";

export const Route = createFileRoute("/tasks")({
  head: () => ({ meta: [{ title: "Tasks · PropertyOS" }] }),
  validateSearch: (search: Record<string, unknown>) => ({
    create: search.create === "1" || search.create === true,
  }),
  component: TasksPage,
});

function nextTaskId(tasks: Task[]) {
  const nums = tasks.map((t) => parseInt(t.id.replace("T-", ""), 10)).filter((n) => !Number.isNaN(n));
  const max = nums.length ? Math.max(...nums) : 318;
  return `T-${max + 1}`;
}

function TasksPage() {
  const { create } = Route.useSearch();
  const [tasks, setTasks] = useState(TASKS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("To do");

  function openCreate(status: TaskStatus = "To do") {
    setDefaultStatus(status);
    setDialogOpen(true);
  }

  useEffect(() => {
    if (create) openCreate();
  }, [create]);

  const activeCount = useMemo(() => tasks.filter((t) => t.status !== "Done").length, [tasks]);
  const nextId = useMemo(() => nextTaskId(tasks), [tasks]);

  return (
    <>
      <PageHeader
        title="Tasks"
        description={`Operational work across the team · ${activeCount} active · Drag to reorder or move`}
        breadcrumb={["Operations", "Tasks"]}
        actions={<Btn variant="primary" onClick={() => openCreate()}><Plus className="h-3.5 w-3.5" />New task</Btn>}
      />
      <PageBody>
        <KanbanBoard
          columns={TASK_COLUMNS}
          items={tasks}
          onItemsChange={setTasks}
          onAddToColumn={(colId) => openCreate(colId as TaskStatus)}
          renderCard={(t) => (
            <Card className="p-3 transition hover:border-border-strong hover:shadow-sm">
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="font-mono">{t.id}</span>
                {t.ai && <Badge tone="ai"><Sparkles className="h-2.5 w-2.5" />AI</Badge>}
              </div>
              <div className="mt-1.5 text-sm font-medium leading-snug">{t.title}</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Badge tone="neutral">{t.tag}</Badge>
                <span className="text-[11px] text-muted-foreground">Due {t.due}</span>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-border pt-2 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1"><MessageSquare className="h-3 w-3" />{t.comments}</span>
                  <span className="inline-flex items-center gap-1"><Paperclip className="h-3 w-3" />0</span>
                </div>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-muted text-[9px] font-semibold">
                  {t.assignee === "Unassigned" ? "?" : t.assignee.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                </span>
              </div>
            </Card>
          )}
        />
      </PageBody>

      <CreateTaskDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        defaultStatus={defaultStatus}
        nextId={nextId}
        onCreate={(task) => setTasks((prev) => [task, ...prev])}
      />
    </>
  );
}
