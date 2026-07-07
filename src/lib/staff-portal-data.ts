export type StaffTaskType = "maintenance" | "cleaning" | "inspection" | "general";
export type StaffTaskStatus = "pending" | "in_progress" | "completed";
export type StaffTaskPriority = "Urgent" | "High" | "Medium" | "Low";

export type StaffMember = {
  id: string;
  name: string;
  role: string;
  dept: string;
  initials: string;
};

export type StaffTaskComment = {
  id: string;
  author: string;
  text: string;
  createdAt: string;
};

export type StaffTaskImage = {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
};

export type StaffTask = {
  id: string;
  type: StaffTaskType;
  title: string;
  description: string;
  property: string;
  unit: string;
  assigneeId: string;
  scheduledDate: string;
  scheduledTime: string;
  dueLabel: string;
  priority?: StaffTaskPriority;
  status: StaffTaskStatus;
  checklistTotal?: number;
  checklistDone?: number;
  comments: StaffTaskComment[];
  images: StaffTaskImage[];
};

export const STAFF_MEMBERS: StaffMember[] = [
  { id: "m-hale", name: "Marcus Hale", role: "Lead Technician", dept: "Maintenance", initials: "MH" },
  { id: "t-park", name: "T. Park", role: "Senior Cleaner", dept: "Housekeeping", initials: "TP" },
  { id: "l-diaz", name: "L. Diaz", role: "Cleaner", dept: "Housekeeping", initials: "LD" },
  { id: "r-okwu", name: "R. Okwu", role: "Technician", dept: "Maintenance", initials: "RO" },
  { id: "a-mendes", name: "A. Mendes", role: "Cleaner", dept: "Housekeeping", initials: "AM" },
];

const today = "2026-07-07";
const tomorrow = "2026-07-08";
const yesterday = "2026-07-06";

export const STAFF_TASKS: StaffTask[] = [
  {
    id: "ST-1001",
    type: "maintenance",
    title: "Water leak under kitchen sink",
    description: "Guest reported slow drip under the kitchen sink. Check supply line, P-trap, and disposal connection. Photo before and after.",
    property: "Sundial Court",
    unit: "2A",
    assigneeId: "m-hale",
    scheduledDate: today,
    scheduledTime: "08:30",
    dueLabel: "Today",
    priority: "Urgent",
    status: "in_progress",
    comments: [
      { id: "c1", author: "Riya Anand", text: "Guest is checked in until Jul 12. Please coordinate if you need to shut off water.", createdAt: "Jul 7, 7:42 AM" },
      { id: "c2", author: "Marcus Hale", text: "On site — supply line fitting is loose. Replacing washer now.", createdAt: "Jul 7, 8:15 AM" },
    ],
    images: [],
  },
  {
    id: "ST-1002",
    type: "maintenance",
    title: "Thermostat unresponsive",
    description: "Unit AC not cooling. Thermostat screen is blank. Check batteries, breaker, and HVAC unit on roof.",
    property: "Atelier 19",
    unit: "5C",
    assigneeId: "m-hale",
    scheduledDate: today,
    scheduledTime: "11:00",
    dueLabel: "Today",
    priority: "High",
    status: "pending",
    comments: [
      { id: "c3", author: "Lena Ortiz", text: "Guest checking in at 3 PM. Priority fix before arrival.", createdAt: "Jul 7, 6:30 AM" },
    ],
    images: [],
  },
  {
    id: "ST-1003",
    type: "maintenance",
    title: "Front door lock jammed",
    description: "Lock sticks when turning key. Lubricate cylinder and verify strike plate alignment.",
    property: "Northgate Flats",
    unit: "11D",
    assigneeId: "r-okwu",
    scheduledDate: today,
    scheduledTime: "09:00",
    dueLabel: "Today",
    priority: "High",
    status: "pending",
    comments: [],
    images: [],
  },
  {
    id: "ST-1004",
    type: "cleaning",
    title: "Checkout turnover",
    description: "Full turnover after guest checkout. Deep clean kitchen and bathroom. Restock linens and amenities.",
    property: "The Marlow Residences",
    unit: "4B",
    assigneeId: "a-mendes",
    scheduledDate: today,
    scheduledTime: "10:00",
    dueLabel: "Today",
    status: "in_progress",
    checklistTotal: 18,
    checklistDone: 12,
    comments: [
      { id: "c4", author: "A. Mendes", text: "Guest left late — started at 10:45.", createdAt: "Jul 7, 10:48 AM" },
    ],
    images: [],
  },
  {
    id: "ST-1005",
    type: "cleaning",
    title: "Checkout turnover",
    description: "Standard turnover. Next guest arrives tomorrow afternoon.",
    property: "Harborline Lofts",
    unit: "3F",
    assigneeId: "t-park",
    scheduledDate: today,
    scheduledTime: "13:00",
    dueLabel: "Today",
    status: "pending",
    checklistTotal: 16,
    checklistDone: 0,
    comments: [],
    images: [],
  },
  {
    id: "ST-1006",
    type: "cleaning",
    title: "Mid-stay refresh",
    description: "Guest requested mid-stay clean. Focus on bathroom and kitchen surfaces only.",
    property: "Cedar & Pine",
    unit: "Cabin 3",
    assigneeId: "t-park",
    scheduledDate: tomorrow,
    scheduledTime: "09:30",
    dueLabel: "Tomorrow",
    status: "pending",
    checklistTotal: 8,
    checklistDone: 0,
    comments: [],
    images: [],
  },
  {
    id: "ST-1007",
    type: "inspection",
    title: "Pre-arrival walkthrough",
    description: "Walk unit before VIP guest arrival. Check appliances, linens, lockbox code, and welcome amenities.",
    property: "The Marlow Residences",
    unit: "12C",
    assigneeId: "l-diaz",
    scheduledDate: tomorrow,
    scheduledTime: "14:00",
    dueLabel: "Tomorrow",
    status: "pending",
    comments: [
      { id: "c5", author: "Riya Anand", text: "VIP guest — please confirm welcome basket is stocked.", createdAt: "Jul 6, 4:20 PM" },
    ],
    images: [],
  },
  {
    id: "ST-1008",
    type: "maintenance",
    title: "Dishwasher seal replacement",
    description: "Replace worn door seal on dishwasher. Part is in the unit lockbox.",
    property: "Harborline Lofts",
    unit: "3F",
    assigneeId: "m-hale",
    scheduledDate: tomorrow,
    scheduledTime: "15:30",
    dueLabel: "Tomorrow",
    priority: "Medium",
    status: "pending",
    comments: [],
    images: [],
  },
  {
    id: "ST-1009",
    type: "cleaning",
    title: "Checkout turnover",
    description: "Full turnover. Unit was occupied for 7 nights — extra attention to kitchen.",
    property: "The Ashbury",
    unit: "Studio 7",
    assigneeId: "l-diaz",
    scheduledDate: yesterday,
    scheduledTime: "11:00",
    dueLabel: "Yesterday",
    status: "completed",
    checklistTotal: 10,
    checklistDone: 10,
    comments: [
      { id: "c6", author: "L. Diaz", text: "Completed. Replaced one stained pillow cover.", createdAt: "Jul 6, 12:05 PM" },
    ],
    images: [],
  },
  {
    id: "ST-1010",
    type: "maintenance",
    title: "HVAC filter replacement",
    description: "Replace HVAC filter and log serial number in maintenance sheet.",
    property: "The Marlow Residences",
    unit: "4B",
    assigneeId: "m-hale",
    scheduledDate: yesterday,
    scheduledTime: "16:00",
    dueLabel: "Yesterday",
    priority: "Low",
    status: "completed",
    comments: [],
    images: [],
  },
  {
    id: "ST-1011",
    type: "cleaning",
    title: "Checkout turnover",
    description: "Standard turnover after corporate guest checkout.",
    property: "Northgate Flats",
    unit: "11D",
    assigneeId: "t-park",
    scheduledDate: today,
    scheduledTime: "15:00",
    dueLabel: "Today",
    status: "pending",
    checklistTotal: 14,
    checklistDone: 0,
    comments: [],
    images: [],
  },
  {
    id: "ST-1012",
    type: "general",
    title: "Restock supply closet — Floor 2",
    description: "Restock cleaning supplies, paper towels, and amenity kits in the Floor 2 supply closet.",
    property: "Northgate Flats",
    unit: "Common",
    assigneeId: "t-park",
    scheduledDate: tomorrow,
    scheduledTime: "08:00",
    dueLabel: "Tomorrow",
    status: "pending",
    comments: [],
    images: [],
  },
];

export const TASK_TYPE_META: Record<StaffTaskType, { label: string; tone: "warning" | "info" | "primary" | "neutral" }> = {
  maintenance: { label: "Maintenance", tone: "warning" },
  cleaning: { label: "Cleaning", tone: "info" },
  inspection: { label: "Inspection", tone: "primary" },
  general: { label: "General", tone: "neutral" },
};

export const TASK_STATUS_META: Record<StaffTaskStatus, { label: string; tone: "neutral" | "info" | "success" }> = {
  pending: { label: "Pending", tone: "neutral" },
  in_progress: { label: "In progress", tone: "info" },
  completed: { label: "Completed", tone: "success" },
};

export function staffTaskLocation(task: StaffTask) {
  return task.unit === "Common" ? task.property : `${task.property} · ${task.unit}`;
}

export function staffTaskUnitLabel(task: StaffTask) {
  const short = task.property.replace(/^The /, "").split(" ")[0];
  return task.unit === "Common" ? short : `${short} ${task.unit}`;
}
