/**
 * What a trade is still missing, for the "to complete" card on the dashboard.
 * Each gap names the wizard step where it is filled in, so the card can open
 * the trade right there (/edit/:id?step=N).
 */

// Placeholders left by quick or imported entries
const PLACEHOLDER = /^(|a completar|n\/a|-|—|.* import)$/i;
const empty = (v) => v === undefined || v === null || PLACEHOLDER.test(String(v).trim());

const CHECKS = [
  { key: "setup", label: "Estrategia y patrón", step: 0, missing: (t) => empty(t.strategy_type) || empty(t.pattern) },
  { key: "bias", label: "Sesgo del diario", step: 1, missing: (t) => empty(t.daily_bias) },
  { key: "stop", label: "Stop loss", step: 3, missing: (t) => !(Number(t.stop_loss) > 0) },
  { key: "psych", label: "Estado emocional", step: 5, missing: (t) => empty(t.emotional_state_pre) },
];

/** [{ key, label, step }] still missing in this trade (closed trades only). */
export function missingFields(trade) {
  if (!trade || !trade.exit_date) return [];
  return CHECKS.filter((c) => c.missing(trade)).map(({ key, label, step }) => ({ key, label, step }));
}

/** Trades with something missing, newest first, each with its gaps. */
export function incompleteTrades(trades) {
  return (trades || [])
    .map((t) => ({ trade: t, missing: missingFields(t) }))
    .filter((x) => x.missing.length > 0)
    .sort((a, b) => String(b.trade.entry_date || "").localeCompare(String(a.trade.entry_date || "")));
}
