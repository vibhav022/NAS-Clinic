export interface TimeSlot {
  id: string;
  label: string;
  period: "morning" | "evening";
  available: boolean;
}

export interface DayInfo {
  dateStr: string; // YYYY-MM-DD
  dayName: string; // "Mon", "Tue"
  fullDayName: string; // "Monday"
  dayNum: number; // 13
  monthName: string; // "Oct", "November"
  year: number;
  isToday: boolean;
  isSunday: boolean;
}

const WEEKDAY_MORNING_SLOTS = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
];

const WEEKDAY_EVENING_SLOTS = [
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
  "08:30 PM",
];

const SUNDAY_SLOTS = [
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
];

export function getTodayIST(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

/**
 * Returns a list of upcoming days starting from today in IST.
 */
export function getUpcomingDays(count = 14): DayInfo[] {
  const days: DayInfo[] = [];
  const todayStr = getTodayIST();
  const [year, month, day] = todayStr.split("-").map(Number);
  const baseDate = new Date(year, month - 1, day);

  const dayFormat = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  const fullDayFormat = new Intl.DateTimeFormat("en-US", { weekday: "long" });
  const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short" });

  for (let i = 0; i < count; i++) {
    const current = new Date(baseDate);
    current.setDate(baseDate.getDate() + i);

    const cYear = current.getFullYear();
    const cMonth = String(current.getMonth() + 1).padStart(2, "0");
    const cDay = String(current.getDate()).padStart(2, "0");
    const dateStr = `${cYear}-${cMonth}-${cDay}`;

    const isSunday = current.getDay() === 0;

    days.push({
      dateStr,
      dayName: dayFormat.format(current),
      fullDayName: fullDayFormat.format(current),
      dayNum: current.getDate(),
      monthName: monthFormat.format(current),
      year: cYear,
      isToday: i === 0,
      isSunday,
    });
  }

  return days;
}

/**
 * Generates slots for a selected date according to clinic timings.
 */
export function getAvailableSlotsForDate(dateStr: string): TimeSlot[] {
  const todayStr = getTodayIST();
  const [year, month, day] = dateStr.split("-").map(Number);
  const targetDate = new Date(year, month - 1, day);
  const isSunday = targetDate.getDay() === 0;
  const isToday = dateStr === todayStr;

  // Current time in IST to disable past slots for today
  const nowIST = new Date();
  const nowHours = nowIST.getHours();
  const nowMinutes = nowIST.getMinutes();

  function isSlotInPast(slotLabel: string): boolean {
    if (!isToday) return false;
    // Parse "10:30 AM"
    const [timePart, meridiem] = slotLabel.split(" ");
    const [rawH, rawM] = timePart.split(":").map(Number);
    let h = rawH;
    if (meridiem === "PM" && h !== 12) h += 12;
    if (meridiem === "AM" && h === 12) h = 0;

    return h < nowHours || (h === nowHours && rawM <= nowMinutes);
  }

  if (isSunday) {
    return SUNDAY_SLOTS.map((slot) => ({
      id: `sun-${slot.replace(/\s+/g, "").toLowerCase()}`,
      label: slot,
      period: "morning",
      available: !isSlotInPast(slot),
    }));
  }

  const morning: TimeSlot[] = WEEKDAY_MORNING_SLOTS.map((slot) => ({
    id: `morn-${slot.replace(/\s+/g, "").toLowerCase()}`,
    label: slot,
    period: "morning",
    available: !isSlotInPast(slot),
  }));

  const evening: TimeSlot[] = WEEKDAY_EVENING_SLOTS.map((slot) => ({
    id: `eve-${slot.replace(/\s+/g, "").toLowerCase()}`,
    label: slot,
    period: "evening",
    available: !isSlotInPast(slot),
  }));

  return [...morning, ...evening];
}
