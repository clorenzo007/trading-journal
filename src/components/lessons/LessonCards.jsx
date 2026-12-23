import { ShieldCheck, Brain } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { localizeContent } from "../../utils/localizedContent";
import { LESSON_CARDS } from "../../content/journalLessons";

const ICONS = { reglas: ShieldCheck, mentalidad: Brain };

/** The two lesson cards: non-negotiable rules and mindset. */
export default function LessonCards() {
  const { lang } = useLanguage();
  return (
    <div className="app-lessons">
      {LESSON_CARDS.map((raw) => {
        const card = localizeContent(raw, lang);
        const Icon = ICONS[card.id];
        return (
          <section key={card.id} id={card.id} className={`app-card app-lesson app-lesson-${card.id}`}>
            <h2>
              <Icon size={28} aria-hidden="true" /> {card.title}
            </h2>
            <ol>
              {card.items.map((item, i) => (
                <li key={item} className={card.highlight.includes(i) ? "key" : undefined}>{item}</li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
