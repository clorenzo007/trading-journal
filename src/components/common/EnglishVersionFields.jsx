import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Collapsible "English version" block for forms of shared content.
 * `fields` = [{ key, label, multiline?, rows?, hint? }]; `value`/`onChange` hold the strings.
 */
export default function EnglishVersionFields({ fields, value, onChange }) {
  const { t } = useLanguage();
  const filled = fields.some((f) => String(value[f.key] || "").trim());
  const [open, setOpen] = useState(filled);
  const input = "w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-white outline-none focus:border-indigo-500 transition-colors";

  return (
    <div className="border border-zinc-800 rounded-xl">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex justify-between items-center px-4 py-3 text-sm font-medium text-zinc-300"
      >
        <span>
          {t("Versión en inglés")}
          <span className="ml-2 text-xs text-zinc-500">{t("se muestra con la app en inglés")}</span>
        </span>
        <span className="text-zinc-500">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-4">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-zinc-400 mb-2">{t(f.label)}</label>
              {f.multiline ? (
                <textarea rows={f.rows || 3} className={input} value={value[f.key] || ""} onChange={(e) => onChange({ ...value, [f.key]: e.target.value })} />
              ) : (
                <input className={input} value={value[f.key] || ""} onChange={(e) => onChange({ ...value, [f.key]: e.target.value })} />
              )}
              {f.hint && <p className="text-xs text-zinc-500 mt-1">{t(f.hint)}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
