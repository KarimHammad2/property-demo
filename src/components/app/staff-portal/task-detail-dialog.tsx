import { useRef, useState } from "react";
import {
  Building2, CalendarDays, Check, CheckCircle2, Clock, Image as ImageIcon,
  MapPin, MessageSquare, Paperclip, Upload, Wrench, Sparkles, Eye,
} from "@/lib/icons";
import { Badge, Btn } from "@/components/app/primitives";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer, DrawerContent, DrawerTitle,
} from "@/components/ui/drawer";
import { Textarea } from "@/components/ui/textarea";
import { useIsMobile } from "@/hooks/use-mobile";
import type { StaffMember, StaffTask } from "@/lib/staff-portal-data";
import {
  TASK_STATUS_META, TASK_TYPE_META, staffTaskLocation,
} from "@/lib/staff-portal-data";
import { cn } from "@/lib/utils";

type TaskDetailDialogProps = {
  task: StaffTask | null;
  staff: StaffMember;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete: (id: string) => void;
  onStart: (id: string) => void;
  onAddComment: (id: string, author: string, text: string) => void;
  onAddImages: (id: string, files: FileList | File[]) => void;
};

export function TaskDetailDialog({
  task, staff, open, onOpenChange, onComplete, onStart, onAddComment, onAddImages,
}: TaskDetailDialogProps) {
  const isMobile = useIsMobile();
  const [comment, setComment] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  if (!task) return null;

  const typeMeta = TASK_TYPE_META[task.type];
  const statusMeta = TASK_STATUS_META[task.status];
  const isDone = task.status === "completed";

  const submitComment = () => {
    const text = comment.trim();
    if (!text) return;
    onAddComment(task.id, staff.name, text);
    setComment("");
  };

  const TypeIcon = task.type === "maintenance" ? Wrench : task.type === "cleaning" ? Sparkles : task.type === "inspection" ? Eye : Clock;

  const header = (
    <div className="flex items-start gap-3 pr-6">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${
        typeMeta.tone === "warning" ? "bg-warning/15 text-warning" :
        typeMeta.tone === "info" ? "bg-info/10 text-info" :
        typeMeta.tone === "primary" ? "bg-primary/10 text-primary" :
        "bg-muted text-muted-foreground"
      }`}>
        <TypeIcon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">{task.id}</span>
          <Badge tone={typeMeta.tone}>{typeMeta.label}</Badge>
          <Badge tone={statusMeta.tone}>{statusMeta.label}</Badge>
          {task.priority && (
            <Badge tone={task.priority === "Urgent" ? "destructive" : task.priority === "High" ? "warning" : "neutral"}>
              {task.priority}
            </Badge>
          )}
        </div>
        {isMobile ? (
          <DrawerTitle className="mt-1.5 text-left text-base font-semibold leading-snug">{task.title}</DrawerTitle>
        ) : (
          <DialogTitle className="mt-1.5 text-left text-base font-semibold leading-snug">{task.title}</DialogTitle>
        )}
      </div>
    </div>
  );

  const body = (
  <>
    <div className="space-y-5 px-4 py-4 sm:px-5">
      <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
        <InfoCell icon={<Building2 className="h-3.5 w-3.5" />} label="Building" value={task.property} />
        <InfoCell icon={<MapPin className="h-3.5 w-3.5" />} label="Unit" value={task.unit} />
        <InfoCell icon={<CalendarDays className="h-3.5 w-3.5" />} label="Scheduled" value={`${task.dueLabel} · ${task.scheduledTime}`} />
        <InfoCell icon={<Clock className="h-3.5 w-3.5" />} label="Location" value={staffTaskLocation(task)} />
      </div>

      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Description</div>
        <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">{task.description}</p>
      </div>

      {task.checklistTotal !== undefined && (
        <div>
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">Checklist progress</span>
            <span className="tabular-nums">{task.checklistDone ?? 0}/{task.checklistTotal}</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${((task.checklistDone ?? 0) / task.checklistTotal) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <ImageIcon className="h-3.5 w-3.5" />
            Photos ({task.images.length})
          </div>
          <Btn variant="ghost" size="sm" onClick={() => fileRef.current?.click()}>
            <Upload className="h-3.5 w-3.5" />Upload
          </Btn>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.length) onAddImages(task.id, e.target.files);
              e.target.value = "";
            }}
          />
        </div>
        {task.images.length > 0 ? (
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {task.images.map((img) => (
              <a key={img.id} href={img.url} target="_blank" rel="noreferrer" className="group relative aspect-square overflow-hidden rounded-md border border-border">
                <img src={img.url} alt={img.name} className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-foreground/60 px-1.5 py-1 text-[9px] text-background opacity-0 transition group-hover:opacity-100">
                  {img.name}
                </div>
              </a>
            ))}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="mt-2 flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface-muted/50 py-8 text-xs text-muted-foreground transition active:bg-accent sm:py-6"
          >
            <Paperclip className="mb-1.5 h-5 w-5" />
            Tap to upload photos
          </button>
        )}
      </div>

      <div>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          <MessageSquare className="h-3.5 w-3.5" />
          Comments ({task.comments.length})
        </div>
        {task.comments.length > 0 && (
          <ul className="mt-2 space-y-2">
            {task.comments.map((c) => (
              <li key={c.id} className="rounded-lg border border-border bg-surface-muted/40 px-3 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold">{c.author}</span>
                  <span className="text-[10px] text-muted-foreground">{c.createdAt}</span>
                </div>
                <p className="mt-1 text-sm text-foreground/90">{c.text}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-3 space-y-2">
          <Textarea
            placeholder="Add a comment or update for the team..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            className="resize-none text-base sm:text-sm"
          />
          <div className="flex justify-end">
            <Btn variant="default" size="sm" onClick={submitComment} disabled={!comment.trim()} className="h-10 sm:h-7">
              Post comment
            </Btn>
          </div>
        </div>
      </div>
    </div>

    <div className={cn(
      "flex gap-2 border-t border-border bg-card px-4 py-4 safe-bottom sm:px-5",
      isMobile ? "sticky bottom-0" : "",
    )}>
      {!isDone && task.status === "pending" && (
        <Btn variant="default" className="h-11 flex-1 sm:h-9" onClick={() => onStart(task.id)}>
          <Clock className="h-3.5 w-3.5" />Start task
        </Btn>
      )}
      {!isDone ? (
        <Btn variant="primary" className="h-11 flex-1 sm:h-9" onClick={() => { onComplete(task.id); onOpenChange(false); }}>
          <CheckCircle2 className="h-3.5 w-3.5" />Mark completed
        </Btn>
      ) : (
        <Btn variant="default" className="h-11 flex-1 sm:h-9" disabled>
          <Check className="h-3.5 w-3.5" />Completed
        </Btn>
      )}
    </div>
  </>
  );

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="max-h-[96vh] overflow-hidden p-0">
          <div className="overflow-y-auto overscroll-contain">
            <div className="border-b border-border px-4 py-4">{header}</div>
            {body}
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto p-0">
        <DialogHeader className="border-b border-border px-5 py-4">{header}</DialogHeader>
        {body}
      </DialogContent>
    </Dialog>
  );
}

function InfoCell({ icon, label, value, className }: { icon: React.ReactNode; label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <div className="flex items-center gap-1 text-muted-foreground">
        {icon}
        <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
      </div>
      <div className="mt-0.5 text-sm font-medium">{value}</div>
    </div>
  );
}
