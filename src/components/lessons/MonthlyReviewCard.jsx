import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { CalendarCheck } from "lucide-react";
import { getMonthlyReview, saveMonthlyReview } from "../../api/monthlyReviews";
import { MONTHLY_QUESTIONS } from "../../content/journalLessons";
import { useLanguage } from "../../context/LanguageContext";

const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

function lastMonths(n) {
  const now = new Date();
  return Array.from({ length: n }, (_, i) => new Date(now.getFullYear(), now.getMonth() - i, 1));
}

/** Four questions to answer once a month; the answers are saved per user. */
export default function MonthlyReviewCard() {
  const { t, locale } = useLanguage();
  const { hash } = useLocation();
  const ref = useRef(null);
  const [months] = useState(() => lastMonths(12));
  const [month, setMonth] = useState(() => monthKey(months[0]));

  useEffect(() => {
    if (hash === "#revision-mensual") ref.current?.scrollIntoView();
  }, [hash]);

  return (
    <section ref={ref} id="revision-mensual" className="app-card app-monthly">
      <div className="app-card-head">
        <h3 className="app-card-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <CalendarCheck size={18} style={{ color: "var(--app-accent)" }} /> {t("Revisión mensual")}
        </h3>
        <select className="app-select" style={{ width: "auto" }} aria-label={t("Mes")} value={month} onChange={(e) => setMonth(e.target.value)}>
          {months.map((d) => (
            <option key={monthKey(d)} value={monthKey(d)}>{d.toLocaleDateString(locale, { month: "long", year: "numeric" })}</option>
          ))}
        </select>
      </div>
      <MonthForm key={month} month={month} />
    </section>
  );
}

function MonthForm({ month }) {
  const { t } = useLanguage();
  const [answers, setAnswers] = useState(null); // null = not loaded
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    getMonthlyReview(month)
      .then((data) => alive && setAnswers(data?.answers || {}))
      .catch(() => alive && setError("No se pudo cargar la revisión de este mes."));
    return () => { alive = false; };
  }, [month]);

  const save = async (e) => {
    e.preventDefault();
    setStatus("saving");
    setError("");
    try {
      await saveMonthlyReview(month, answers);
      setStatus("saved");
    } catch {
      setStatus("");
      setError("No se pudo guardar. Tus respuestas siguen acá: probá de nuevo.");
    }
  };

  if (!answers) return <p className="app-small" role={error ? "alert" : undefined}>{t(error || "Cargando…")}</p>;

  return (
    <form onSubmit={save}>
      {MONTHLY_QUESTIONS.map((q) => (
        <label key={q.key}>
          <span>{t(q.text)}</span>
          <textarea
            className="app-input"
            rows={3}
            maxLength={2000}
            value={answers[q.key] || ""}
            disabled={status === "saving"}
            onChange={(e) => {
              setAnswers({ ...answers, [q.key]: e.target.value });
              setStatus("");
            }}
          />
        </label>
      ))}
      <div className="app-monthly-foot">
        <button type="submit" className="app-btn app-btn-primary" disabled={status === "saving"}>
          {t(status === "saving" ? "Guardando…" : "Guardar revisión")}
        </button>
        <span className="app-small" role="status">{status === "saved" ? t("Revisión guardada") : ""}</span>
        {error && <span className="app-small app-loss" role="alert">{t(error)}</span>}
      </div>
    </form>
  );
}
