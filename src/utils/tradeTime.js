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

/**
 * Formats a stored trade date ("YYYY-MM-DDTHH:mm", NY time) for display,
 * e.g. "15/12/2026, 10:44" (es) or "12/15/2026, 10:44 AM" (en). The wall-clock
 * value is shown as stored, never shifted to the browser's zone.
 */
export function formatTradeDate(value, locale, { year = true } = {}) {
  if (!value) return "—";
  const m = String(value).match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);
  if (!m) return String(value);
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)));
  return d.toLocaleString(locale, {
    timeZone: "UTC",
    day: "2-digit", month: "2-digit", ...(year && { year: "numeric" }),
    ...(m[4] !== undefined && { hour: "2-digit", minute: "2-digit" }),
  });
}
