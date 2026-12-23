import { Link } from "react-router-dom";
import { ArrowRight, HeartPulse, Library } from "lucide-react";
import LessonCards from "../components/lessons/LessonCards";
import PreTradeChecklist from "../components/lessons/PreTradeChecklist";
import { useLanguage } from "../context/LanguageContext";

/** Lessons to read before the Dashboard (see WelcomeGate). */
export default function Welcome({ onContinue }) {
  const { t } = useLanguage();
  return (
    <div className="app-page app-stack">
      <div className="app-head">
        <div>
          <h1>{t("Antes de operar")}</h1>
          <div className="sub">{t("Leé tus reglas y después entrá al Dashboard.")}</div>
        </div>
      </div>

      <LessonCards />
      <PreTradeChecklist />

      <div className="app-welcome-actions">
        <button type="button" className="app-btn app-btn-primary" onClick={onContinue}>
          {t("Ir al Dashboard")} <ArrowRight size={16} />
        </button>
        <Link to="/emotional-analysis#revision-mensual" className="app-btn">
          <HeartPulse size={16} /> {t("Revisión mensual")}
        </Link>
        <Link to="/reference" className="app-btn">
          <Library size={16} /> {t("Material de referencia")}
        </Link>
      </div>
    </div>
  );
}
