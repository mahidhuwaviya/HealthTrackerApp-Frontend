export type SummaryPeriod = "TODAY" | "WEEKLY" | "MONTHLY" | "CUSTOM" | "";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Days between two YYYY-MM-DD dates, counting both ends. */
const inclusiveDays = (start: string, end: string): number => {
  const [sy, sm, sd] = start.split("-").map(Number);
  const [ey, em, ed] = end.split("-").map(Number);
  const days = Math.round((Date.UTC(ey, em - 1, ed) - Date.UTC(sy, sm - 1, sd)) / MS_PER_DAY) + 1;
  return Number.isFinite(days) && days > 0 ? days : 1;
};

/**
 * How many days of a daily goal a period covers. The week starts on Monday
 * and the week and month count only the days so far, matching the data the
 * summary returns.
 */
export const daysInPeriod = (
  period: SummaryPeriod,
  customStart?: string,
  customEnd?: string,
  now: Date = new Date(),
): number => {
  switch (period) {
    case "WEEKLY":
      return now.getDay() === 0 ? 7 : now.getDay();
    case "MONTHLY":
      return now.getDate();
    case "CUSTOM":
      return customStart && customEnd ? inclusiveDays(customStart, customEnd) : 1;
    default:
      return 1;
  }
};
