import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  addDays,
  addMonths,
  differenceInDays,
  eachDayOfInterval,
  endOfMonth,
  format,
  isSameDay,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { ChevronLeft, ChevronRight, Plus, Filter } from "@/lib/icons";
import { PageHeader, PageBody, Card, Btn } from "@/components/app/primitives";
import { BOOKINGS, calendarUnitLabel, type Booking } from "@/lib/mock-data";
import { CreateBookingDialog } from "@/components/app/create-booking-dialog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calendar")({
  head: () => ({ meta: [{ title: "Calendar · PropertyOS" }] }),
  component: CalendarPage,
});

const CHANNEL_TONE: Record<Booking["channel"], keyof typeof TONE_STYLES> = {
  Direct: "primary",
  Airbnb: "info",
  "Booking.com": "info",
  VRBO: "primary",
  Corporate: "neutral",
};

const TONE_STYLES = {
  primary: "bg-primary/20 text-primary border-primary/35 shadow-primary/10",
  info: "bg-info/20 text-info border-info/35 shadow-info/10",
  ai: "bg-ai/20 text-ai border-ai/35 shadow-ai/10",
  warning: "bg-warning/25 text-[oklch(0.42_0.12_75)] dark:text-warning border-warning/35",
  destructive: "bg-destructive/20 text-destructive border-destructive/35",
  neutral: "bg-muted text-muted-foreground border-border",
};

const VIP_GUESTS = new Set(["Eleanor Whitcomb", "Aisha Bello", "Priya Raman"]);

function nextBookingId(bookings: Booking[]) {
  const nums = bookings.map((b) => parseInt(b.id.replace("BK-", ""), 10)).filter((n) => !Number.isNaN(n));
  const max = nums.length ? Math.max(...nums) : 10248;
  return `BK-${max + 1}`;
}

function CalendarPage() {
  const [bookings, setBookings] = useState(BOOKINGS);
  const [view, setView] = useState<"Month" | "Week" | "Day">("Month");
  const [cursor, setCursor] = useState(new Date(2025, 9, 1));
  const [dialogOpen, setDialogOpen] = useState(false);

  const nextId = useMemo(() => nextBookingId(bookings), [bookings]);

  const { days, rangeLabel, units } = useMemo(() => {
    if (view === "Day") {
      const days = [cursor];
      return {
        days,
        rangeLabel: format(cursor, "EEEE, MMM d, yyyy"),
        units: buildUnits(bookings),
      };
    }
    if (view === "Week") {
      const start = startOfWeek(cursor, { weekStartsOn: 1 });
      const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
      return {
        days,
        rangeLabel: `${format(days[0], "MMM d")} – ${format(days[6], "MMM d, yyyy")}`,
        units: buildUnits(bookings),
      };
    }
    const start = startOfMonth(cursor);
    const end = endOfMonth(cursor);
    const days = eachDayOfInterval({ start, end });
    return {
      days,
      rangeLabel: format(cursor, "MMMM yyyy"),
      units: buildUnits(bookings),
    };
  }, [view, cursor, bookings]);

  const segments = useMemo(
    () => buildSegments(bookings, units, days),
    [bookings, units, days],
  );

  const colWidth = view === "Day" ? "minmax(120px, 1fr)" : view === "Week" ? "minmax(88px, 1fr)" : "minmax(40px, 1fr)";

  return (
    <>
      <PageHeader
        title="Calendar"
        description={`Bookings across all units · ${bookings.filter((b) => b.status !== "Cancelled").length} active`}
        breadcrumb={["Operations", "Calendar"]}
        actions={
          <>
            <div className="flex items-center rounded-lg border border-border bg-surface shadow-sm">
              <button
                type="button"
                onClick={() => setCursor((d) => (view === "Month" ? subMonths(d, 1) : view === "Week" ? addDays(d, -7) : addDays(d, -1)))}
                className="grid h-9 w-9 place-items-center hover:bg-accent"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <div className="border-x border-border px-4 text-xs font-semibold">{rangeLabel}</div>
              <button
                type="button"
                onClick={() => setCursor((d) => (view === "Month" ? addMonths(d, 1) : view === "Week" ? addDays(d, 7) : addDays(d, 1)))}
                className="grid h-9 w-9 place-items-center hover:bg-accent"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="flex items-center rounded-lg border border-border bg-surface p-0.5 shadow-sm">
              {(["Month", "Week", "Day"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setView(v)}
                  className={cn(
                    "h-8 rounded-md px-3 text-xs font-medium transition",
                    view === v ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-accent",
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
            <Btn variant="default"><Filter className="h-3.5 w-3.5" />Filter</Btn>
            <Btn variant="primary" onClick={() => setDialogOpen(true)}><Plus className="h-3.5 w-3.5" />New booking</Btn>
          </>
        }
      />
      <PageBody>
        <Card className="overflow-hidden shadow-sm">
          <div
            className="grid overflow-x-auto"
            style={{ gridTemplateColumns: `200px repeat(${days.length}, ${colWidth})` }}
          >
            <div className="sticky left-0 z-10 border-b border-r border-border bg-surface-muted px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Unit
            </div>
            {days.map((day) => (
              <div
                key={day.toISOString()}
                className={cn(
                  "border-b border-r border-border bg-surface-muted px-1 py-2 text-center last:border-r-0",
                  isToday(day) && "bg-primary/5",
                )}
              >
                <div className="text-[10px] uppercase text-muted-foreground">{format(day, "EEE")}</div>
                <div className={cn("mx-auto mt-0.5 flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold", isToday(day) && "bg-primary text-primary-foreground")}>
                  {format(day, "d")}
                </div>
              </div>
            ))}

            {units.map((unit, rowIdx) => (
              <UnitRow key={unit} unit={unit} rowIdx={rowIdx} days={days} segments={segments.filter((s) => s.row === rowIdx)} />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-border bg-surface-muted px-5 py-3 text-xs">
            <span className="font-semibold text-muted-foreground">Legend</span>
            <LegendDot tone="primary" label="Direct" />
            <LegendDot tone="info" label="OTA" />
            <LegendDot tone="ai" label="VIP guest" />
            <LegendDot tone="neutral" label="Pending / hold" />
          </div>
        </Card>
      </PageBody>

      <CreateBookingDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        nextId={nextId}
        onCreate={(booking) => setBookings((prev) => [booking, ...prev])}
      />
    </>
  );
}

function buildUnits(bookings: Booking[]) {
  const seen = new Set<string>();
  const units: string[] = [];
  for (const b of bookings) {
    if (b.status === "Cancelled") continue;
    const label = calendarUnitLabel(b.property, b.unit);
    if (!seen.has(label)) {
      seen.add(label);
      units.push(label);
    }
  }
  return units.length ? units : ["No units"];
}

type Segment = {
  row: number;
  start: number;
  span: number;
  label: string;
  tone: keyof typeof TONE_STYLES;
  bookingId: string;
};

function buildSegments(bookings: Booking[], units: string[], days: Date[]): Segment[] {
  const dayStart = days[0];
  const segments: Segment[] = [];

  for (const b of bookings) {
    if (b.status === "Cancelled") continue;
    const unit = calendarUnitLabel(b.property, b.unit);
    const row = units.indexOf(unit);
    if (row < 0) continue;

    const checkIn = new Date(b.checkInIso + "T12:00:00");
    const checkOut = new Date(b.checkOutIso + "T12:00:00");

    const startOffset = differenceInDays(checkIn, dayStart);
    const endOffset = differenceInDays(checkOut, dayStart);

    if (endOffset < 0 || startOffset >= days.length) continue;

    const start = Math.max(0, startOffset);
    const end = Math.min(days.length - 1, endOffset);
    const span = Math.max(1, end - start + 1);

    let tone: keyof typeof TONE_STYLES = CHANNEL_TONE[b.channel];
    if (VIP_GUESTS.has(b.guest)) tone = "ai";
    if (b.status === "Pending") tone = "neutral";

    segments.push({
      row,
      start,
      span,
      label: b.guest.split(" ")[0],
      tone,
      bookingId: b.id,
    });
  }

  return segments;
}

function UnitRow({
  unit,
  rowIdx,
  days,
  segments,
}: {
  unit: string;
  rowIdx: number;
  days: Date[];
  segments: Segment[];
}) {
  return (
    <>
      <div className="sticky left-0 z-10 flex items-center border-b border-r border-border bg-card px-4 py-3 text-xs font-medium">
        {unit}
      </div>
      <div
        className="relative grid h-14 border-b border-border bg-card/50"
        style={{ gridColumn: `span ${days.length}`, gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}
      >
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className={cn(
              "border-r border-border/50 last:border-r-0",
              isToday(day) && "bg-primary/[0.03]",
              isSameDay(day, new Date(2025, 9, 28)) && "bg-accent/30",
            )}
          />
        ))}
        {segments.map((s) => (
          <div
            key={s.bookingId}
            className={cn(
              "absolute inset-y-2 flex items-center overflow-hidden rounded-lg border px-2 text-[11px] font-semibold shadow-sm transition hover:brightness-105",
              TONE_STYLES[s.tone],
            )}
            style={{
              left: `calc(${(s.start / days.length) * 100}% + 3px)`,
              width: `calc(${(s.span / days.length) * 100}% - 6px)`,
            }}
            title={`${s.bookingId} · ${s.label}`}
          >
            <span className="truncate">{s.label}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function LegendDot({ tone, label }: { tone: keyof typeof TONE_STYLES; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
      <span className={cn("h-2.5 w-5 rounded border", TONE_STYLES[tone])} />
      {label}
    </span>
  );
}
