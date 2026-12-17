/**
 * Trade dates are stored as naive "YYYY-MM-DDTHH:mm" strings in New York time.
 * These helpers never convert them through UTC, so a trade at 21:07 NY stays
 * on its own day whatever the browser's time zone is.
 */

const pad = (n) => String(n).padStart(2, "0");

/** "YYYY-MM-DD" of a trade date string, or of a Date (its calendar day). */
export function tradeDay(value) {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  const d = value instanceof Date ? value : new Date(value);
  if (isNaN(d)) return "";
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Current New York time as "YYYY-MM-DDTHH:mm", for datetime-local inputs. */
export function nowNewYork() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", hourCycle: "h23",
      year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
    }).formatToParts(new Date()).map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
