import { site } from "./site";

/** Formats a whole-number price, e.g. 180 -> "$180". */
export function formatPrice(amount: number): string {
  // "en-US" writes US dollars as "$180" rather than "US$180".
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: site.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** "1 day" or "3 days". */
export function formatDays(days: number): string {
  return days === 1 ? "1 day" : `${days} days`;
}

/** Formats an ISO timestamp in Freetown time, e.g. "17 Dec 2026, 16:20". */
export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-GB", {
    timeZone: "Africa/Freetown",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Formats a "YYYY-MM-DD" date, e.g. "3 Feb 2027". */
export function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
