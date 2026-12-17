import { useState } from "react";
import { Trash2, MessageSquare } from "lucide-react";
import { addTradeComment, deleteTradeComment } from "../../api/review";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Review comments on a trade: admins (mentors) leave feedback and the trader
 * replies. Each person can delete their own comments; admins can delete any.
 */
export default function TradeComments({ trade, onChange }) {
  const { user } = useAuth();
  const { t, locale } = useLanguage();
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const comments = trade.comments || [];
  const myId = String(user?._id || user?.id || "");
  const isAdmin = user?.role === "admin";

  async function submit(e) {
    e.preventDefault();
    if (!text.trim() || saving) return;
    setSaving(true);
    setError(null);
    try {
      const updated = await addTradeComment(trade._id, text.trim());
      onChange({ ...trade, comments: updated });
      setText("");
    } catch (err) {
      setError(t(err.message || "Failed to add comment"));
    } finally {
      setSaving(false);
    }
  }

  async function remove(commentId) {
    try {
      const updated = await deleteTradeComment(trade._id, commentId);
      onChange({ ...trade, comments: updated });
    } catch (err) {
      setError(t(err.message || "Failed to delete comment"));
    }
  }

  return (
    <div className="ficha-panel p-4 space-y-3">
      <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--brand-title)" }}>
        <MessageSquare size={16} /> {t("Revisión")}
        {comments.length > 0 && <span className="text-zinc-500 font-normal">({comments.length})</span>}
      </div>

      {comments.length === 0 && <p className="text-sm text-zinc-500 m-0">{t("Todavía no hay comentarios en este trade.")}</p>}

      {comments.map((c) => {
        const mine = String(c.author) === myId;
        return (
          <div key={c._id} className={`rounded-lg border p-3 text-sm ${c.authorRole === "admin" ? "border-indigo-500/40 bg-indigo-500/5" : "border-zinc-800"}`}>
            <div className="flex items-center gap-2 text-xs text-zinc-400 mb-1">
              <span className="font-semibold text-zinc-200">{mine ? t("Vos") : c.authorEmail || t("Usuario")}</span>
              {c.authorRole === "admin" && <span className="text-indigo-300">{t("Mentor")}</span>}
              <span>· {new Date(c.createdAt).toLocaleString(locale, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</span>
              {(mine || isAdmin) && (
                <button type="button" onClick={() => remove(c._id)} className="ml-auto text-zinc-500 hover:text-rose-400" aria-label={t("Eliminar comentario")}>
                  <Trash2 size={14} />
                </button>
              )}
            </div>
            <div className="whitespace-pre-wrap text-zinc-200">{c.text}</div>
          </div>
        );
      })}

      <form onSubmit={submit} className="space-y-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          maxLength={4000}
          placeholder={isAdmin && String(trade.user) !== myId ? t("Dejale un comentario al trader...") : t("Escribí un comentario o respondé...")}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
        />
        {error && <div className="text-sm text-rose-400">{error}</div>}
        <div className="flex justify-end">
          <button type="submit" disabled={!text.trim() || saving} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-4 py-2 rounded text-sm">
            {saving ? t("Enviando...") : t("Comentar")}
          </button>
        </div>
      </form>
    </div>
  );
}
