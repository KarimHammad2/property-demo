import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Building2, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight,
  Filter, List, MapPin, Sparkles, Wrench, Eye, Clock, PanelLeft, User,
} from "@/lib/icons";
import { PageHeader, PageBody, Card, Badge } from "@/components/app/primitives";
import { TaskDetailDialog } from "@/components/app/staff-portal/task-detail-dialog";
import { useMobileNav } from "@/components/app/mobile-nav";
import { useStaffTasks } from "@/hooks/use-staff-tasks";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  STAFF_MEMBERS, TASK_STATUS_META, TASK_TYPE_META,
  type StaffTask, type StaffTaskType, staffTaskLocation, staffTaskUnitLabel,
} from "@/lib/staff-portal-data";
import { cn } from "@/lib/utils";
import {
  Drawer, DrawerContent, DrawerHeader, DrawerTitle,
} from "@/components/ui/drawer";

export const Route = createFileRoute("/staff-portal")({
  head: () => ({ meta: [{ title: "Staff Portal · PropertyOS" }] }),
  component: StaffPortalPage,
});

const WEEK_START = new Date("2026-07-06");
const WEEK_DAYS = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(WEEK_START);
  d.setDate(d.getDate() + i);
  return d;
});

const TYPE_FILTERS: { id: "all" | StaffTaskType; label: string }[] = [
  { id: "all", label: "All tasks" },
  { id: "maintenance", label: "Maintenance" },
  { id: "cleaning", label: "Cleaning" },
  { id: "inspection", label: "Inspection" },
  { id: "general", label: "General" },
];

function StaffPortalPage() {
  const isMobile = useIsMobile();
  const { openMobileNav } = useMobileNav();
  const { tasks, markCompleted, markInProgress, addComment, addImages } = useStaffTasks();
  const [staffId, setStaffId] = useState("m-hale");
  const [view, setView] = useState<"list" | "calendar">("list");
  const [typeFilter, setTypeFilter] = useState<"all" | StaffTaskType>("all");
  const [buildingFilter, setBuildingFilter] = useState("all");
  const [showCompleted, setShowCompleted] = useState(false);
  const [selectedTask, setSelectedTask] = useState<StaffTask | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState("2026-07-07");

  const staff = STAFF_MEMBERS.find((s) => s.id === staffId) ?? STAFF_MEMBERS[0];

  const myTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (t.assigneeId !== staffId) return false;
      if (typeFilter !== "all" && t.type !== typeFilter) return false;
      if (buildingFilter !== "all" && t.property !== buildingFilter) return false;
      if (!showCompleted && t.status === "completed") return false;
      return true;
    });
  }, [tasks, staffId, typeFilter, buildingFilter, showCompleted]);

  const buildings = useMemo(() => {
    const set = new Set(tasks.filter((t) => t.assigneeId === staffId).map((t) => t.property));
    return Array.from(set).sort();
  }, [tasks, staffId]);

  const stats = useMemo(() => {
    const mine = tasks.filter((t) => t.assigneeId === staffId);
    return {
      total: mine.filter((t) => t.status !== "completed").length,
      today: mine.filter((t) => t.scheduledDate === "2026-07-07" && t.status !== "completed").length,
      done: mine.filter((t) => t.status === "completed").length,
      urgent: mine.filter((t) => t.priority === "Urgent" && t.status !== "completed").length,
    };
  }, [tasks, staffId]);

  const groupedByDate = useMemo(() => {
    const groups = new Map<string, StaffTask[]>();
    for (const t of myTasks) {
      const list = groups.get(t.scheduledDate) ?? [];
      list.push(t);
      groups.set(t.scheduledDate, list);
    }
    for (const [, list] of groups) {
      list.sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime));
    }
    return groups;
  }, [myTasks]);

  const dateKeys = Array.from(groupedByDate.keys()).sort();

  const activeFilterCount = (typeFilter !== "all" ? 1 : 0) + (buildingFilter !== "all" ? 1 : 0) + (showCompleted ? 1 : 0);

  if (isMobile) {
    return (
      <div className="flex min-h-0 flex-1 flex-col bg-background">
        {/* Mobile app header */}
        <header className="sticky top-0 z-20 border-b border-border bg-surface/95 backdrop-blur-md safe-top">
          <div className="flex items-center gap-3 px-4 py-3">
            <button
              onClick={openMobileNav}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-muted text-foreground"
              aria-label="Open menu"
            >
              <PanelLeft weight="bold" className="h-5 w-5" />
            </button>
            <div className="min-w-0 flex-1">
              <div className="truncate text-base font-semibold">{staff.name}</div>
              <div className="truncate text-xs text-muted-foreground">{staff.role} · {staff.dept}</div>
            </div>
            <select
              value={staffId}
              onChange={(e) => { setStaffId(e.target.value); setBuildingFilter("all"); }}
              className="h-10 max-w-[120px] truncate rounded-full border border-border bg-surface px-3 text-xs font-medium"
              aria-label="Switch staff member"
            >
              {STAFF_MEMBERS.map((s) => (
                <option key={s.id} value={s.id}>{s.name.split(" ")[0]}</option>
              ))}
            </select>
          </div>

          {/* Stats strip */}
          <div className="mobile-scroll-x flex gap-2 px-4 pb-3">
            <MobileStatPill label="Open" value={stats.total} tone="primary" />
            <MobileStatPill label="Today" value={stats.today} tone="warning" />
            <MobileStatPill label="Done" value={stats.done} tone="success" />
            <MobileStatPill label="Urgent" value={stats.urgent} tone="destructive" />
          </div>
        </header>

        {/* Filter chips */}
        <div className="border-b border-border bg-surface">
          <div className="mobile-scroll-x flex items-center gap-2 px-4 py-2.5">
            {TYPE_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setTypeFilter(f.id)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-2 text-xs font-medium transition touch-target",
                  typeFilter === f.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
            <button
              onClick={() => setFiltersOpen(true)}
              className={cn(
                "relative shrink-0 rounded-full border px-3.5 py-2 text-xs font-medium transition touch-target",
                activeFilterCount > 0
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card text-muted-foreground",
              )}
            >
              <span className="inline-flex items-center gap-1.5">
                <Filter className="h-3.5 w-3.5" />
                More
              </span>
              {activeFilterCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 pb-24">
          {view === "list" ? (
            <ListView
              tasks={myTasks}
              dateKeys={dateKeys}
              groupedByDate={groupedByDate}
              onSelect={setSelectedTask}
              onQuickComplete={markCompleted}
              mobile
            />
          ) : (
            <MobileCalendarView
              tasks={myTasks}
              selectedDay={selectedDay}
              onSelectDay={setSelectedDay}
              onSelect={setSelectedTask}
              onQuickComplete={markCompleted}
            />
          )}
        </div>

        {/* Bottom tab bar */}
        <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-surface/95 backdrop-blur-md safe-bottom safe-x">
          <div className="mx-auto flex max-w-lg items-stretch">
            <MobileTab
              active={view === "list"}
              onClick={() => setView("list")}
              icon={<List className="h-5 w-5" />}
              label="Tasks"
              badge={stats.total > 0 ? stats.total : undefined}
            />
            <MobileTab
              active={view === "calendar"}
              onClick={() => setView("calendar")}
              icon={<CalendarDays className="h-5 w-5" />}
              label="Schedule"
            />
            <MobileTab
              active={false}
              onClick={openMobileNav}
              icon={<User className="h-5 w-5" />}
              label="Menu"
            />
          </div>
        </nav>

        {/* Filters drawer */}
        <Drawer open={filtersOpen} onOpenChange={setFiltersOpen}>
          <DrawerContent className="safe-bottom">
            <DrawerHeader>
              <DrawerTitle>Filters</DrawerTitle>
            </DrawerHeader>
            <div className="space-y-4 px-4 pb-6">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Building</label>
                <select
                  value={buildingFilter}
                  onChange={(e) => setBuildingFilter(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm"
                >
                  <option value="all">All buildings</option>
                  {buildings.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <label className="flex h-11 cursor-pointer items-center gap-3 rounded-lg border border-border px-3">
                <input
                  type="checkbox"
                  checked={showCompleted}
                  onChange={(e) => setShowCompleted(e.target.checked)}
                  className="h-4 w-4 rounded border-border"
                />
                <span className="text-sm">Show completed tasks</span>
              </label>
              <button
                onClick={() => { setTypeFilter("all"); setBuildingFilter("all"); setShowCompleted(false); setFiltersOpen(false); }}
                className="h-11 w-full rounded-lg border border-border text-sm font-medium text-muted-foreground"
              >
                Clear all filters
              </button>
            </div>
          </DrawerContent>
        </Drawer>

        <TaskDetailDialog
          task={selectedTask}
          staff={staff}
          open={selectedTask !== null}
          onOpenChange={(open) => { if (!open) setSelectedTask(null); }}
          onComplete={markCompleted}
          onStart={markInProgress}
          onAddComment={addComment}
          onAddImages={addImages}
        />
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="Staff Portal"
        description={`${staff.name} · ${staff.role}`}
        breadcrumb={["People", "Staff Portal"]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={staffId}
              onChange={(e) => { setStaffId(e.target.value); setBuildingFilter("all"); }}
              className="h-9 rounded-md border border-border bg-surface px-3 text-[13px] font-medium"
            >
              {STAFF_MEMBERS.map((s) => (
                <option key={s.id} value={s.id}>{s.name} · {s.dept}</option>
              ))}
            </select>
            <div className="flex items-center rounded-md border border-border bg-surface p-0.5">
              <ViewBtn active={view === "list"} onClick={() => setView("list")} icon={<List className="h-3.5 w-3.5" />} label="List" />
              <ViewBtn active={view === "calendar"} onClick={() => setView("calendar")} icon={<CalendarDays className="h-3.5 w-3.5" />} label="Calendar" />
            </div>
          </div>
        }
      />

      <PageBody className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard label="Open tasks" value={stats.total} tone="primary" />
          <StatCard label="Due today" value={stats.today} tone="warning" />
          <StatCard label="Completed" value={stats.done} tone="success" />
          <StatCard label="Urgent" value={stats.urgent} tone="destructive" />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="mobile-scroll-x flex gap-1.5 sm:flex-wrap">
            {TYPE_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setTypeFilter(f.id)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition",
                  typeFilter === f.id
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:bg-accent",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Filter className="h-3.5 w-3.5" />
              <select
                value={buildingFilter}
                onChange={(e) => setBuildingFilter(e.target.value)}
                className="h-8 rounded-md border border-border bg-surface px-2 text-xs"
              >
                <option value="all">All buildings</option>
                {buildings.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <label className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={showCompleted}
                onChange={(e) => setShowCompleted(e.target.checked)}
                className="rounded border-border"
              />
              Show completed
            </label>
          </div>
        </div>

        {view === "list" ? (
          <ListView
            tasks={myTasks}
            dateKeys={dateKeys}
            groupedByDate={groupedByDate}
            onSelect={setSelectedTask}
            onQuickComplete={markCompleted}
          />
        ) : (
          <CalendarView tasks={myTasks} onSelect={setSelectedTask} />
        )}
      </PageBody>

      <TaskDetailDialog
        task={selectedTask}
        staff={staff}
        open={selectedTask !== null}
        onOpenChange={(open) => { if (!open) setSelectedTask(null); }}
        onComplete={markCompleted}
        onStart={markInProgress}
        onAddComment={addComment}
        onAddImages={addImages}
      />
    </>
  );
}

function MobileStatPill({ label, value, tone }: { label: string; value: number; tone: "primary" | "warning" | "success" | "destructive" }) {
  const colors = {
    primary: "border-primary/25 bg-primary/8",
    warning: "border-warning/25 bg-warning/10",
    success: "border-success/25 bg-success/8",
    destructive: "border-destructive/25 bg-destructive/8",
  };
  const valueColors = {
    primary: "text-primary",
    warning: "text-warning",
    success: "text-success",
    destructive: "text-destructive",
  };
  return (
    <div className={cn("shrink-0 rounded-xl border px-4 py-2.5", colors[tone])}>
      <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={cn("text-xl font-semibold tabular-nums", valueColors[tone])}>{value}</div>
    </div>
  );
}

function MobileTab({
  active, onClick, icon, label, badge,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 transition",
        active ? "text-primary" : "text-muted-foreground",
      )}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
      {badge !== undefined && (
        <span className="absolute right-[calc(50%-24px)] top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground">
          {badge}
        </span>
      )}
    </button>
  );
}

function MobileCalendarView({
  tasks, selectedDay, onSelectDay, onSelect, onQuickComplete,
}: {
  tasks: StaffTask[];
  selectedDay: string;
  onSelectDay: (day: string) => void;
  onSelect: (t: StaffTask) => void;
  onQuickComplete: (id: string) => void;
}) {
  const tasksByDate = useMemo(() => {
    const map = new Map<string, StaffTask[]>();
    for (const t of tasks) {
      const list = map.get(t.scheduledDate) ?? [];
      list.push(t);
      map.set(t.scheduledDate, list);
    }
    for (const [, list] of map) {
      list.sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime));
    }
    return map;
  }, [tasks]);

  const dayTasks = tasksByDate.get(selectedDay) ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button className="grid h-9 w-9 place-items-center rounded-full bg-muted"><ChevronLeft className="h-4 w-4" /></button>
        <span className="text-sm font-semibold">Jul 6 – 12, 2026</span>
        <button className="grid h-9 w-9 place-items-center rounded-full bg-muted"><ChevronRight className="h-4 w-4" /></button>
      </div>

      <div className="mobile-scroll-x flex gap-2">
        {WEEK_DAYS.map((d) => {
          const iso = d.toISOString().slice(0, 10);
          const isToday = iso === "2026-07-07";
          const isSelected = iso === selectedDay;
          const count = (tasksByDate.get(iso) ?? []).length;
          return (
            <button
              key={iso}
              onClick={() => onSelectDay(iso)}
              className={cn(
                "flex shrink-0 flex-col items-center rounded-2xl border px-3 py-2.5 transition min-w-[56px]",
                isSelected
                  ? "border-primary bg-primary text-primary-foreground"
                  : isToday
                    ? "border-primary/40 bg-primary/5"
                    : "border-border bg-card",
              )}
            >
              <span className={cn("text-[10px] font-medium", isSelected ? "text-primary-foreground/80" : "text-muted-foreground")}>
                {d.toLocaleDateString("en-US", { weekday: "short" })}
              </span>
              <span className="text-lg font-semibold tabular-nums">{d.getDate()}</span>
              {count > 0 && (
                <span className={cn(
                  "mt-0.5 text-[9px] font-semibold",
                  isSelected ? "text-primary-foreground/90" : "text-primary",
                )}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div>
        <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {formatDateLabel(selectedDay)}
        </div>
        {dayTasks.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
            No tasks scheduled
          </div>
        ) : (
          <div className="space-y-2">
            {dayTasks.map((task) => (
              <TaskCard key={task.id} task={task} onSelect={onSelect} onQuickComplete={onQuickComplete} mobile />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ListView({
  tasks, dateKeys, groupedByDate, onSelect, onQuickComplete, mobile = false,
}: {
  tasks: StaffTask[];
  dateKeys: string[];
  groupedByDate: Map<string, StaffTask[]>;
  onSelect: (t: StaffTask) => void;
  onQuickComplete: (id: string) => void;
  mobile?: boolean;
}) {
  if (tasks.length === 0) {
    return (
      <Card>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <CheckCircle2 className="mb-3 h-10 w-10 text-success/60" />
          <div className="text-sm font-semibold">All caught up</div>
          <div className="mt-1 text-xs text-muted-foreground">No open tasks match your filters.</div>
        </div>
      </Card>
    );
  }

  return (
    <div className={cn("space-y-5", mobile && "space-y-4")}>
      {dateKeys.map((dateKey) => {
        const dayTasks = groupedByDate.get(dateKey) ?? [];
        const label = formatDateLabel(dateKey);
        return (
          <div key={dateKey}>
            <div className="mb-2 flex items-center gap-2 px-1">
              <CalendarDays className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
              <span className="text-xs text-muted-foreground">· {dayTasks.length}</span>
            </div>
            <div className="space-y-2">
              {dayTasks.map((task) => (
                <TaskCard key={task.id} task={task} onSelect={onSelect} onQuickComplete={onQuickComplete} mobile={mobile} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function CalendarView({
  tasks, onSelect,
}: {
  tasks: StaffTask[];
  onSelect: (t: StaffTask) => void;
}) {
  const tasksByDate = useMemo(() => {
    const map = new Map<string, StaffTask[]>();
    for (const t of tasks) {
      const list = map.get(t.scheduledDate) ?? [];
      list.push(t);
      map.set(t.scheduledDate, list);
    }
    return map;
  }, [tasks]);

  const units = useMemo(() => {
    const set = new Set(tasks.map(staffTaskUnitLabel));
    return Array.from(set).sort();
  }, [tasks]);

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <button className="grid h-7 w-7 place-items-center rounded hover:bg-accent"><ChevronLeft className="h-3.5 w-3.5" /></button>
          <span className="text-sm font-semibold">Jul 6 – 12, 2026</span>
          <button className="grid h-7 w-7 place-items-center rounded hover:bg-accent"><ChevronRight className="h-3.5 w-3.5" /></button>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
          <LegendItem tone="warning" label="Maintenance" />
          <LegendItem tone="info" label="Cleaning" />
          <LegendItem tone="primary" label="Inspection" />
        </div>
      </div>

      <div className="mobile-scroll-x overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid border-b border-border" style={{ gridTemplateColumns: "120px repeat(7, 1fr)" }}>
            <div className="border-r border-border bg-surface-muted px-3 py-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              Unit
            </div>
            {WEEK_DAYS.map((d) => {
              const iso = d.toISOString().slice(0, 10);
              const isToday = iso === "2026-07-07";
              return (
                <div key={iso} className={cn("border-r border-border px-2 py-2 text-center last:border-r-0", isToday && "bg-primary/5")}>
                  <div className="text-[10px] text-muted-foreground">{d.toLocaleDateString("en-US", { weekday: "short" })}</div>
                  <div className={cn("text-xs font-semibold", isToday && "text-primary")}>{d.getDate()}</div>
                </div>
              );
            })}
          </div>

          {units.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">No tasks this week</div>
          ) : (
            units.map((unit) => (
              <div key={unit} className="grid border-b border-border last:border-b-0" style={{ gridTemplateColumns: "120px repeat(7, 1fr)" }}>
                <div className="flex items-center border-r border-border px-3 py-2 text-xs font-medium">{unit}</div>
                {WEEK_DAYS.map((d) => {
                  const iso = d.toISOString().slice(0, 10);
                  const dayTasks = (tasksByDate.get(iso) ?? []).filter((t) => staffTaskUnitLabel(t) === unit);
                  const isToday = iso === "2026-07-07";
                  return (
                    <div key={iso} className={cn("min-h-[52px] border-r border-border p-1 last:border-r-0", isToday && "bg-primary/3")}>
                      <div className="flex flex-col gap-0.5">
                        {dayTasks.map((task) => (
                          <button
                            key={task.id}
                            onClick={() => onSelect(task)}
                            className={cn(
                              "w-full truncate rounded border px-1.5 py-1 text-left text-[10px] font-medium transition hover:brightness-95",
                              task.type === "maintenance" ? "border-warning/30 bg-warning/15 text-[oklch(0.42_0.12_75)]" :
                              task.type === "cleaning" ? "border-info/30 bg-info/15 text-info" :
                              task.type === "inspection" ? "border-primary/30 bg-primary/15 text-primary" :
                              "border-border bg-muted text-muted-foreground",
                              task.status === "completed" && "opacity-50 line-through",
                            )}
                            title={task.title}
                          >
                            {task.scheduledTime} {task.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </Card>
  );
}

function TaskCard({
  task, onSelect, onQuickComplete, mobile = false,
}: {
  task: StaffTask;
  onSelect: (t: StaffTask) => void;
  onQuickComplete: (id: string) => void;
  mobile?: boolean;
}) {
  const typeMeta = TASK_TYPE_META[task.type];
  const statusMeta = TASK_STATUS_META[task.status];
  const TypeIcon = task.type === "maintenance" ? Wrench : task.type === "cleaning" ? Sparkles : task.type === "inspection" ? Eye : Clock;
  const isDone = task.status === "completed";

  return (
    <div
      role="button"
      tabIndex={0}
      className={cn(
        "cursor-pointer rounded-xl border border-border bg-card shadow-sm transition active:scale-[0.99]",
        mobile ? "p-0" : "hover:border-primary/30 hover:shadow-md",
        !mobile && "rounded-md",
        isDone && "opacity-70",
      )}
      onClick={() => onSelect(task)}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onSelect(task); }}
    >
      <div className={cn("flex items-start gap-3", mobile ? "p-4" : "p-4")}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (!isDone) onQuickComplete(task.id);
          }}
          className={cn(
            "grid shrink-0 place-items-center rounded-full border-2 transition",
            mobile ? "h-7 w-7" : "mt-0.5 h-5 w-5",
            isDone
              ? "border-success bg-success text-white"
              : "border-border hover:border-primary hover:bg-primary/10",
          )}
          aria-label={isDone ? "Completed" : "Mark completed"}
        >
          {isDone && <CheckCircle2 className={cn(mobile ? "h-4 w-4" : "h-3 w-3")} weight="bold" />}
        </button>

        <span className={cn(
          "grid shrink-0 place-items-center rounded-lg",
          mobile ? "h-10 w-10" : "h-9 w-9 rounded-md",
          typeMeta.tone === "warning" ? "bg-warning/15 text-warning" :
          typeMeta.tone === "info" ? "bg-info/10 text-info" :
          typeMeta.tone === "primary" ? "bg-primary/10 text-primary" :
          "bg-muted text-muted-foreground",
        )}>
          <TypeIcon className={cn(mobile ? "h-5 w-5" : "h-4 w-4")} />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {!mobile && <span className="font-mono text-[10px] text-muted-foreground">{task.id}</span>}
            <Badge tone={typeMeta.tone}>{typeMeta.label}</Badge>
            {!mobile && <Badge tone={statusMeta.tone}>{statusMeta.label}</Badge>}
            {task.priority && (
              <Badge tone={task.priority === "Urgent" ? "destructive" : task.priority === "High" ? "warning" : "neutral"}>
                {task.priority}
              </Badge>
            )}
          </div>
          <div className={cn("mt-1 font-semibold leading-snug", mobile ? "text-[15px]" : "text-sm", isDone && "line-through")}>{task.title}</div>
          <div className="mt-1.5 flex flex-col gap-1 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1">
            <span className="inline-flex items-center gap-1"><Building2 className="h-3 w-3 shrink-0" />{staffTaskLocation(task)}</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3 shrink-0" />{task.scheduledTime}</span>
          </div>
          {task.checklistTotal !== undefined && (
            <div className="mt-2.5 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div className="h-full bg-primary" style={{ width: `${((task.checklistDone ?? 0) / task.checklistTotal) * 100}%` }} />
              </div>
              <span className="text-[10px] text-muted-foreground">{task.checklistDone ?? 0}/{task.checklistTotal}</span>
            </div>
          )}
        </div>

        {!mobile && <MapPin className="h-4 w-4 shrink-0 text-muted-foreground/50" />}
      </div>
    </div>
  );
}

function StatCard({ label, value, tone }: { label: string; value: number; tone: "primary" | "warning" | "success" | "destructive" }) {
  const colors = {
    primary: "text-primary",
    warning: "text-warning",
    success: "text-success",
    destructive: "text-destructive",
  };
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={cn("mt-1.5 text-2xl font-semibold tabular-nums", colors[tone])}>{value}</div>
    </div>
  );
}

function ViewBtn({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex h-7 items-center gap-1.5 rounded px-2.5 text-xs transition",
        active ? "bg-accent font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {icon}{label}
    </button>
  );
}

function LegendItem({ tone, label }: { tone: "warning" | "info" | "primary"; label: string }) {
  const bg = {
    warning: "bg-warning/20 border-warning/30",
    info: "bg-info/15 border-info/30",
    primary: "bg-primary/15 border-primary/30",
  };
  return (
    <span className="inline-flex items-center gap-1">
      <span className={cn("h-2 w-2 rounded border", bg[tone])} />
      {label}
    </span>
  );
}

function formatDateLabel(iso: string) {
  const d = new Date(iso + "T12:00:00");
  const today = "2026-07-07";
  const tomorrow = "2026-07-08";
  const yesterday = "2026-07-06";
  if (iso === today) return "Today · " + d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  if (iso === tomorrow) return "Tomorrow · " + d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  if (iso === yesterday) return "Yesterday · " + d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  return d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
}
