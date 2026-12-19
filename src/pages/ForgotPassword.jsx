import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Mail, ShieldCheck, KeyRound } from "lucide-react";
import { forgotPassword, resetPassword } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import AuthLayout from "../components/layout/AuthLayout";
import PasswordInput from "../components/auth/PasswordInput";

const cardClass =
  "bg-zinc-900/90 backdrop-blur border border-zinc-800 rounded-2xl p-8 w-[380px] max-w-full space-y-5 shadow-2xl shadow-black/40";
const inputClass =
  "w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors";
const buttonClass =
  "w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 transition-colors rounded-lg py-2.5 font-medium flex items-center justify-center gap-2";

/**
 * Password recovery: step 1 asks for the email and sends a 6-digit code;
 * step 2 takes the code plus the new password and logs the user in.
 */
export default function ForgotPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useLanguage();

  const [step, setStep] = useState("email");
  const [email, setEmail] = useState(location.state?.email || "");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  async function requestCode(e) {
    e?.preventDefault();
    setError(null);
    setInfo(null);
    if (!email.trim()) {
      setError(t("Email is required"));
      return;
    }
    setLoading(true);
    try {
      await forgotPassword(email.trim());
      if (step === "code") setInfo(t("Te mandamos un código nuevo."));
      setStep("code");
    } catch (err) {
      setError(t(err.message));
    } finally {
      setLoading(false);
    }
  }

  async function submitReset(e) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    if (password.length < 6) {
      setError(t("Password must be at least 6 characters"));
      return;
    }
    if (password !== confirm) {
      setError(t("Las contraseñas no coinciden"));
      return;
    }
    setLoading(true);
    try {
      const res = await resetPassword(email.trim(), code.trim(), password);
      login(res.user, res.token);
      navigate("/");
    } catch (err) {
      setError(t(err.message));
    } finally {
      setLoading(false);
    }
  }

  const alerts = (
    <>
      {error && <div className="bg-rose-900/40 text-rose-300 text-sm p-2 rounded-lg">{error}</div>}
      {info && !error && <div className="bg-emerald-900/30 text-emerald-300 text-sm p-2 rounded-lg">{info}</div>}
    </>
  );

  if (step === "email") {
    return (
      <AuthLayout>
        <form onSubmit={requestCode} className={cardClass}>
          <div>
            <h1 className="text-2xl font-bold">{t("Recuperar contraseña")}</h1>
            <p className="text-sm text-zinc-500 mt-1">
              {t("Ingresá tu email y te mandamos un código para crear una contraseña nueva.")}
            </p>
          </div>

          {alerts}

          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="email"
              autoComplete="email"
              autoFocus
              className={inputClass}
              placeholder={t("Email")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button disabled={loading} className={buttonClass}>
            <Mail size={16} />
            {loading ? t("Enviando...") : t("Enviar código")}
          </button>

          <div className="text-center text-sm text-zinc-400">
            <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
              {t("Volver al login")}
            </Link>
          </div>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <form onSubmit={submitReset} className={cardClass}>
        <div>
          <h1 className="text-2xl font-bold">{t("Nueva contraseña")}</h1>
          <p className="text-sm text-zinc-500 mt-1">
            {t("Si existe una cuenta con")} <span className="text-zinc-300">{email.trim()}</span>
            {t(", te llegó un código de 6 dígitos. Vence en 15 minutos.")}
          </p>
        </div>

        {alerts}

        <div className="space-y-3">
          <div className="relative">
            <ShieldCheck size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              autoFocus
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              className={`${inputClass} tracking-[0.3em] text-center`}
              placeholder={t("Código de 6 dígitos")}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            />
          </div>
          <PasswordInput
            autoComplete="new-password"
            placeholder={t("Nueva contraseña")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <PasswordInput
            autoComplete="new-password"
            placeholder={t("Repetí la contraseña")}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </div>

        <button disabled={loading || code.length < 6 || !password || !confirm} className={buttonClass}>
          <KeyRound size={16} />
          {loading ? t("Guardando...") : t("Cambiar contraseña")}
        </button>

        <div className="flex items-center justify-between text-sm text-zinc-400">
          <button
            type="button"
            onClick={() => {
              setStep("email");
              setError(null);
              setInfo(null);
            }}
            className="hover:text-zinc-300"
          >
            {t("Volver")}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => requestCode()}
            className="text-indigo-400 hover:text-indigo-300 font-medium"
          >
            {t("Reenviar código")}
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
