import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
  type DragStartEvent,
  type DragOverEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Plus } from "@/lib/icons";
import { Badge } from "@/components/app/primitives";
import { cn } from "@/lib/utils";

export type KanbanColumnDef = {
  id: string;
  name: string;
  tone?: "neutral" | "primary" | "success" | "warning" | "destructive" | "info" | "ai";
};

type KanbanBoardProps<T extends { id: string; status: string }> = {
  columns: KanbanColumnDef[];
  items: T[];
  onItemsChange: (items: T[]) => void;
  renderCard: (item: T) => React.ReactNode;
  onAddToColumn?: (columnId: string) => void;
  className?: string;
};

function findContainer<T extends { id: string; status: string }>(items: T[], columns: KanbanColumnDef[], id: string) {
  if (columns.some((c) => c.id === id)) return id;
  return items.find((i) => i.id === id)?.status ?? null;
}

function SortableCard({ id, children }: { id: string; children: React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn("cursor-grab touch-none active:cursor-grabbing", isDragging && "opacity-40")}
      {...attributes}
      {...listeners}
    >
      {children}
    </div>
  );
}

function DroppableColumn({
  column,
  count,
  itemIds,
  children,
  onAdd,
}: {
  column: KanbanColumnDef;
  count: number;
  itemIds: string[];
  children: React.ReactNode;
  onAdd?: () => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex w-[300px] shrink-0 flex-col rounded-xl border border-border bg-surface-muted/60 p-2 transition-colors",
        isOver && "border-primary/40 bg-primary/5",
      )}
    >
      <div className="flex items-center justify-between px-2 py-1.5">
        <div className="flex items-center gap-2">
          {column.tone ? (
            <Badge tone={column.tone}>{column.name}</Badge>
          ) : (
            <span className="text-sm font-semibold">{column.name}</span>
          )}
          <span className="text-xs text-muted-foreground">{count}</span>
        </div>
        {onAdd && (
          <button
            type="button"
            onClick={onAdd}
            className="grid h-6 w-6 place-items-center rounded text-muted-foreground hover:bg-accent"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
        <div className="min-h-[80px] space-y-2">{children}</div>
      </SortableContext>
    </div>
  );
}

export function KanbanBoard<T extends { id: string; status: string }>({
  columns,
  items,
  onItemsChange,
  renderCard,
  onAddToColumn,
  className,
}: KanbanBoardProps<T>) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const activeItem = activeId ? items.find((i) => i.id === activeId) : null;

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeItemId = String(active.id);
    const overId = String(over.id);

    const activeContainer = findContainer(items, columns, activeItemId);
    const overContainer = findContainer(items, columns, overId);

    if (!activeContainer || !overContainer || activeContainer === overContainer) return;

    const activeIndex = items.findIndex((i) => i.id === activeItemId);
    const overIndex = items.findIndex((i) => i.id === overId);

    const next = [...items];
    next[activeIndex] = { ...next[activeIndex], status: overContainer } as T;

    if (overIndex >= 0) {
      const [moved] = next.splice(activeIndex, 1);
      next.splice(overIndex, 0, moved);
    }

    onItemsChange(next);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;

    const activeItemId = String(active.id);
    const overId = String(over.id);

    const activeContainer = findContainer(items, columns, activeItemId);
    const overContainer = findContainer(items, columns, overId);
    if (!activeContainer || !overContainer) return;

    const activeIndex = items.findIndex((i) => i.id === activeItemId);
    const overIndex = items.findIndex((i) => i.id === overId);

    if (activeContainer === overContainer && overIndex >= 0 && activeIndex !== overIndex) {
      onItemsChange(arrayMove(items, activeIndex, overIndex));
      return;
    }

    if (activeContainer !== overContainer) {
      const next = [...items];
      next[activeIndex] = { ...next[activeIndex], status: overContainer } as T;
      if (overIndex >= 0) {
        const [moved] = next.splice(activeIndex, 1);
        next.splice(overIndex, 0, moved);
      }
      onItemsChange(next);
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className={cn("scrollbar-thin -mx-2 flex gap-3 overflow-x-auto px-2 pb-2", className)}>
        {columns.map((col) => {
          const colItems = items.filter((i) => i.status === col.id);
          const itemIds = colItems.map((i) => i.id);

          return (
            <DroppableColumn
              key={col.id}
              column={col}
              count={colItems.length}
              itemIds={itemIds}
              onAdd={onAddToColumn ? () => onAddToColumn(col.id) : undefined}
            >
              {colItems.map((item) => (
                <SortableCard key={item.id} id={item.id}>
                  {renderCard(item)}
                </SortableCard>
              ))}
              {colItems.length === 0 && (
                <div className="flex h-20 items-center justify-center rounded-lg border border-dashed border-border/60 text-xs text-muted-foreground">
                  Drop here
                </div>
              )}
            </DroppableColumn>
          );
        })}
      </div>

      <DragOverlay dropAnimation={{ duration: 200, easing: "cubic-bezier(0.18, 0.67, 0.6, 1.22)" }}>
        {activeItem ? (
          <div className="rotate-1 scale-[1.02] cursor-grabbing shadow-xl">{renderCard(activeItem)}</div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
