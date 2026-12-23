import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Globe, PlayCircle, ExternalLink, FileText, Settings2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { localizeContent } from "../utils/localizedContent";
import { useAuth } from "../context/AuthContext";
import { withLessonsVideo } from "../content/journalLessons";
import { getReferences, REFERENCE_CATEGORIES } from "../api/references";

const ICONS = { book: BookOpen, site: Globe, media: PlayCircle };

/**
 * Material de referencia: libros, sitios de interés y podcasts/videos.
 * El contenido se administra desde Setup (sólo administradores).
 */
export default function Reference() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;
    getReferences()
      .then((data) => alive && setItems(data))
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">{t("Material de referencia")}</h1>
          <p className="text-zinc-400 text-sm m-0">{t("Libros, sitios y videos de interés para el trading.")}</p>
        </div>
        {isAdmin && (
          <Link
            to="/setup?section=ref_book"
            className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-800 hover:border-indigo-500 rounded-xl px-3 py-2 no-underline transition-colors"
          >
            <Settings2 size={15} />
            {t("Administrar")}
          </Link>
        )}
      </div>

      {error && <p className="text-rose-400 text-sm">{t(error)}</p>}

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="aspect-[2/3] rounded-xl bg-zinc-800/40 animate-pulse" />
          ))}
        </div>
      ) : (
        REFERENCE_CATEGORIES.map((cat) => {
          const list = withLessonsVideo(items).filter((i) => i.category === cat.id);
          const Icon = ICONS[cat.id];
          return (
            <section key={cat.id} className="mb-10">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
                <Icon size={18} className="text-indigo-400" />
                {t(cat.label)}
              </h2>
              {list.length === 0 ? (
                <p className="text-sm text-zinc-500 bg-zinc-900 border border-dashed border-zinc-800 rounded-xl px-4 py-3 m-0">
                  {t("Todavía no hay nada cargado en esta sección.")}
                </p>
              ) : cat.id === "book" ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {list.map((item) => (
                    <BookCard key={item._id} item={item} />
                  ))}
                </div>
              ) : (
                <ul className="space-y-2 list-none p-0 m-0">
                  {list.map((item) => (
                    <LinkRow key={item._id} item={item} />
                  ))}
                </ul>
              )}
            </section>
          );
        })
      )}
    </div>
  );
}

function BookCard({ item: original }) {
  const { t, lang } = useLanguage();
  const item = localizeContent(original, lang);
  return (
    <div className="flex flex-col bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      <div className="aspect-[2/3] bg-zinc-800/60 flex items-center justify-center">
        {item.cover?.url ? (
          <img src={item.cover.url} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <BookOpen size={36} className="text-zinc-600" />
        )}
      </div>
      <div className="flex flex-col flex-1 p-3 gap-2">
        <div>
          <span className="block text-sm font-semibold text-zinc-100 leading-snug">{item.title}</span>
          {item.author && <span className="block text-xs text-zinc-400 mt-0.5">{item.author}</span>}
        </div>
        {item.description && <p className="text-xs text-zinc-500 m-0">{item.description}</p>}
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          {item.file?.url && (
            <OpenButton href={item.file.url} icon={FileText}>
              {t("Abrir PDF")}
            </OpenButton>
          )}
          {item.url && (
            <OpenButton href={item.url} icon={ExternalLink}>
              {t("Abrir link")}
            </OpenButton>
          )}
          {!item.file?.url && !item.url && (
            <span className="text-[11px] text-zinc-500">{t("Sin archivo ni link")}</span>
          )}
        </div>
      </div>
    </div>
  );
}

function LinkRow({ item: original }) {
  const { lang } = useLanguage();
  const item = localizeContent(original, lang);
  const href = item.url || item.file?.url;
  const content = (
    <>
      {item.cover?.url && (
        <img src={item.cover.url} alt="" className="w-20 h-12 object-cover rounded-lg shrink-0" loading="lazy" />
      )}
      <span className="flex-1 min-w-0">
        <span className="block text-sm font-medium text-zinc-100">{item.title}</span>
        {(item.author || item.description) && (
          <span className="block text-xs text-zinc-400">
            {[item.author, item.description].filter(Boolean).join(" · ")}
          </span>
        )}
      </span>
      {href && <ExternalLink size={16} className="shrink-0 text-zinc-500" />}
    </>
  );
  const cls =
    "flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 no-underline transition-colors";
  return (
    <li>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-indigo-500`}>
          {content}
        </a>
      ) : (
        <div className={cls}>{content}</div>
      )}
    </li>
  );
}

function OpenButton({ href, icon, children }) {
  const Icon = icon;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg px-2.5 py-1.5 no-underline transition-colors"
    >
      <Icon size={13} />
      {children}
    </a>
  );
}
