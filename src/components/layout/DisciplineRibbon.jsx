import { useLanguage } from "../../context/LanguageContext";

const WORDS = ["PLAN", "EXECUTE", "RECORD", "REVIEW", "ADJUST", "REPEAT"];

// Each half must be wider than the screen so the loop never shows a gap.
const REPEATS_PER_HALF = 4;

/**
 * Fixed ribbon at the top of every page that scrolls the trading routine forever.
 * Two identical halves move left by exactly one half, so the loop is seamless.
 */
export default function DisciplineRibbon() {
  const { t } = useLanguage();
  const words = WORDS.map((word, i) => `${i + 1}. ${t(word)}`);
  const half = Array.from({ length: REPEATS_PER_HALF }, () => words).flat();
  return (
    <div className="app-ribbon" role="img" aria-label={words.join(", ")}>
      <div className="app-ribbon-track" aria-hidden="true">
        {[0, 1].map((h) => (
          <div className="app-ribbon-half" key={h}>
            {half.map((word, i) => (
              <span key={i}>{word}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
