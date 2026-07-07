import { useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Btn } from "@/components/app/primitives";
import type { MaintenancePriority, MaintenanceStatus, MaintenanceTicket } from "@/lib/mock-data";
import { PROPERTIES } from "@/lib/mock-data";

type CreateMaintenanceDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultStatus?: MaintenanceStatus;
  onCreate: (ticket: MaintenanceTicket) => void;
  nextId: string;
};

export function CreateMaintenanceDialog({
  open,
  onOpenChange,
  defaultStatus = "Backlog",
  onCreate,
  nextId,
}: CreateMaintenanceDialogProps) {
  const [title, setTitle] = useState("");
  const [property, setProperty] = useState("");
  const [priority, setPriority] = useState<MaintenancePriority>("Medium");
  const [status, setStatus] = useState<MaintenanceStatus>(defaultStatus);
  const [assignee, setAssignee] = useState("Unassigned");
  const [due, setDue] = useState("");
  const [tags, setTags] = useState("");

  function reset() {
    setTitle("");
    setProperty("");
    setPriority("Medium");
    setStatus(defaultStatus);
    setAssignee("Unassigned");
    setDue("");
    setTags("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !property.trim()) return;

    const ticket: MaintenanceTicket = {
      id: nextId,
      title: title.trim(),
      property: property.trim(),
      priority,
      status,
      assignee: assignee.trim() || "Unassigned",
      due: due ? format(new Date(due + "T12:00:00"), "MMM dd") : format(new Date(), "MMM dd"),
      comments: 0,
      attachments: 0,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
    };

    onCreate(ticket);
    toast.success("Maintenance ticket created", { description: `${ticket.id} · ${ticket.title}` });
    reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) reset(); onOpenChange(v); }}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>New maintenance ticket</DialogTitle>
          <DialogDescription>Create a ticket and add it to the board.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="mt-title">Title</Label>
            <Input id="mt-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Describe the issue…" required />
          </div>
          <div className="space-y-2">
            <Label>Property</Label>
            <Select value={property} onValueChange={setProperty}>
              <SelectTrigger><SelectValue placeholder="Select property" /></SelectTrigger>
              <SelectContent>
                {PROPERTIES.map((p) => (
                  <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Priority</Label>
              <Select value={priority} onValueChange={(v) => setPriority(v as MaintenancePriority)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {(["Urgent", "High", "Medium", "Low"] as const).map((p) => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Column</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as MaintenanceStatus)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {(["Backlog", "Scheduled", "In progress", "In review", "Resolved"] as const).map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="mt-assignee">Assignee</Label>
              <Input id="mt-assignee" value={assignee} onChange={(e) => setAssignee(e.target.value)} placeholder="Unassigned" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mt-due">Due date</Label>
              <Input id="mt-due" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="mt-tags">Tags</Label>
            <Textarea id="mt-tags" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Plumbing, HVAC (comma-separated)" rows={2} />
          </div>
          <DialogFooter>
            <Btn type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Btn>
            <Btn type="submit" variant="primary">Create ticket</Btn>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
