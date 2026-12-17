import { useCallback, useEffect, useState } from "react";
import { Plus, Edit2, Trash2, ArrowUp, ArrowDown, FileText, ExternalLink, ImageIcon, Download } from "lucide-react";
import Modal from "../ui/Modal";
import ConfirmModal from "../ui/ConfirmModal";
import { useLanguage } from "../../context/LanguageContext";
import EnglishVersionFields from "../common/EnglishVersionFields";
import { englishFormState, englishPayload } from "../../utils/localizedContent";
import {
  getReferences,
  createReference,
  updateReference,
  deleteReference,
  updateReferencesOrder,
  seedReferences,
} from "../../api/references";

const MAX_FILE_MB = 10;

/** Textos que cambian según la categoría. */
const COPY = {
  book: { author: "Autor", add: "Agregar libro", hasDefaults: true },
  site: { author: null, add: "Agregar sitio", hasDefaults: true },
  media: { author: "Canal o plataforma", add: "Agregar podcast o video", hasDefaults: false },
};

/**
 * CRUD de una categoría del material de referencia (sólo administradores).
 * Props: category ("book" | "site" | "media"), notify(message, type).
 */
export default function ReferenceManager({ category, notify }) {
  const { t } = useLanguage();
  const copy = COPY[category];
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | {} (nuevo) | item
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setItems(await getReferences(category));
    } catch (err) {
      notify(t(err.message), "error");
    } finally {
      setLoading(false);
    }
  }, [category, notify, t]);

  useEffect(() => {
    load();
  }, [load]);

  const move = async (index, delta) => {
    const next = [...items];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
    try {
      await updateReferencesOrder(next.map((item, i) => ({ id: item._id, order: i })));
    } catch (err) {
      notify(t(err.message), "error");
      load();
    }
  };

  const confirmDelete = async () => {
    const item = toDelete;
    setToDelete(null);
    try {
      await deleteReference(item._id);
      notify(t("Deleted"));
      load();
    } catch (err) {
      notify(t(err.message), "error");
    }
  };

  const loadDefaults = async () => {
    setBusy(true);
    try {
      await seedReferences(category);
      notify(t("Added successfully"));
      load();
    } catch (err) {
      notify(t(err.message), "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="text-xs font-semibold text-zinc-500">{t("{n} items", { n: items.length })}</span>
        <button
          type="button"
          onClick={() => setEditing({})}
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl font-semibold text-sm transition-colors"
        >
          <Plus size={16} />
          {t(copy.add)}
        </button>
      </div>

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-zinc-800/40 animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center text-sm text-zinc-500 border border-dashed border-zinc-800 rounded-xl px-4 py-8">
          <p className="m-0 mb-3">{t("Todavía no hay nada cargado en esta sección.")}</p>
          {copy.hasDefaults && (
            <button
              type="button"
              disabled={busy}
              onClick={loadDefaults}
              className="inline-flex items-center gap-2 text-sm text-zinc-200 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 rounded-xl px-4 py-2 transition-colors"
            >
              <Download size={15} />
              {t("Cargar los que estaban en el journal")}
            </button>
          )}
        </div>
      ) : (
        <ul className="space-y-2 p-0 m-0">
          {items.map((item, index) => (
            <li
              key={item._id}
              className="flex items-center gap-3 bg-zinc-950 border-[1px] border-zinc-800 rounded-xl px-3 py-2.5 hover:border-zinc-700 transition-colors"
            >
              <div className="w-10 h-14 rounded-md bg-zinc-800/60 overflow-hidden shrink-0 flex items-center justify-center">
                {item.cover?.url ? (
                  <img src={item.cover.url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon size={16} className="text-zinc-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <span className="block text-sm font-medium text-zinc-100 truncate">{item.title}</span>
                <span className="block text-xs text-zinc-500 truncate">
                  {[item.author, item.description].filter(Boolean).join(" · ") || "—"}
                </span>
                <span className="flex gap-3 mt-1 text-[11px] text-zinc-500">
                  {item.file?.url && (
                    <a href={item.file.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-zinc-400 hover:text-white">
                      <FileText size={12} /> {item.file.name || "PDF"}
                    </a>
                  )}
                  {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-zinc-400 hover:text-white truncate">
                      <ExternalLink size={12} /> {t("Link")}
                    </a>
                  )}
                </span>
              </div>
              <Btn label={t("Subir")} onClick={() => move(index, -1)} disabled={index === 0}>
                <ArrowUp size={15} />
              </Btn>
              <Btn label={t("Bajar")} onClick={() => move(index, 1)} disabled={index === items.length - 1}>
                <ArrowDown size={15} />
              </Btn>
              <Btn label={t("Edit")} onClick={() => setEditing(item)}>
                <Edit2 size={15} />
              </Btn>
              <Btn label={t("Delete")} onClick={() => setToDelete(item)} className="hover:text-rose-400 hover:bg-rose-500/10">
                <Trash2 size={15} />
              </Btn>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <ReferenceForm
          category={category}
          item={editing._id ? editing : null}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            notify(t("Changes saved"));
            load();
          }}
          notify={notify}
        />
      )}

      <ConfirmModal
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        title={t("Delete item?")}
        message={toDelete ? `“${toDelete.title}”` : ""}
      />
    </div>
  );
}

function ReferenceForm({ category, item, onClose, onSaved, notify }) {
  const { t } = useLanguage();
  const copy = COPY[category];
  const [form, setForm] = useState({
    title: item?.title || "",
    author: item?.author || "",
    description: item?.description || "",
    url: item?.url || "",
  });
  const [en, setEn] = useState(englishFormState(item, ["title", "author", "description"]));
  const [cover, setCover] = useState(null);
  const [file, setFile] = useState(null);
  const [removeCover, setRemoveCover] = useState(false);
  const [removeFile, setRemoveFile] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const pickFile = (setter) => (e) => {
    const f = e.target.files?.[0] || null;
    if (f && f.size > MAX_FILE_MB * 1024 * 1024) {
      setError(t("El archivo supera los {n} MB.", { n: MAX_FILE_MB }));
      e.target.value = "";
      return;
    }
    setError(null);
    setter(f);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError(t("Title is required"));
    if (form.url && !/^https?:\/\//i.test(form.url.trim())) {
      return setError(t("The link must start with http:// or https://"));
    }
    const data = new FormData();
    data.append("category", category);
    Object.entries(form).forEach(([k, v]) => data.append(k, v.trim()));
    data.append("en", JSON.stringify(englishPayload(en)));
    if (cover) data.append("cover", cover);
    if (file) data.append("file", file);
    if (removeCover && !cover) data.append("removeCover", "true");
    if (removeFile && !file) data.append("removeFile", "true");

    setSaving(true);
    try {
      if (item) await updateReference(item._id, data);
      else await createReference(data);
      onSaved();
    } catch (err) {
      setError(t(err.message));
      notify(t(err.message), "error");
    } finally {
      setSaving(false);
    }
  };

  const input =
    "w-full bg-zinc-950 border-[1px] border-zinc-800 rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-indigo-500 transition-colors";
  const label = "block text-xs font-semibold text-zinc-400 mb-1";

  return (
    <Modal open onClose={onClose}>
      <form onSubmit={submit} className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
        <h2 className="text-lg font-bold text-white m-0 mb-2">{item ? t("Editar") : t(copy.add)}</h2>

        <div>
          <label className={label}>{t("Título")} *</label>
          <input className={input} value={form.title} onChange={set("title")} autoFocus />
        </div>

        {copy.author && (
          <div>
            <label className={label}>{t(copy.author)}</label>
            <input className={input} value={form.author} onChange={set("author")} />
          </div>
        )}

        <div>
          <label className={label}>{t("Descripción")}</label>
          <textarea rows={2} className={`${input} resize-y`} value={form.description} onChange={set("description")} />
        </div>

        <EnglishVersionFields
          fields={[
            { key: "title", label: "Title", hint: "Official English title, if there is one" },
            ...(copy.author ? [{ key: "author", label: copy.author }] : []),
            { key: "description", label: "Description", multiline: true, rows: 2 },
          ]}
          value={en}
          onChange={setEn}
        />

        <div>
          <label className={label}>{t("Link para abrirlo")}</label>
          <input className={input} value={form.url} onChange={set("url")} placeholder="https://..." inputMode="url" />
        </div>

        <FileField
          label={category === "book" ? t("Portada") : t("Imagen (opcional)")}
          accept="image/*"
          current={item?.cover?.url ? t("Ya tiene imagen") : null}
          onChange={pickFile(setCover)}
          remove={removeCover}
          onRemove={setRemoveCover}
        />

        {category === "book" && (
          <FileField
            label={t("Archivo del libro (PDF o EPUB)")}
            accept=".pdf,.epub,application/pdf,application/epub+zip"
            current={item?.file?.url ? item.file.name || "PDF" : null}
            onChange={pickFile(setFile)}
            remove={removeFile}
            onRemove={setRemoveFile}
          />
        )}

        <p className="text-[11px] text-zinc-500 m-0">{t("Máximo {n} MB por archivo.", { n: MAX_FILE_MB })}</p>

        {error && <p className="text-sm text-rose-400 m-0">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-zinc-800/80 rounded-xl py-2.5 hover:bg-zinc-700 transition-colors font-semibold text-sm text-zinc-300"
          >
            {t("Cancelar")}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 rounded-xl py-2.5 transition-colors font-semibold text-sm text-white"
          >
            {saving ? t("Guardando...") : t("Guardar")}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function FileField({ label, accept, current, onChange, remove, onRemove }) {
  const { t } = useLanguage();
  return (
    <div>
      <label className="block text-xs font-semibold text-zinc-400 mb-1">{label}</label>
      {current && (
        <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 mb-1">
          <span className="truncate">{t("Actual")}: {current}</span>
          <label className="inline-flex items-center gap-1.5 shrink-0 cursor-pointer">
            <input type="checkbox" checked={remove} onChange={(e) => onRemove(e.target.checked)} />
            {t("Quitar")}
          </label>
        </div>
      )}
      <input
        type="file"
        accept={accept}
        onChange={onChange}
        className="block w-full text-xs text-zinc-400 file:mr-3 file:rounded-lg file:border-0 file:bg-zinc-800 file:px-3 file:py-1.5 file:text-zinc-200 hover:file:bg-zinc-700"
      />
    </div>
  );
}

function Btn({ label, onClick, children, className = "", disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      className={`p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors shrink-0 disabled:opacity-30 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}
