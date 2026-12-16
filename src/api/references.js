import { api } from "./api";

// ==========================
// MATERIAL DE REFERENCIA
// Lectura para todos; alta, edición y baja sólo para administradores.
// ==========================

/** Categorías, en el orden en que se muestran. */
export const REFERENCE_CATEGORIES = [
  { id: "book", label: "Libros" },
  { id: "site", label: "Sitios de interés" },
  { id: "media", label: "Podcasts/Videos inspiradores" },
];

export function getReferences(category) {
  return api(category ? `/references?category=${category}` : "/references");
}

/** `data` es un FormData (puede llevar los archivos "cover" y "file"). */
export function createReference(data) {
  return api("/references", { method: "POST", body: data });
}

export function updateReference(id, data) {
  return api(`/references/${id}`, { method: "PUT", body: data });
}

export function deleteReference(id) {
  return api(`/references/${id}`, { method: "DELETE" });
}

export function updateReferencesOrder(orders) {
  return api("/references/order", { method: "PUT", body: JSON.stringify({ orders }) });
}

export function seedReferences(category) {
  return api("/references/seed", { method: "POST", body: JSON.stringify({ category }) });
}
