import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { getUserAccounts, getUserTrades } from "../api/review";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { StatCards, DisciplineCard } from "../components/dashboard/app/Widgets";
import { useMoney } from "../components/dashboard/app/helpers";
import { summaryStats, cumulativeSeries, disciplineStats } from "../utils/dashboardStats";
import { rMultiple } from "../utils/model";
import { formatTradeDate } from "../utils/tradeTime";

/**
 * Admin view of another user's journal (read only): pick one of their
 * accounts, see the stats and the trades, and open a trade to comment on it.
 */
export default function UserJournal() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t, locale } = useLanguage();
  const money = useMoney();

  const [owner, setOwner] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [accountId, setAccountId] = useState("");
  const [trades, setTrades] = useState([]);
  const [loadedFor, setLoadedFor] = useState(null); // account whose trades are shown
  const [accountsLoaded, setAccountsLoaded] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;
    getUserAccounts(userId)
      .then(({ user: u, accounts: list }) => {
        if (!alive) return;
        setOwner(u);
        setAccounts(list);
        const first = list.find((a) => a.status === "active") || list[0];
        setAccountId(first?._id || "");
      })
      .catch((err) => alive && setError(t(err.message || "Error fetching accounts")))
      .finally(() => alive && setAccountsLoaded(true));
    return () => { alive = false; };
  }, [userId, t]);

  useEffect(() => {
    if (!accountId) return;
    let alive = true;
    getUserTrades(userId, accountId)
      .then((list) => alive && setTrades(list))
      .catch((err) => alive && setError(t(err.message || "Failed to fetch trades")))
      .finally(() => alive && setLoadedFor(accountId));
    return () => { alive = false; };
  }, [userId, accountId, t]);

  const loading = !accountsLoaded || (accountId && loadedFor !== accountId);
  const account = accounts.find((a) => a._id === accountId);
  const s = useMemo(() => summaryStats(trades, account?.initialBalance), [trades, account?.initialBalance]);
  const series = useMemo(() => cumulativeSeries(trades), [trades]);
  const discipline = useMemo(() => disciplineStats(trades), [trades]);

  if (user?.role !== "admin") {
    return <div className="app-page"><p className="app-small">{t("Admin access required")}</p></div>;
  }

  return (
    <div className="app-page" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="app-head">
        <div>
          <button type="button" className="app-btn" onClick={() => navigate(-1)} style={{ marginBottom: 8 }}>
            <ArrowLeft size={14} /> {t("Volver")}
          </button>
          <h1>{t("Journal de {email}", { email: owner?.email || "…" })}</h1>
          <div className="sub" style={{ textTransform: "none" }}>
            {t("Solo lectura. Abrí un trade para dejar un comentario.")}
          </div>
        </div>
        <div className="app-spacer" />
        {accounts.length > 0 && (
          <select className="app-select" style={{ width: "auto" }} value={accountId} onChange={(e) => setAccountId(e.target.value)} aria-label={t("Cuenta")}>
            {accounts.map((a) => (
              <option key={a._id} value={a._id}>
                {a.name}{a.status !== "active" ? ` (${t(a.status === "archived" ? "Archived account" : "Inactive account")})` : ""}
              </option>
            ))}
          </select>
        )}
      </div>

      {error && <div className="app-card" style={{ color: "var(--app-loss)" }}>{error}</div>}
      {!loading && !error && accounts.length === 0 && <div className="app-card app-small">{t("Este usuario no tiene cuentas.")}</div>}

      {accountId && !error && (
        <>
          <StatCards s={s} series={series} />
          <DisciplineCard d={discipline} />

          <div className="app-card">
            <div className="app-card-head">
              <h3 className="app-card-title">{t("Operaciones")} ({trades.length})</h3>
            </div>
            {loading ? (
              <p className="app-small">{t("Cargando...")}</p>
            ) : trades.length === 0 ? (
              <p className="app-small">{t("No hay trades en esta cuenta.")}</p>
            ) : (
              <div className="app-table-wrap" style={{ overflowX: "auto" }}>
                <table className="app-table" style={{ minWidth: 640 }}>
                  <thead>
                    <tr>
                      <th>{t("Fecha")} (NY)</th><th>{t("Símbolo")}</th><th>{t("Lado")}</th><th>{t("Patrón")}</th>
                      <th className="r">R</th><th className="r">P/L</th><th className="r"><MessageSquare size={14} /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {trades.map((tr) => {
                      const r = rMultiple(tr);
                      const pl = tr.profit_loss == null ? null : Number(tr.profit_loss);
                      return (
                        <tr key={tr._id} className="click" onClick={() => navigate(`/review/${userId}/trades/${tr._id}`)}>
                          <td>{formatTradeDate(tr.entry_date, locale)}</td>
                          <td>{tr.symbol}</td>
                          <td>{t(tr.direction || "")}</td>
                          <td>{tr.pattern || "—"}</td>
                          <td className="r">{r === null ? "—" : `${r > 0 ? "+" : ""}${r.toFixed(1)}R`}</td>
                          <td className={`r ${pl > 0 ? "app-win" : pl < 0 ? "app-loss" : ""}`}>{pl === null ? "—" : money(pl, { decimals: 2 })}</td>
                          <td className="r">{tr.comments?.length || ""}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
