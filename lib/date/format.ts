/**
 * Formats a date for display in a specific IANA timezone (locale-aware).
 */
export function formatDateInTimezone(
  date: Date,
  timeZone: string,
  locale: string,
): string {
  return new Intl.DateTimeFormat(locale, {
    timeZone,
    weekday: "long",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
