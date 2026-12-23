import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

// The confirmation model, as questions to answer before touching buy or sell.
const CHECKS = [
  "¿Barrió un nivel marcado antes de la apertura (9:30 NY)?",
  "¿Está dentro de un FVG de 15m o más?",
  "¿Cerró una vela de 1m con el IFVG?",
  "¿Cerró una vela de 1m con el CISD?",
  "¿El stop va detrás de la manipulación y los contratos entran en el margen?",
];

/**
 * Pre-trade check. It starts empty on every visit on purpose: a tick from an
 * earlier trade must never count for the next one.
 */
export default function PreTradeChecklist() {
  const { t } = useLanguage();
  const [done, setDone] = useState(() => CHECKS.map(() => false));
  const count = done.filter(Boolean).length;
  const ready = count === CHECKS.length;

  const toggle = (i) => setDone((d) => d.map((v, j) => (j === i ? !v : v)));

  return (
    <section className={`app-card app-check${ready ? " ready" : ""}`} aria-label={t("Antes de entrar")}>
      <div className="app-check-head">
        <h2>{t("Antes de entrar")}</h2>
        <strong className="app-check-status" role="status">
          {ready ? t("Modelo completo") : t("No hay entrada")} · {count}/{CHECKS.length}
        </strong>
        <button type="button" className="app-btn" onClick={() => setDone(CHECKS.map(() => false))} disabled={count === 0}>
          <RotateCcw size={14} aria-hidden="true" /> {t("Empezar de nuevo")}
        </button>
      </div>
      <div className="app-check-list">
        {CHECKS.map((q, i) => (
          <label key={q}>
            <input type="checkbox" checked={done[i]} onChange={() => toggle(i)} />
            <span>{t(q)}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
