export interface ScheduleDay {
  date: string;
  day: string;
  label: string;
  state: "trip" | "return" | "buffer" | "free" | "blocked";
  detail: string;
}

export const sampleSchedule: ScheduleDay[] = [
  {
    date: "Dec 10",
    day: "10",
    label: "Pickup",
    state: "trip",
    detail: "BA 1 PA 4820 · Toyota Hiace Van leaves the yard with KYO-2041.",
  },
  {
    date: "Dec 11",
    day: "11",
    label: "On trip",
    state: "trip",
    detail: "Rental day 2 of 5. Rate locked at NPR 4,500 per day at booking.",
  },
  {
    date: "Dec 12",
    day: "12",
    label: "On trip",
    state: "trip",
    detail: "Maintenance block on GA 1 PA 3051 prevents it being booked this day.",
  },
  {
    date: "Dec 13",
    day: "13",
    label: "On trip",
    state: "trip",
    detail: "Group Reference GRP-0088 keeps two vehicles under one named entry.",
  },
  {
    date: "Dec 14",
    day: "14",
    label: "On trip",
    state: "trip",
    detail: "Rental day 5 of 5. Customer receives a Booking Reference, not an account.",
  },
  {
    date: "Dec 15",
    day: "15",
    label: "Return",
    state: "return",
    detail: "Scheduled return. Days to Charge can be edited early or late with a reason.",
  },
  {
    date: "Dec 16",
    day: "16",
    label: "Buffer day",
    state: "buffer",
    detail: "One buffer day anchored to the scheduled return for cleaning and checks.",
  },
  {
    date: "Dec 17",
    day: "17",
    label: "Available",
    state: "free",
    detail: "Vehicle is free for the next booking. Cancelled trips skip the buffer entirely.",
  },
];

export interface ScheduleBeat {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  dayIndex: number;
  reference: string;
  meta: string;
}

export const scheduleBeats: ScheduleBeat[] = [
  {
    id: "pickup",
    eyebrow: "01 · Pickup",
    title: "One vehicle, one reference.",
    body: "Every Trip reserves a single vehicle under its own unique Booking Reference. Add a customer and an optional driver at the counter, with no customer account required.",
    dayIndex: 0,
    reference: "KYO-2041",
    meta: "BA 1 PA 4820 · Toyota Hiace Van · RENTAL",
  },
  {
    id: "return",
    eyebrow: "02 · Scheduled return",
    title: "Five calendar days, locked rate.",
    body: "Pickup on Dec 10 and return on Dec 15 is 5 days. The NPR 4,500 daily rate is locked at creation, so later rate changes never rewrite past trips.",
    dayIndex: 5,
    reference: "5 DAYS",
    meta: "NPR 4,500 / day · Days to Charge editable on return",
  },
  {
    id: "buffer",
    eyebrow: "03 · Buffer day",
    title: "One quiet day after every return.",
    body: "Dec 16 is reserved automatically for cleaning and checks. Availability checks block overlapping trips and maintenance blocks before they are saved.",
    dayIndex: 6,
    reference: "DEC 16",
    meta: "Dashed on the calendar · no new booking allowed",
  },
  {
    id: "free",
    eyebrow: "04 · Available again",
    title: "Free from Dec 17. Or immediately if cancelled.",
    body: "The next booking can start on Dec 17. Cancel the trip instead and the buffer disappears — the vehicle frees the same day, with no leftover hold.",
    dayIndex: 7,
    reference: "DEC 17",
    meta: "CANCELLED frees the vehicle immediately",
  },
];

export const groupLegs = [
  {
    plate: "BA 1 PA 4820",
    vehicle: "Toyota Hiace Van",
    reference: "KYO-2041",
    usage: "RENTAL",
  },
  {
    plate: "BA 2 CHA 1194",
    vehicle: "Suzuki Ertiga",
    reference: "KYO-2042",
    usage: "DISPATCH",
  },
];

export const renewalAlerts = [
  {
    source: "INSURANCE",
    vehicle: "BA 1 PA 4820",
    due: "Dec 20",
    stage: "SOON",
    detail: "7 days before renewal",
  },
  {
    source: "BLUEBOOK",
    vehicle: "BA 3 KHA 7702",
    due: "Jan 12",
    stage: "SOON",
    detail: "7 days before renewal",
  },
  {
    source: "MAINTENANCE",
    vehicle: "GA 1 PA 3051",
    due: "Overdue",
    stage: "OVERDUE",
    detail: "Past expected end · mark as back",
  },
];

export const returnExample = {
  plate: "BA 1 PA 4820",
  reference: "KYO-2041",
  scheduledDays: 5,
  lockedRate: 4500,
  dates: "Dec 10 – Dec 15",
};
