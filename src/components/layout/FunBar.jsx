import { useEffect, useState } from "react";
import { FUN_ITEMS } from "../../content/funBar";
import { useLanguage } from "../../context/LanguageContext";

const SHOW_MS = 14000;
const ANSWER_MS = 7000;

function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// A riddle waiting for its answer shows it; anything else moves to the next item.
const nextView = (waiting) => (v) =>
  waiting ? { ...v, answered: true } : { index: v.index + 1, answered: false };

/**
 * Jokes, riddles and phrases that rotate in the middle of the status bar.
 * Hovering or focusing pauses it; a click reveals the answer or moves on.
 */
export default function FunBar() {
  const { lang, t } = useLanguage();
  const [items] = useState(() => shuffled(FUN_ITEMS));
  const [{ index, answered }, setView] = useState({ index: 0, answered: false });
  const [paused, setPaused] = useState(false);

  const item = items[index % items.length];
  const waiting = Boolean(item.answer) && !answered;

  const advance = () => setView(nextView(waiting));

  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => setView(nextView(waiting)), item.answer ? ANSWER_MS : SHOW_MS);
    return () => clearTimeout(id);
  }, [index, waiting, paused, item]);

  return (
    <button
      type="button"
      className="app-fun"
      title={t("Clic para ver otra")}
      onClick={advance}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span key={index} className="app-fun-item">
        <span className={`app-fun-icon app-fun-${item.move}`} aria-hidden="true">{item.icon}</span>
        <span className="app-fun-text">{item[lang] || item.es}</span>
        {answered && <strong className="app-fun-answer">{item.answer[lang] || item.answer.es}</strong>}
      </span>
    </button>
  );
}
