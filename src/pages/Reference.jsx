import { BookOpen, Globe, ExternalLink } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

/**
 * Material de referencia: libros recomendados y sitios de interés.
 * Contenido estático; para sumar un libro o un sitio, agregalo a las listas de abajo.
 */
const BOOKS = [
  { title: "Hábitos Atómicos", author: "James Clear" },
  { title: "Trading al Día", author: "Francisca Serrano Ruiz" },
  { title: "El poder del ahora", author: "Eckhart Tolle" },
  { title: "El monje que vendió su Ferrari", author: "Robin Sharma" },
  { title: "Despierta tu Héroe Interior", author: "Víctor Hugo Manzanilla" },
  { title: "Piense y hágase Rico", author: "Napoleon Hill" },
  { title: "Deja de ser tú", author: "Joe Dispenza" },
];

const SITES = [
  {
    name: "Forex Factory",
    description: "Calendario económico",
    url: "https://www.forexfactory.com/calendar",
  },
  {
    name: "Myfxbook",
    description: "Calculadora del tamaño de la posición",
    url: "https://www.myfxbook.com/es/forex-calculators/position-size",
  },
];

export default function Reference() {
  const { t } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-300">
      <h1 className="text-2xl font-bold text-white mb-1">{t("Material de referencia")}</h1>
      <p className="text-zinc-400 text-sm mb-8">{t("Libros y sitios de interés para el trading.")}</p>

      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
          <BookOpen size={18} className="text-indigo-400" />
          {t("Libros")}
        </h2>
        <ul className="space-y-2 list-none p-0 m-0">
          {BOOKS.map((book) => (
            <li
              key={book.title}
              className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3"
            >
              <span className="block text-sm font-medium text-zinc-100">{book.title}</span>
              <span className="block text-xs text-zinc-400">{book.author}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
          <Globe size={18} className="text-indigo-400" />
          {t("Sitios de interés")}
        </h2>
        <ul className="space-y-2 list-none p-0 m-0">
          {SITES.map((site) => (
            <li key={site.url}>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 bg-zinc-900 border border-zinc-800 hover:border-indigo-500 transition-colors rounded-xl px-4 py-3 no-underline"
              >
                <span>
                  <span className="block text-sm font-medium text-zinc-100">{site.name}</span>
                  <span className="block text-xs text-zinc-400">{t(site.description)}</span>
                </span>
                <ExternalLink size={16} className="shrink-0 text-zinc-500" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
