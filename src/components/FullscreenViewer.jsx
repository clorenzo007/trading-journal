import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "../context/LanguageContext";

const NAV_BUTTON =
  "px-6 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white transition-colors font-medium disabled:opacity-40 disabled:cursor-not-allowed";

/**
 * Fullscreen image viewer (zoom with the wheel, drag to move).
 *
 * - `src`: url of the image to open.
 * - `images`: optional group `[{ url, label }]` to browse with Back / Next or ← →.
 *   Entries without `url` are skipped.
 * - `onClose`: called by Cancel, Esc or a click on the background.
 */
export default function FullscreenViewer({ src, images = [], onClose }) {
  const { t } = useLanguage();
  const group = images.filter((i) => i?.url);
  const list = group.some((i) => i.url === src) ? group : [{ url: src }];

  const [current, setCurrent] = useState(src);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const index = Math.max(0, list.findIndex((i) => i.url === current));
  const image = list[index];
  const prevUrl = list[index - 1]?.url;
  const nextUrl = list[index + 1]?.url;

  const show = (url) => {
    if (!url) return;
    setCurrent(url);
    setScale(1);
    setPos({ x: 0, y: 0 });
    setDragging(false);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") show(prevUrl);
      else if (e.key === "ArrowRight") show(nextUrl);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onWheel = (e) => {
    setScale((s) => Math.min(5, Math.max(1, s + (e.deltaY < 0 ? 0.2 : -0.2))));
  };

  const onMouseMove = (e) => {
    if (!dragging) return;
    setPos((p) => ({ x: p.x + e.movementX, y: p.y + e.movementY }));
  };

  const stop = (e) => e.stopPropagation();

  // Rendered on <body> so no layout container (sidebar, ribbon, mobile bars) can sit above it
  return createPortal(
    <div
      className="fixed inset-0 bg-black/95 text-zinc-100 flex flex-col overflow-hidden"
      style={{ zIndex: 2000 }}
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        e.stopPropagation(); // portal events still bubble to the React parents
        onClose();
      }}
      onWheel={onWheel}
      onMouseMove={onMouseMove}
      onMouseUp={() => setDragging(false)}
    >
      <div
        className="relative z-10 flex items-center justify-between gap-3 px-4 py-3 bg-black/80"
        onClick={stop}
      >
        <div className="text-sm text-zinc-400">
          {image.label && <span className="font-semibold text-zinc-100">{t(image.label)}</span>}
          {list.length > 1 && <span className="ms-2">{index + 1} / {list.length}</span>}
        </div>
        <button type="button" onClick={onClose} className={NAV_BUTTON}>
          {t("Cancel")}
        </button>
      </div>

      <div className="flex-1 min-h-0 flex items-center justify-center px-4">
        <img
          key={image.url}
          src={image.url}
          alt={image.label ? t(image.label) : ""}
          onClick={stop}
          onMouseDown={() => setDragging(true)}
          style={{
            transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
            cursor: dragging ? "grabbing" : "grab",
          }}
          className="max-w-full max-h-full select-none object-contain transition-transform"
          draggable={false}
        />
      </div>

      <div
        className="relative z-10 flex items-center justify-center gap-3 px-4 py-3 bg-black/80"
        onClick={stop}
      >
        {list.length > 1 && (
          <>
            <button type="button" onClick={() => show(prevUrl)} disabled={!prevUrl} className={NAV_BUTTON}>
              {t("Back")}
            </button>
            <button type="button" onClick={() => show(nextUrl)} disabled={!nextUrl} className={NAV_BUTTON}>
              {t("Next")}
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
