import { useMemo, useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Btn } from "@/components/app/primitives";
import type { Property, Unit, UnitStatus } from "@/lib/mock-data";

type CreateUnitDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (unit: Unit) => void;
  nextId: string;
  properties: Property[];
};

export function CreateUnitDialog({ open, onOpenChange, onCreate, nextId, properties }: CreateUnitDialogProps) {
  const [name, setName] = useState("");
  const [property, setProperty] = useState("");
  const [beds, setBeds] = useState("1");
  const [baths, setBaths] = useState("1");
  const [status, setStatus] = useState<UnitStatus>("Available");

  const selectedProperty = useMemo(
    () => properties.find((p) => p.name === property),
    [properties, property],
  );

  function reset() {
    setName("");
    setProperty("");
    setBeds("1");
    setBaths("1");
    setStatus("Available");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !property.trim() || !selectedProperty) return;

    const unit: Unit = {
      id: nextId,
      name: name.trim(),
      property,
      beds: Number(beds) || 0,
      baths: Number(baths) || 1,
      status,
      nextTurnover: status === "Available" ? "—" : status === "Maintenance" ? "Pending" : "TBD",
      revenue: 0,
      image: selectedProperty.image,
    };

    onCreate(unit);
    toast.success("Unit added", { description: `${unit.name} · ${unit.property}` });
    reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) reset(); onOpenChange(v); }}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add unit</DialogTitle>
          <DialogDescription>Add a new unit to an existing property.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Property</Label>
            <Select value={property} onValueChange={setProperty}>
              <SelectTrigger><SelectValue placeholder="Select property" /></SelectTrigger>
              <SelectContent>
                {properties.filter((p) => p.status !== "Paused").map((p) => (
                  <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="unit-name">Unit name / number</Label>
            <Input id="unit-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. 4B or Studio 7" required />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-2">
              <Label htmlFor="unit-beds">Beds</Label>
              <Input id="unit-beds" type="number" min={0} value={beds} onChange={(e) => setBeds(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit-baths">Baths</Label>
              <Input id="unit-baths" type="number" min={1} value={baths} onChange={(e) => setBaths(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as UnitStatus)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {(["Available", "Occupied", "Reserved", "Cleaning", "Maintenance"] as const).map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Btn type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Btn>
            <Btn type="submit" variant="primary">Add unit</Btn>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
