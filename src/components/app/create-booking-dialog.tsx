import { useState } from "react";
import { format, differenceInDays } from "date-fns";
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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Btn } from "@/components/app/primitives";
import { CalendarDays } from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { Booking } from "@/lib/mock-data";
import { PROPERTIES, UNITS } from "@/lib/mock-data";

type CreateBookingDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (booking: Booking) => void;
  nextId: string;
};

export function CreateBookingDialog({ open, onOpenChange, onCreate, nextId }: CreateBookingDialogProps) {
  const [guest, setGuest] = useState("");
  const [property, setProperty] = useState("");
  const [unit, setUnit] = useState("");
  const [channel, setChannel] = useState<Booking["channel"]>("Direct");
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [total, setTotal] = useState("");

  const propertyUnits = UNITS.filter((u) => u.property === property);

  function unitBookingCode(unitName: string) {
    if (unitName.includes("·")) return unitName.split("·").pop()!.trim();
    const parts = unitName.split(/\s+/);
    return parts.length > 1 ? parts.slice(1).join(" ") : unitName;
  }

  function reset() {
    setGuest("");
    setProperty("");
    setUnit("");
    setChannel("Direct");
    setCheckIn(undefined);
    setCheckOut(undefined);
    setTotal("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!guest.trim() || !property.trim() || !unit.trim() || !checkIn || !checkOut) return;

    const nights = Math.max(1, differenceInDays(checkOut, checkIn));
    const amount = total ? Number(total) : nights * 280;

    const booking: Booking = {
      id: nextId,
      guest: guest.trim(),
      property,
      unit: unit.trim(),
      checkIn: format(checkIn, "MMM dd"),
      checkOut: format(checkOut, "MMM dd"),
      checkInIso: format(checkIn, "yyyy-MM-dd"),
      checkOutIso: format(checkOut, "yyyy-MM-dd"),
      nights,
      total: amount,
      channel,
      status: "Pending",
    };

    onCreate(booking);
    toast.success("Booking created", { description: `${booking.id} · ${booking.guest}` });
    reset();
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) reset(); onOpenChange(v); }}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>New booking</DialogTitle>
          <DialogDescription>Create a reservation and add it to the calendar.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bk-guest">Guest name</Label>
            <Input id="bk-guest" value={guest} onChange={(e) => setGuest(e.target.value)} placeholder="Full name" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Property</Label>
              <Select value={property} onValueChange={(v) => { setProperty(v); setUnit(""); }}>
                <SelectTrigger><SelectValue placeholder="Select property" /></SelectTrigger>
                <SelectContent>
                  {PROPERTIES.filter((p) => p.status !== "Paused").map((p) => (
                    <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bk-unit">Unit</Label>
              {propertyUnits.length > 0 ? (
                <Select value={unit} onValueChange={setUnit}>
                  <SelectTrigger><SelectValue placeholder="Select unit" /></SelectTrigger>
                  <SelectContent>
                    {propertyUnits.map((u) => {
                      const code = unitBookingCode(u.name);
                      return (
                        <SelectItem key={u.id} value={code}>{u.name}</SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              ) : (
                <Input id="bk-unit" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="e.g. 4B" required />
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Check-in</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      "flex h-9 w-full items-center gap-2 rounded-md border border-input bg-transparent px-3 text-sm shadow-sm",
                      !checkIn && "text-muted-foreground",
                    )}
                  >
                    <CalendarDays className="h-4 w-4 opacity-60" />
                    {checkIn ? format(checkIn, "MMM d, yyyy") : "Pick date"}
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label>Check-out</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      "flex h-9 w-full items-center gap-2 rounded-md border border-input bg-transparent px-3 text-sm shadow-sm",
                      !checkOut && "text-muted-foreground",
                    )}
                  >
                    <CalendarDays className="h-4 w-4 opacity-60" />
                    {checkOut ? format(checkOut, "MMM d, yyyy") : "Pick date"}
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={checkOut}
                    onSelect={setCheckOut}
                    disabled={(d) => (checkIn ? d <= checkIn : false)}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Channel</Label>
              <Select value={channel} onValueChange={(v) => setChannel(v as Booking["channel"])}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {(["Direct", "Airbnb", "Booking.com", "VRBO", "Corporate"] as const).map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bk-total">Total ($)</Label>
              <Input id="bk-total" type="number" value={total} onChange={(e) => setTotal(e.target.value)} placeholder="Auto-calculated" min={0} />
            </div>
          </div>
          <DialogFooter>
            <Btn type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Btn>
            <Btn type="submit" variant="primary">Create booking</Btn>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
