import { useEffect, useRef, useState } from "react";
import FullscreenViewer from "../FullscreenViewer";
import {
  uploadEntryImage,
  uploadReviewImage,
  uploadContextImage,
  deleteEntryImage,
  deleteReviewImage,
  deleteContextImage,
} from "../../api/trades";
import { useLanguage } from "../../context/LanguageContext";

/**
 * The three screenshots of the trade sheet ("ficha"):
 * context (higher timeframe), entry and close.
 * `close` keeps the historical field name `reviewImage`.
 */
const IMAGE_SLOTS = [
  { key: "contextImage", fileKey: "_contextImageFile", label: "Contexto (HTF)", upload: uploadContextImage, remove: deleteContextImage },
  { key: "entryImage", fileKey: "_entryImageFile", label: "Entrada", upload: uploadEntryImage, remove: deleteEntryImage },
  { key: "reviewImage", fileKey: "_reviewImageFile", label: "Cierre", upload: uploadReviewImage, remove: deleteReviewImage },
];

const firstImage = (fileList) =>
  Array.from(fileList || []).find((f) => f.type?.startsWith("image/")) || null;

function ImageSlot({ slot, trade, busy, onFile, onDelete, onView, onHover }) {
  const { t } = useLanguage();
  const [dragOver, setDragOver] = useState(false);
  const img = trade[slot.key];

  const dropProps = {
    onDragOver: (e) => {
      e.preventDefault();
      setDragOver(true);
    },
    onDragLeave: () => setDragOver(false),
    onDrop: (e) => {
      e.preventDefault();
      setDragOver(false);
      const file = firstImage(e.dataTransfer?.files);
      if (file) onFile(slot, file);
    },
  };

  return (
    <div
      className="space-y-2"
      onMouseEnter={() => onHover(slot.key)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t(slot.label)}</div>
      {img?.url ? (
        <div className={`relative group rounded-xl ${dragOver ? "ring-2 ring-indigo-500" : ""}`} {...dropProps}>
          <img
            src={img.url}
            alt={t(slot.label)}
            className="w-full h-48 object-cover rounded-xl cursor-zoom-in border border-zinc-800"
            onClick={() => onView(img.url)}
          />
          <button
            type="button"
            onClick={() => onDelete(slot)}
            disabled={busy}
            className="absolute top-2 right-2 p-2 bg-rose-600 rounded-lg text-white text-xs shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {t("Eliminar")}
          </button>
        </div>
      ) : (
        <label
          {...dropProps}
          className={`h-48 border-2 border-dashed rounded-xl transition-colors d-flex flex-column align-items-center justify-content-center gap-1 cursor-pointer text-center px-3 ${
            dragOver ? "border-indigo-500 bg-indigo-500/10" : "border-zinc-800 hover:border-zinc-600"
          }`}
        >
          <span className="text-sm text-zinc-400">{busy ? t("Subiendo…") : t("Elegí una imagen")}</span>
          <span className="text-xs text-zinc-600">{t("Arrastrala, pegala con Ctrl+V o hacé clic")}</span>
          <input
            type="file"
            accept="image/*"
            className="d-none"
            disabled={busy}
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) onFile(slot, file);
            }}
          />
        </label>
      )}
    </div>
  );
}

/**
 * Wizard Step: Images (context, entry, close).
 */
export default function StepImages({ trade, setTrade, onNext, onBack }) {
  const [view, setView] = useState(null);
  const [busy, setBusy] = useState({});
  const { t } = useLanguage();
  const hovered = useRef(null);

  // Existing trade: upload right away. New trade: preview now, upload on save.
  const applyFile = async (slot, file) => {
    if (trade._id) {
      try {
        setBusy((b) => ({ ...b, [slot.key]: true }));
        const updated = await slot.upload(trade._id, file);
        setTrade({ [slot.key]: updated[slot.key] });
      } catch {
        alert(t("Error subiendo imagen"));
      } finally {
        setBusy((b) => ({ ...b, [slot.key]: false }));
      }
      return;
    }
    setTrade({ [slot.key]: { url: URL.createObjectURL(file) }, [slot.fileKey]: file });
  };

  const removeImage = async (slot) => {
    if (!trade._id) {
      setTrade({ [slot.key]: null, [slot.fileKey]: null });
      return;
    }
    try {
      setBusy((b) => ({ ...b, [slot.key]: true }));
      await slot.remove(trade._id);
      setTrade({ [slot.key]: null });
    } catch {
      alert(t("Error eliminando imagen"));
    } finally {
      setBusy((b) => ({ ...b, [slot.key]: false }));
    }
  };

  // Ctrl+V anywhere on this step: the image goes to the slot under the mouse,
  // otherwise to the first empty one (Context → Entry → Close).
  const applyRef = useRef(applyFile);
  applyRef.current = applyFile;
  const stateRef = useRef({ trade, busy });
  stateRef.current = { trade, busy };
  useEffect(() => {
    const onPaste = (e) => {
      const file = firstImage(e.clipboardData?.files);
      if (!file) return;
      const { trade: tr, busy: b } = stateRef.current;
      const target =
        IMAGE_SLOTS.find((s) => s.key === hovered.current) ||
        IMAGE_SLOTS.find((s) => !tr[s.key]?.url);
      if (!target || b[target.key]) return;
      e.preventDefault();
      applyRef.current(target, file);
    };
    document.addEventListener("paste", onPaste);
    return () => document.removeEventListener("paste", onPaste);
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">{t("Trade images")}</h2>

      <div className="text-sm text-zinc-500">
        {t("You can upload or change images here. Changes are saved immediately for existing trades.")}{" "}
        {t("Paste a screenshot with Ctrl+V: it goes to the box under the mouse, or to the first empty one.")}
      </div>

      <div className="row g-4">
        {IMAGE_SLOTS.map((slot) => (
          <div key={slot.key} className="col-12 col-md-4">
            <ImageSlot
              slot={slot}
              trade={trade}
              busy={!!busy[slot.key]}
              onFile={applyFile}
              onDelete={removeImage}
              onView={setView}
              onHover={(key) => (hovered.current = key)}
            />
          </div>
        ))}
      </div>

      {view && (
        <FullscreenViewer
          src={view}
          images={IMAGE_SLOTS.map((s) => ({ url: trade[s.key]?.url, label: s.label }))}
          onClose={() => setView(null)}
        />
      )}

      <div className="flex justify-between pt-6 border-t border-zinc-800">
        <button
          onClick={onBack}
          className="px-6 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors font-medium"
        >
          {t("Back")}
        </button>

        <button
          onClick={onNext}
          className="px-6 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-all font-bold shadow-lg shadow-indigo-500/20"
        >
          {t("Next")}
        </button>
      </div>
    </div>
  );
}
