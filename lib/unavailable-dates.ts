// Unavailable date ranges for bookings
export const unavailableDateRanges = [
  // February 2026
  { start: "2026-02-14", end: "2026-02-16" },
  { start: "2026-02-20", end: "2026-02-22" },
  // March 2026
  { start: "2026-03-05", end: "2026-03-07" },
  { start: "2026-03-20", end: "2026-03-22" },
  { start: "2026-03-27", end: "2026-03-29" },
  // April 2026
  { start: "2026-04-03", end: "2026-04-05" },
  { start: "2026-04-09", end: "2026-04-11" },
  { start: "2026-04-17", end: "2026-04-19" },
  { start: "2026-04-20", end: "2026-04-23" },
  { start: "2026-04-24", end: "2026-04-26" },
  { start: "2026-04-27", end: "2026-04-30" },
  // May 2026
  { start: "2026-05-01", end: "2026-05-03" },
  { start: "2026-05-07", end: "2026-05-13" },
  { start: "2026-05-14", end: "2026-05-17" },
  { start: "2026-05-22", end: "2026-05-30" },
  // June 2026
  { start: "2026-06-05", end: "2026-06-07" },
  { start: "2026-06-19", end: "2026-06-20" },
  { start: "2026-06-26", end: "2026-06-28" },
  // July 2026
  { start: "2026-07-03", end: "2026-07-05" },
  { start: "2026-07-09", end: "2026-07-19" },
  { start: "2026-07-23", end: "2026-07-31" },
  // August 2026
  { start: "2026-08-01", end: "2026-08-13" },
  { start: "2026-08-14", end: "2026-08-16" },
  { start: "2026-08-17", end: "2026-08-21" },
  { start: "2026-08-22", end: "2026-08-27" },
  { start: "2026-08-28", end: "2026-08-30" },
  // September 2026
  { start: "2026-09-04", end: "2026-09-06" },
  { start: "2026-09-11", end: "2026-09-17" },
  { start: "2026-09-18", end: "2026-09-20" },
  // October 2026
  { start: "2026-10-02", end: "2026-10-04" },
  { start: "2026-10-23", end: "2026-10-29" },
  { start: "2026-10-30", end: "2026-10-31" },
  // November 2026
  { start: "2026-11-13", end: "2026-11-15" },
  // December 2026
  { start: "2026-12-21", end: "2026-12-27" },
  { start: "2026-12-30", end: "2026-12-31" },
  // January 2027
  { start: "2027-01-01", end: "2027-01-01" },
];

// Check if a date is unavailable
export function isDateUnavailable(dateStr: string): boolean {
  const date = new Date(dateStr);
  
  return unavailableDateRanges.some(range => {
    const start = new Date(range.start);
    const end = new Date(range.end);
    return date >= start && date <= end;
  });
}

// Get all unavailable dates as an array of date strings
export function getUnavailableDates(): string[] {
  const dates: string[] = [];
  
  unavailableDateRanges.forEach(range => {
    const start = new Date(range.start);
    const end = new Date(range.end);
    const current = new Date(start);
    
    while (current <= end) {
      dates.push(current.toISOString().split('T')[0]);
      current.setDate(current.getDate() + 1);
    }
  });
  
  return dates;
}

// Check if a date range overlaps with any unavailable dates
export function hasUnavailableDatesInRange(checkIn: string, checkOut: string): boolean {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const current = new Date(start);
  
  while (current < end) {
    if (isDateUnavailable(current.toISOString().split('T')[0])) {
      return true;
    }
    current.setDate(current.getDate() + 1);
  }
  
  return false;
}
