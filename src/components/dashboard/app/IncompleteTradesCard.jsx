import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { formatTradeDate } from "../../../utils/tradeTime";

const SHOWN = 5;

/**
 * "N trades to complete": trades missing setup, bias, stop or psychology.
 * Each row opens the trade in the wizard at the first step that is missing.
 */
export default function IncompleteTradesCard({ items }) {
  const { t, locale } = useLanguage();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false);
  if (!items.length) return null;

  const rows = all ? items : items.slice(0, SHOWN);
  return (
    <div className="app-card" style={{ borderColor: "var(--app-warn, #f59e0b)" }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, width: "100%" }}
        aria-expanded={open}
      >
        <AlertCircle size={18} style={{ color: "#f59e0b" }} />
        <span style={{ fontWeight: 700 }}>
          {items.length === 1 ? t("1 trade para completar") : t("{n} trades para completar", { n: items.length })}
        </span>
        <span className="app-small" style={{ marginLeft: 4 }}>
          {t("Sin estos datos, el R, la disciplina y el sesgo no se calculan bien.")}
        </span>
        <span style={{ marginLeft: "auto" }}>{open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</span>
      </button>

      {open && (
        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6 }}>
          {rows.map(({ trade, missing }) => (
            <button
              key={trade._id}
              type="button"
              className="app-btn"
              onClick={() => navigate(`/edit/${trade._id}?step=${missing[0].step}`)}
              style={{ justifyContent: "flex-start", gap: 10, flexWrap: "wrap", textAlign: "left" }}
            >
              <span style={{ fontWeight: 600, minWidth: 140 }}>{formatTradeDate(trade.entry_date, locale, { year: false })}</span>
              <span>{trade.symbol} {t(trade.direction || "")}</span>
              <span className="app-small" style={{ marginLeft: "auto" }}>
                {t("Falta")}: {missing.map((m) => t(m.label)).join(", ")}
              </span>
            </button>
          ))}
          {items.length > SHOWN && (
            <button type="button" className="app-btn" onClick={() => setAll((a) => !a)} style={{ alignSelf: "flex-start" }}>
              {all ? t("Ver menos") : t("Ver los {n} restantes", { n: items.length - SHOWN })}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
