import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Zap } from "lucide-react";
import { createTrade } from "../api/trades";
import { useAccount } from "../context/AccountContext";
import { useLanguage } from "../context/LanguageContext";
import { nowNewYork } from "../utils/tradeTime";

// What the full wizard asks for and this form skips: left as "A completar" so the
// trade shows up in the dashboard's "trades to complete" card.
const TO_COMPLETE = "A completar";

const num = (v) => (v === "" || v === null || v === undefined ? null : Number(v));

/**
 * Quick entry: one screen with the numbers of the trade, to log it right away.
 * Setup, bias and psychology are completed later from the dashboard.
 */
export default function QuickTrade() {
  const navigate = useNavigate();
  const { activeAccount } = useAccount();
  const { t } = useLanguage();
  const now = nowNewYork();
  const [f, setF] = useState({
    symbol: "MNQ", direction: "Long", entry_date: now, entry_price: "", position_size: "",
    stop_loss: "", take_profit: "", exit_date: now, exit_price: "", profit_loss: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const pl = num(f.profit_loss);
  const valid =
    f.symbol.trim() && f.entry_date && num(f.entry_price) > 0 && num(f.position_size) > 0 && f.exit_date && num(f.exit_price) > 0 && pl !== null && !isNaN(pl);

  async function save(e) {
    e.preventDefault();
    if (!valid || saving) return;
    setSaving(true);
    setError(null);
    try {
      const sl = num(f.stop_loss);
      const entry = num(f.entry_price);
      const size = num(f.position_size);
      const created = await createTrade({
        symbol: f.symbol.trim().toUpperCase(),
        direction: f.direction,
        entry_date: f.entry_date,
        entry_price: entry,
        position_size: size,
        stop_loss: sl > 0 ? sl : 0,
        take_profit: num(f.take_profit) > 0 ? num(f.take_profit) : undefined,
        risk_percent: 0,
        exit_date: f.exit_date,
        exit_price: num(f.exit_price),
        profit_loss: pl,
        outcome: pl > 0.01 ? "Win" : pl < -0.01 ? "Loss" : "Break-even",
        strategy_type: TO_COMPLETE,
        pattern: TO_COMPLETE,
        emotional_state_pre: TO_COMPLETE,
        reason_for_entry: TO_COMPLETE,
        source: "quick",
      });
      navigate(created?._id ? `/trades/${created._id}` : "/dashboard", { state: { skipWelcome: true } });
    } catch (err) {
      setError(t(err.message || "No se pudo guardar el trade"));
      setSaving(false);
    }
  }

  const field = (key, label, props = {}) => (
    <label className="block">
      <span className="app-label block mb-1">{t(label)}</span>
      <input className="app-input w-full" value={f[key]} onChange={set(key)} {...props} />
    </label>
  );

  return (
    <div className="app-page" style={{ maxWidth: 720 }}>
      <div className="app-head">
        <div>
          <h1 style={{ display: "flex", alignItems: "center", gap: 8 }}><Zap size={22} /> {t("Carga rápida")}</h1>
          <div className="sub" style={{ textTransform: "none" }}>
            {t("Solo los números del trade. El setup, el sesgo y la psicología los completás después desde el dashboard.")}
            {activeAccount && <> · {activeAccount.name}</>}
          </div>
        </div>
      </div>

      <form onSubmit={save} className="app-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="grid grid-cols-2 gap-3">
          {field("symbol", "Símbolo", { required: true, autoCapitalize: "characters" })}
          <div>
            <span className="app-label block mb-1">{t("Lado")}</span>
            <div className="grid grid-cols-2 gap-2">
              {["Long", "Short"].map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={f.direction === d}
                  onClick={() => setF({ ...f, direction: d })}
                  className={`app-btn ${f.direction === d ? "app-btn-primary" : ""}`}
                  style={{ justifyContent: "center" }}
                >
                  {t(d)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {field("entry_date", "Entrada (hora NY)", { type: "datetime-local", required: true })}
          {field("entry_price", "Precio de entrada", { type: "number", step: "any", inputMode: "decimal", required: true })}
          {field("position_size", "Contratos", { type: "number", step: "any", min: "0", inputMode: "decimal", required: true })}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {field("stop_loss", "Stop loss (opcional)", { type: "number", step: "any", inputMode: "decimal" })}
          {field("take_profit", "Take profit (opcional)", { type: "number", step: "any", inputMode: "decimal" })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {field("exit_date", "Salida (hora NY)", { type: "datetime-local", required: true })}
          {field("exit_price", "Precio de salida", { type: "number", step: "any", inputMode: "decimal", required: true })}
          {field("profit_loss", "Resultado neto (USD)", { type: "number", step: "any", inputMode: "decimal", required: true, placeholder: "-250 / 480" })}
        </div>

        {error && <div style={{ color: "var(--app-loss)" }}>{error}</div>}

        <div className="flex justify-between items-center gap-3 flex-wrap">
          <Link to="/new-trade" className="app-small">{t("Prefiero el formulario completo")}</Link>
          <button type="submit" className="app-btn app-btn-primary" disabled={!valid || saving}>
            {saving ? t("Guardando...") : t("Guardar trade")}
          </button>
        </div>
      </form>
    </div>
  );
}
