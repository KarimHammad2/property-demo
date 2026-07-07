// Centralized mock data for the PropertyOS dashboard.
import type { AppIcon } from "@/lib/icons";
import {
  Building2, Home, BedDouble, CalendarDays, CalendarRange, Users, UserCog,
  Wrench, Sparkles, IdCard, ListChecks, Receipt, CreditCard, FileSignature,
  FolderOpen, MessagesSquare, BarChart3, Workflow, Bot, Settings, LayoutDashboard,
  Smartphone,
} from "@/lib/icons";

export type NavItem = {
  label: string;
  to: string;
  icon: AppIcon;
  badge?: string | number;
  group: "Overview" | "Operations" | "People" | "Finance" | "Workspace" | "Intelligence";
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard, group: "Overview" },
  { label: "Properties", to: "/properties", icon: Building2, group: "Overview" },
  { label: "Units", to: "/units", icon: Home, group: "Overview" },

  { label: "Bookings", to: "/bookings", icon: BedDouble, badge: 12, group: "Operations" },
  { label: "Calendar", to: "/calendar", icon: CalendarDays, group: "Operations" },
  { label: "Maintenance", to: "/maintenance", icon: Wrench, badge: 4, group: "Operations" },
  { label: "Cleaning", to: "/cleaning", icon: Sparkles, group: "Operations" },
  { label: "Tasks", to: "/tasks", icon: ListChecks, group: "Operations" },

  { label: "Guests", to: "/guests", icon: Users, group: "People" },
  { label: "Owners", to: "/owners", icon: UserCog, group: "People" },
  { label: "Staff", to: "/staff", icon: IdCard, group: "People" },
  { label: "Staff Portal", to: "/staff-portal", icon: Smartphone, badge: "New", group: "People" },

  { label: "Invoices", to: "/invoices", icon: Receipt, group: "Finance" },
  { label: "Payments", to: "/payments", icon: CreditCard, group: "Finance" },
  { label: "Contracts", to: "/contracts", icon: FileSignature, group: "Finance" },

  { label: "Documents", to: "/documents", icon: FolderOpen, group: "Workspace" },
  { label: "Messages", to: "/messages", icon: MessagesSquare, badge: 3, group: "Workspace" },
  { label: "Reports", to: "/reports", icon: BarChart3, group: "Workspace" },

  { label: "Automation", to: "/automation", icon: Workflow, group: "Intelligence" },
  { label: "AI Assistant", to: "/ai-assistant", icon: Bot, group: "Intelligence" },
  { label: "Settings", to: "/settings", icon: Settings, group: "Intelligence" },
];

export const KPIS = [
  { label: "Occupancy rate", value: "87.4%", delta: "+2.1%", trend: "up", hint: "vs. last month" },
  { label: "Revenue (MTD)", value: "$284,910", delta: "+12.4%", trend: "up", hint: "Tracking to $312k" },
  { label: "Today's check-ins", value: "23", delta: "8 early", trend: "neutral", hint: "Across 14 properties" },
  { label: "Today's check-outs", value: "19", delta: "3 late", trend: "neutral", hint: "Cleaning queued" },
  { label: "Pending payments", value: "$18,240", delta: "9 invoices", trend: "down", hint: "2 overdue >30d" },
  { label: "Open maintenance", value: "11", delta: "2 urgent", trend: "neutral", hint: "Avg. resolution 36h" },
  { label: "Cleaning today", value: "27", delta: "21 done", trend: "up", hint: "6 in progress" },
  { label: "Avg. stay", value: "4.6 nights", delta: "+0.3", trend: "up", hint: "Past 30 days" },
  { label: "Owner satisfaction", value: "4.82 / 5", delta: "+0.04", trend: "up", hint: "Last 90 days" },
] as const;

export const REVENUE_SERIES = [
  { month: "Jan", revenue: 184, forecast: 178 },
  { month: "Feb", revenue: 196, forecast: 192 },
  { month: "Mar", revenue: 221, forecast: 215 },
  { month: "Apr", revenue: 238, forecast: 230 },
  { month: "May", revenue: 252, forecast: 248 },
  { month: "Jun", revenue: 274, forecast: 268 },
  { month: "Jul", revenue: 291, forecast: 285 },
  { month: "Aug", revenue: 305, forecast: 298 },
  { month: "Sep", revenue: 287, forecast: 290 },
  { month: "Oct", revenue: 284, forecast: 296 },
  { month: "Nov", revenue: 0, forecast: 312 },
  { month: "Dec", revenue: 0, forecast: 338 },
];

export const OCCUPANCY_SERIES = [
  { week: "W1", occupancy: 78, market: 71 },
  { week: "W2", occupancy: 82, market: 73 },
  { week: "W3", occupancy: 85, market: 75 },
  { week: "W4", occupancy: 84, market: 74 },
  { week: "W5", occupancy: 88, market: 76 },
  { week: "W6", occupancy: 91, market: 79 },
  { week: "W7", occupancy: 87, market: 78 },
  { week: "W8", occupancy: 89, market: 80 },
];

export const BOOKING_SOURCES = [
  { source: "Direct", value: 38 },
  { source: "Airbnb", value: 29 },
  { source: "Booking.com", value: 18 },
  { source: "VRBO", value: 9 },
  { source: "Corporate", value: 6 },
];

export type Property = {
  id: string;
  name: string;
  address: string;
  city: string;
  owner: string;
  units: number;
  occupancy: number;
  revenueMtd: number;
  status: "Active" | "Onboarding" | "Paused";
  image: string;
};

const IMG = (seed: string) =>
  `https://images.unsplash.com/photo-${seed}?auto=format&fit=crop&w=900&q=70`;

export const PROPERTIES: Property[] = [
  { id: "p-001", name: "The Marlow Residences", address: "118 Greenwich Ave", city: "New York, NY", owner: "Halcyon Holdings", units: 24, occupancy: 92, revenueMtd: 48210, status: "Active", image: IMG("1505693416388-ac5ce068fe85") },
  { id: "p-002", name: "Harborline Lofts", address: "402 Wharf Street", city: "Boston, MA", owner: "Northpoint Capital", units: 18, occupancy: 88, revenueMtd: 39120, status: "Active", image: IMG("1502672260266-1c1ef2d93688") },
  { id: "p-003", name: "Sundial Court", address: "77 Mission Rd", city: "San Francisco, CA", owner: "M. Okafor", units: 12, occupancy: 81, revenueMtd: 31490, status: "Active", image: IMG("1494526585095-c41746248156") },
  { id: "p-004", name: "Cedar & Pine", address: "260 Alder Way", city: "Portland, OR", owner: "Evergreen Trust", units: 9, occupancy: 95, revenueMtd: 21870, status: "Active", image: IMG("1493809842364-78817add7ffb") },
  { id: "p-005", name: "Atelier 19", address: "19 Rue Lafayette", city: "Miami, FL", owner: "South Beach Estates", units: 14, occupancy: 76, revenueMtd: 26340, status: "Onboarding", image: IMG("1512917774080-9991f1c4c750") },
  { id: "p-006", name: "Northgate Flats", address: "1450 Northgate Blvd", city: "Seattle, WA", owner: "P. Lindqvist", units: 22, occupancy: 84, revenueMtd: 41980, status: "Active", image: IMG("1480714378408-67cf0d13bc1b") },
  { id: "p-007", name: "The Ashbury", address: "9 Ashbury Terrace", city: "Austin, TX", owner: "Lone Star Ventures", units: 16, occupancy: 90, revenueMtd: 33620, status: "Active", image: IMG("1430285561322-7808604715df") },
  { id: "p-008", name: "Quay 12", address: "12 Riverside Quay", city: "Chicago, IL", owner: "Lakeshore Group", units: 20, occupancy: 72, revenueMtd: 28950, status: "Paused", image: IMG("1460317442991-0ec209397118") },
];

export type UnitStatus = "Occupied" | "Reserved" | "Cleaning" | "Maintenance" | "Available";

export type Unit = {
  id: string;
  name: string;
  property: string;
  beds: number;
  baths: number;
  status: UnitStatus;
  nextTurnover: string;
  revenue: number;
  image: string;
};

export const UNITS: Unit[] = [
  { id: "U-100", name: "Marlow 4B", property: "The Marlow Residences", beds: 2, baths: 2, status: "Occupied", nextTurnover: "Nov 02", revenue: 4820, image: PROPERTIES[0].image },
  { id: "U-101", name: "Marlow 12C", property: "The Marlow Residences", beds: 3, baths: 2, status: "Reserved", nextTurnover: "Nov 09", revenue: 6210, image: PROPERTIES[0].image },
  { id: "U-110", name: "Harborline PH-1", property: "Harborline Lofts", beds: 3, baths: 3, status: "Reserved", nextTurnover: "Oct 31", revenue: 7820, image: PROPERTIES[1].image },
  { id: "U-111", name: "Harborline 3F", property: "Harborline Lofts", beds: 1, baths: 1, status: "Cleaning", nextTurnover: "Today", revenue: 2980, image: PROPERTIES[1].image },
  { id: "U-120", name: "Sundial 2A", property: "Sundial Court", beds: 2, baths: 1, status: "Maintenance", nextTurnover: "Pending", revenue: 3420, image: PROPERTIES[2].image },
  { id: "U-130", name: "Cedar Cabin 3", property: "Cedar & Pine", beds: 2, baths: 2, status: "Occupied", nextTurnover: "Oct 30", revenue: 2840, image: PROPERTIES[3].image },
  { id: "U-140", name: "Atelier 19 · 5C", property: "Atelier 19", beds: 1, baths: 1, status: "Available", nextTurnover: "—", revenue: 1820, image: PROPERTIES[4].image },
  { id: "U-150", name: "Northgate 11D", property: "Northgate Flats", beds: 2, baths: 2, status: "Maintenance", nextTurnover: "Pending", revenue: 2410, image: PROPERTIES[5].image },
  { id: "U-160", name: "Ashbury Studio 7", property: "The Ashbury", beds: 0, baths: 1, status: "Available", nextTurnover: "—", revenue: 1640, image: PROPERTIES[6].image },
];

export type Booking = {
  id: string;
  guest: string;
  property: string;
  unit: string;
  checkIn: string;
  checkOut: string;
  checkInIso: string;
  checkOutIso: string;
  nights: number;
  total: number;
  channel: "Direct" | "Airbnb" | "Booking.com" | "VRBO" | "Corporate";
  status: "Confirmed" | "Checked-in" | "Checked-out" | "Pending" | "Cancelled";
};

export const BOOKINGS: Booking[] = [
  { id: "BK-10248", guest: "Eleanor Whitcomb", property: "The Marlow Residences", unit: "4B", checkIn: "Oct 28", checkOut: "Nov 02", checkInIso: "2025-10-28", checkOutIso: "2025-11-02", nights: 5, total: 1840, channel: "Direct", status: "Checked-in" },
  { id: "BK-10247", guest: "Mateus Ribeiro", property: "Harborline Lofts", unit: "PH-1", checkIn: "Oct 28", checkOut: "Oct 31", checkInIso: "2025-10-28", checkOutIso: "2025-10-31", nights: 3, total: 1290, channel: "Airbnb", status: "Confirmed" },
  { id: "BK-10246", guest: "Saoirse O'Neill", property: "Sundial Court", unit: "2A", checkIn: "Oct 29", checkOut: "Nov 05", checkInIso: "2025-10-29", checkOutIso: "2025-11-05", nights: 7, total: 2470, channel: "Booking.com", status: "Confirmed" },
  { id: "BK-10245", guest: "Jiro Tanaka", property: "Cedar & Pine", unit: "Cabin 3", checkIn: "Oct 27", checkOut: "Oct 30", checkInIso: "2025-10-27", checkOutIso: "2025-10-30", nights: 3, total: 940, channel: "Direct", status: "Checked-in" },
  { id: "BK-10244", guest: "Aisha Bello", property: "Atelier 19", unit: "5C", checkIn: "Nov 01", checkOut: "Nov 08", checkInIso: "2025-11-01", checkOutIso: "2025-11-08", nights: 7, total: 3120, channel: "VRBO", status: "Pending" },
  { id: "BK-10243", guest: "Henrik Sørensen", property: "Northgate Flats", unit: "11D", checkIn: "Oct 26", checkOut: "Oct 28", checkInIso: "2025-10-26", checkOutIso: "2025-10-28", nights: 2, total: 580, channel: "Corporate", status: "Checked-out" },
  { id: "BK-10242", guest: "Priya Raman", property: "The Ashbury", unit: "Studio 7", checkIn: "Oct 28", checkOut: "Nov 04", checkInIso: "2025-10-28", checkOutIso: "2025-11-04", nights: 7, total: 1960, channel: "Airbnb", status: "Confirmed" },
  { id: "BK-10241", guest: "Caleb Ruiz", property: "Quay 12", unit: "9A", checkIn: "Oct 30", checkOut: "Nov 01", checkInIso: "2025-10-30", checkOutIso: "2025-11-01", nights: 2, total: 510, channel: "Direct", status: "Cancelled" },
  { id: "BK-10240", guest: "Margaux Lefèvre", property: "The Marlow Residences", unit: "12C", checkIn: "Nov 02", checkOut: "Nov 09", checkInIso: "2025-11-02", checkOutIso: "2025-11-09", nights: 7, total: 2890, channel: "Booking.com", status: "Confirmed" },
  { id: "BK-10239", guest: "Theo Anderssen", property: "Harborline Lofts", unit: "3F", checkIn: "Oct 29", checkOut: "Nov 03", checkInIso: "2025-10-29", checkOutIso: "2025-11-03", nights: 5, total: 1690, channel: "Direct", status: "Confirmed" },
];

export function calendarUnitLabel(property: string, unit: string) {
  const short = property.replace(/^The /, "").split(" ")[0];
  return `${short} ${unit}`;
}

export type MaintenancePriority = "Urgent" | "High" | "Medium" | "Low";
export type MaintenanceStatus = "Backlog" | "Scheduled" | "In progress" | "In review" | "Resolved";

export type MaintenanceTicket = {
  id: string;
  title: string;
  property: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  assignee: string;
  due: string;
  cost?: number;
  comments: number;
  attachments: number;
  tags: string[];
};

export const MAINTENANCE_TICKETS: MaintenanceTicket[] = [
  { id: "M-0425", title: "Touch up paint in common hallway", property: "Northgate Flats · Floor 2", priority: "Low", status: "Backlog", assignee: "Unassigned", due: "Nov 12", comments: 1, attachments: 0, tags: ["Cosmetic"] },
  { id: "M-0424", title: "Replace patio bulbs", property: "Cedar & Pine · Cabin 1", priority: "Low", status: "Backlog", assignee: "R. Okwu", due: "Nov 08", comments: 0, attachments: 1, tags: ["Electrical"] },
  { id: "M-0423", title: "Annual HVAC inspection", property: "The Marlow · Floors 1–4", priority: "Medium", status: "Scheduled", assignee: "Hale & Sons", due: "Nov 04", cost: 1200, comments: 3, attachments: 2, tags: ["HVAC", "Annual"] },
  { id: "M-0422", title: "Dishwasher seal replacement", property: "Harborline · 3F", priority: "Medium", status: "Scheduled", assignee: "M. Hale", due: "Nov 02", cost: 180, comments: 2, attachments: 1, tags: ["Plumbing"] },
  { id: "M-0421", title: "Water leak under kitchen sink", property: "Sundial Court · 2A", priority: "Urgent", status: "In progress", assignee: "M. Hale", due: "Today", cost: 320, comments: 6, attachments: 3, tags: ["Plumbing", "Guest impacted"] },
  { id: "M-0420", title: "Thermostat unresponsive", property: "Atelier 19 · 5C", priority: "High", status: "In progress", assignee: "R. Okwu", due: "Today", comments: 4, attachments: 1, tags: ["HVAC"] },
  { id: "M-0418", title: "Front door lock jammed", property: "Northgate · 11D", priority: "High", status: "In review", assignee: "R. Okwu", due: "Yesterday", cost: 95, comments: 2, attachments: 2, tags: ["Locks"] },
  { id: "M-0419", title: "HVAC service", property: "The Marlow · 4B", priority: "Medium", status: "Resolved", assignee: "M. Hale", due: "Oct 28", cost: 240, comments: 5, attachments: 4, tags: ["HVAC"] },
  { id: "M-0417", title: "Replace broken blind", property: "Ashbury · Studio 7", priority: "Low", status: "Resolved", assignee: "L. Diaz", due: "Oct 26", cost: 60, comments: 1, attachments: 1, tags: ["Cosmetic"] },
];

export const MAINTENANCE_COLUMNS: { id: MaintenanceStatus; name: string; tone: "neutral" | "info" | "warning" | "primary" | "success" }[] = [
  { id: "Backlog", name: "Backlog", tone: "neutral" },
  { id: "Scheduled", name: "Scheduled", tone: "info" },
  { id: "In progress", name: "In progress", tone: "warning" },
  { id: "In review", name: "In review", tone: "primary" },
  { id: "Resolved", name: "Resolved", tone: "success" },
];

export type TaskStatus = "To do" | "In progress" | "Review" | "Done";

export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  due: string;
  assignee: string;
  tag: string;
  ai: boolean;
  comments: number;
};

export const TASKS: Task[] = [
  { id: "T-318", title: "Send October owner statements", status: "To do", due: "Nov 01", assignee: "Sofia L.", tag: "Finance", ai: false, comments: 2 },
  { id: "T-317", title: "Order new bath linens for Marlow", status: "To do", due: "Nov 03", assignee: "Riya A.", tag: "Inventory", ai: false, comments: 0 },
  { id: "T-316", title: "Review pricing for holiday week", status: "To do", due: "Nov 05", assignee: "Lena O.", tag: "Revenue", ai: true, comments: 4 },
  { id: "T-315", title: "Photograph 3 new units at Atelier 19", status: "In progress", due: "Oct 31", assignee: "Riya A.", tag: "Marketing", ai: false, comments: 1 },
  { id: "T-314", title: "Onboard new cleaner — Riverside Crew", status: "In progress", due: "Oct 30", assignee: "Lena O.", tag: "HR", ai: false, comments: 3 },
  { id: "T-312", title: "Draft response to Lakeshore overdue notice", status: "Review", due: "Today", assignee: "Sofia L.", tag: "Finance", ai: true, comments: 6 },
  { id: "T-311", title: "Update emergency contact list", status: "Done", due: "Oct 28", assignee: "Riya A.", tag: "Ops", ai: false, comments: 0 },
  { id: "T-310", title: "Renew insurance certificates", status: "Done", due: "Oct 27", assignee: "Sofia L.", tag: "Finance", ai: false, comments: 2 },
];

export const TASK_COLUMNS: { id: TaskStatus; name: string }[] = [
  { id: "To do", name: "To do" },
  { id: "In progress", name: "In progress" },
  { id: "Review", name: "Review" },
  { id: "Done", name: "Done" },
];

export const RECENT_ACTIVITY = [
  { who: "Lena Ortiz", what: "marked booking", target: "BK-10248", detail: "as checked-in", time: "2m ago", tone: "success" as const },
  { who: "AI Assistant", what: "flagged a late payment for", target: "Invoice INV-2031", detail: "$2,140 overdue 32 days", time: "11m ago", tone: "ai" as const },
  { who: "Marcus Hale", what: "completed maintenance ticket", target: "M-0419", detail: "HVAC service · Marlow 4B", time: "38m ago", tone: "success" as const },
  { who: "Sofia Lindgren", what: "approved owner payout for", target: "Halcyon Holdings", detail: "$24,820 scheduled Nov 3", time: "1h ago", tone: "info" as const },
  { who: "Cleaning crew", what: "started turnover for", target: "Cedar & Pine — Cabin 3", detail: "Estimated 90 min", time: "1h ago", tone: "warning" as const },
  { who: "Priya Raman", what: "sent a message to host about", target: "Booking BK-10242", detail: "Early check-in request", time: "2h ago", tone: "info" as const },
];

export const UPCOMING_ARRIVALS = [
  { guest: "Eleanor Whitcomb", property: "Marlow 4B", time: "3:00 PM", nights: 5, vip: true },
  { guest: "Mateus Ribeiro", property: "Harborline PH-1", time: "4:30 PM", nights: 3, vip: false },
  { guest: "Saoirse O'Neill", property: "Sundial 2A", time: "6:15 PM", nights: 7, vip: false },
  { guest: "Margaux Lefèvre", property: "Marlow 12C", time: "Tomorrow", nights: 7, vip: true },
];

export const URGENT_MAINTENANCE = [
  { id: "M-0421", title: "Water leak under kitchen sink", property: "Sundial 2A", priority: "Urgent", assignee: "M. Hale" },
  { id: "M-0420", title: "Thermostat unresponsive", property: "Atelier 19 · 5C", priority: "High", assignee: "Unassigned" },
  { id: "M-0418", title: "Front door lock jammed", property: "Northgate 11D", priority: "High", assignee: "R. Okwu" },
];

export const CLEANING_QUEUE = [
  { unit: "Marlow 4B", status: "In progress", cleaner: "A. Mendes", eta: "30 min" },
  { unit: "Harborline 3F", status: "Queued", cleaner: "T. Park", eta: "2:00 PM" },
  { unit: "Cedar Cabin 3", status: "Queued", cleaner: "Riverside Crew", eta: "3:30 PM" },
  { unit: "Ashbury Studio 7", status: "Done", cleaner: "L. Diaz", eta: "Completed 11:42" },
];

export const AI_INSIGHTS = [
  { title: "Raise weekend rates at Marlow by 8%", detail: "Demand for Nov 8–10 exceeds supply by 12%. Estimated lift: +$3,420.", impact: "Revenue" },
  { title: "Schedule deep-clean at Quay 12 before relaunch", detail: "Last 3 reviews mention cleanliness. Booking pause ends Nov 5.", impact: "Quality" },
  { title: "Owner statement for Halcyon ready to send", detail: "October payout: $24,820 across 6 units. Variance vs. forecast: +4.1%.", impact: "Owners" },
];

export const GUESTS = [
  { name: "Eleanor Whitcomb", email: "eleanor@whitcomb.co", stays: 7, lifetime: 14820, vip: true, last: "Oct 28" },
  { name: "Mateus Ribeiro", email: "mateus.r@gmail.com", stays: 3, lifetime: 4120, vip: false, last: "Oct 28" },
  { name: "Saoirse O'Neill", email: "saoirse@oneill.ie", stays: 4, lifetime: 6740, vip: false, last: "Oct 29" },
  { name: "Jiro Tanaka", email: "jiro@tanaka.jp", stays: 2, lifetime: 2180, vip: false, last: "Oct 27" },
  { name: "Aisha Bello", email: "aisha.bello@outlook.com", stays: 9, lifetime: 21940, vip: true, last: "Nov 01" },
  { name: "Henrik Sørensen", email: "h.sorensen@nord.dk", stays: 5, lifetime: 8920, vip: false, last: "Oct 26" },
  { name: "Priya Raman", email: "priya@raman.in", stays: 6, lifetime: 11430, vip: true, last: "Oct 28" },
];

export const OWNERS = [
  { name: "Halcyon Holdings", contact: "Tobias Greene", properties: 3, units: 48, mtd: 84210, ytd: 712430, status: "Active" },
  { name: "Northpoint Capital", contact: "Ines Brun", properties: 2, units: 32, mtd: 51890, ytd: 498120, status: "Active" },
  { name: "Evergreen Trust", contact: "Owen Park", properties: 1, units: 9, mtd: 21870, ytd: 192410, status: "Active" },
  { name: "South Beach Estates", contact: "M. Calderon", properties: 1, units: 14, mtd: 26340, ytd: 184920, status: "Onboarding" },
  { name: "Lone Star Ventures", contact: "R. Davis", properties: 1, units: 16, mtd: 33620, ytd: 287410, status: "Active" },
  { name: "Lakeshore Group", contact: "D. Wei", properties: 1, units: 20, mtd: 28950, ytd: 241830, status: "Active" },
];

export const STAFF = [
  { name: "Lena Ortiz", role: "Operations Manager", dept: "Operations", status: "Active", load: 78 },
  { name: "Marcus Hale", role: "Lead Technician", dept: "Maintenance", status: "On site", load: 64 },
  { name: "Sofia Lindgren", role: "Finance Lead", dept: "Finance", status: "Active", load: 52 },
  { name: "Riya Anand", role: "Guest Experience", dept: "Front Office", status: "Active", load: 81 },
  { name: "T. Park", role: "Senior Cleaner", dept: "Housekeeping", status: "On site", load: 70 },
  { name: "R. Okwu", role: "Technician", dept: "Maintenance", status: "Off duty", load: 0 },
];

export const INVOICES = [
  { id: "INV-2034", client: "Halcyon Holdings", issued: "Oct 26", due: "Nov 09", amount: 24820, status: "Sent" },
  { id: "INV-2033", client: "Northpoint Capital", issued: "Oct 25", due: "Nov 08", amount: 18420, status: "Paid" },
  { id: "INV-2032", client: "Evergreen Trust", issued: "Oct 24", due: "Nov 07", amount: 9120, status: "Paid" },
  { id: "INV-2031", client: "Lakeshore Group", issued: "Sep 24", due: "Oct 08", amount: 2140, status: "Overdue" },
  { id: "INV-2030", client: "South Beach Estates", issued: "Oct 22", due: "Nov 05", amount: 12480, status: "Sent" },
  { id: "INV-2029", client: "Lone Star Ventures", issued: "Oct 20", due: "Nov 03", amount: 7340, status: "Draft" },
];

export const PAYMENTS = [
  { id: "PMT-9120", from: "Eleanor Whitcomb", method: "Visa •• 4242", amount: 1840, type: "Guest charge", time: "2m ago", status: "Succeeded" },
  { id: "PMT-9119", from: "Mateus Ribeiro", method: "Amex •• 1006", amount: 1290, type: "Guest charge", time: "18m ago", status: "Succeeded" },
  { id: "PMT-9118", from: "Halcyon Holdings", method: "ACH", amount: -24820, type: "Owner payout", time: "1h ago", status: "Scheduled" },
  { id: "PMT-9117", from: "Aisha Bello", method: "Mastercard •• 7781", amount: 3120, type: "Deposit", time: "3h ago", status: "Pending" },
  { id: "PMT-9116", from: "Northpoint Capital", method: "ACH", amount: -18420, type: "Owner payout", time: "Yesterday", status: "Sent" },
  { id: "PMT-9115", from: "Priya Raman", method: "Visa •• 9001", amount: 1960, type: "Guest charge", time: "Yesterday", status: "Succeeded" },
];

export const CONTRACTS = [
  { id: "C-1042", title: "Property management agreement", party: "Halcyon Holdings", type: "Owner", signed: "Mar 14, 2024", expires: "Mar 14, 2026", status: "Active" },
  { id: "C-1041", title: "Cleaning services SLA", party: "Riverside Crew", type: "Vendor", signed: "Jan 02, 2025", expires: "Jan 02, 2026", status: "Active" },
  { id: "C-1040", title: "Maintenance retainer", party: "Hale & Sons HVAC", type: "Vendor", signed: "Aug 19, 2024", expires: "Aug 19, 2025", status: "Renewing" },
  { id: "C-1039", title: "Property management agreement", party: "South Beach Estates", type: "Owner", signed: "Sep 30, 2025", expires: "Sep 30, 2027", status: "Pending signature" },
];

export const MESSAGES_THREADS = [
  { id: "t1", from: "Marcus Hale", channel: "#maintenance", type: "channel" as const, subject: "Sundial 2A leak update", preview: "Replaced the supply line. Recommending a follow-up inspection in two weeks.", time: "2m", unread: true, members: 6 },
  { id: "t2", from: "Riya Anand", channel: "#operations", type: "channel" as const, subject: "Late check-in — Marlow 4B", preview: "Eleanor's flight is delayed to ~11 PM. Can we confirm cleaners are done and lockbox code is still 4827?", time: "14m", unread: true, members: 8 },
  { id: "t3", from: "Sofia Lindgren", channel: "#finance", type: "channel" as const, subject: "October owner statements", preview: "Statements are ready for review. Halcyon Holdings flagged a question on unit 7C — can ops confirm occupancy?", time: "1h", unread: false, members: 4 },
  { id: "t4", from: "Marcus Hale", channel: "Direct message", type: "dm" as const, subject: "HVAC parts for Marlow 4B", preview: "Compressor relay is on backorder. I can swap in a compatible unit from stock if we need it tonight.", time: "2h", unread: true },
  { id: "t5", from: "T. Park", channel: "#housekeeping", type: "channel" as const, subject: "Turnover schedule — Oct 28", preview: "Harborline PH-1 and Marlow 4B are queued. Need an extra 30 min on Marlow if check-out runs late.", time: "3h", unread: false, members: 5 },
  { id: "t6", from: "Riya Anand", channel: "Direct message", type: "dm" as const, subject: "Guest escalation handoff", preview: "Priya Raman asked for early check-in at 1 PM. Happy to offer if housekeeping confirms — your call?", time: "Yesterday", unread: false },
];

export const AUTOMATIONS = [
  { name: "Auto-message guests 24h before check-in", trigger: "Booking · 24h before arrival", runs: 1284, success: 99.4, status: "Active" },
  { name: "Create cleaning task on check-out", trigger: "Booking · check-out", runs: 1102, success: 100, status: "Active" },
  { name: "Escalate maintenance after 48h", trigger: "Maintenance · status unchanged 48h", runs: 38, success: 94.7, status: "Active" },
  { name: "Send owner statement monthly", trigger: "Schedule · 1st of month", runs: 12, success: 100, status: "Active" },
  { name: "Flag overdue invoices to AI", trigger: "Invoice · 14 days past due", runs: 9, success: 88.9, status: "Paused" },
];

export const AI_SUGGESTIONS = [
  "How many units are empty next week?",
  "Generate the October owner report for Halcyon Holdings.",
  "Show late payments over $1,000.",
  "Assign a cleaner to Marlow 4B turnover.",
  "Create an invoice for booking BK-10246.",
  "Schedule maintenance for the Sundial 2A leak.",
  "Forecast November revenue across all properties.",
  "Show guest complaints from the past 30 days.",
  "Find properties with occupancy below 75%.",
  "Generate this week's executive summary.",
];
