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
          <section key={card.id} id={card.id} className="app-card app-lesson">
            <h2>
              <Icon size={22} aria-hidden="true" /> {card.title}
            </h2>
            <ol>
              {card.items.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
