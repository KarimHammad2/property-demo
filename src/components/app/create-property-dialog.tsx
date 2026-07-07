import { useState } from "react";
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
import type { Property } from "@/lib/mock-data";

const IMG = (seed: string) =>
  `https://images.unsplash.com/photo-${seed}?auto=format&fit=crop&w=900&q=70`;

type CreatePropertyDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (property: Property) => void;
  nextId: string;
};

export function CreatePropertyDialog({ open, onOpenChange, onCreate, nextId }: CreatePropertyDialogProps) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [owner, setOwner] = useState("");
  const [status, setStatus] = useState<Property["status"]>("Active");

  function reset() {
    setName("");
    setAddress("");
    setCity("");
    setOwner("");
    setStatus("Active");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !address.trim() || !city.trim() || !owner.trim()) return;

    const property: Property = {
      id: nextId,
      name: name.trim(),
      address: address.trim(),
      city: city.trim(),
      owner: owner.trim(),
      units: 0,
      occupancy: 0,
      revenueMtd: 0,
      status,
      image: IMG("1564013799919-ab600027ffc6"),
    };

    onCreate(property);
    toast.success("Property added", { description: property.name });
    reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) reset(); onOpenChange(v); }}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add property</DialogTitle>
          <DialogDescription>Add a new property to your portfolio.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="prop-name">Property name</Label>
            <Input id="prop-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Riverside Apartments" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="prop-address">Street address</Label>
            <Input id="prop-address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="123 Main Street" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="prop-city">City</Label>
              <Input id="prop-city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="City, ST" required />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as Property["status"])}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {(["Active", "Onboarding", "Paused"] as const).map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="prop-owner">Owner</Label>
            <Input id="prop-owner" value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="Owner or management company" required />
          </div>
          <DialogFooter>
            <Btn type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Btn>
            <Btn type="submit" variant="primary">Add property</Btn>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
