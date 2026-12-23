import { api } from "./api";

// Monthly review answers (per user). `month` is "YYYY-MM".

export function getMonthlyReview(month) {
  return api(`/monthly-reviews/${month}`);
}

export function saveMonthlyReview(month, answers) {
  return api(`/monthly-reviews/${month}`, { method: "PUT", body: JSON.stringify({ answers }) });
}
