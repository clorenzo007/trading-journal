import { api } from "./api";

// =======================
// NO-TRADE DAYS (scoped to the active account via x-account-id)
// =======================

export function getNoTradeDays() {
  return api("/no-trade-days");
}

export function createNoTradeDay(data) {
  return api("/no-trade-days", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateNoTradeDay(id, data) {
  return api(`/no-trade-days/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteNoTradeDay(id) {
  return api(`/no-trade-days/${id}`, { method: "DELETE" });
}

// Screenshots (optional)
export function uploadNoTradeDayImages(id, files) {
  const fd = new FormData();
  files.forEach((f) => fd.append("images", f));
  return api(`/no-trade-days/${id}/images`, { method: "POST", body: fd });
}

export function deleteNoTradeDayImage(id, publicId) {
  return api(`/no-trade-days/${id}/images?public_id=${encodeURIComponent(publicId)}`, {
    method: "DELETE",
  });
}
