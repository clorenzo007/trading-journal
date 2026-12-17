/**
 * Shared content (concepts, setups, reference material) is written in Spanish
 * and may carry an English version in `en`. With the app in English, each
 * field shows its English text when there is one; otherwise the original.
 * Images and files are never translated.
 */
export function localizeContent(doc, lang) {
  if (!doc || lang !== "en" || !doc.en) return doc;
  const out = { ...doc };
  for (const [k, v] of Object.entries(doc.en)) {
    if (Array.isArray(v) ? v.length > 0 : typeof v === "string" && v.trim()) out[k] = v;
  }
  return out;
}

/** Form state for the English fields of a document. */
export function englishFormState(doc, fields) {
  const en = doc?.en || {};
  return Object.fromEntries(fields.map((f) => [f, Array.isArray(en[f]) ? en[f].join("\n") : en[f] || ""]));
}

/** Form state -> `en` payload (list fields come one item per line). */
export function englishPayload(state, listFields = []) {
  return Object.fromEntries(
    Object.entries(state).map(([k, v]) => [
      k,
      listFields.includes(k) ? String(v || "").split("\n").map((s) => s.trim()).filter(Boolean) : String(v || "").trim(),
    ]),
  );
}
