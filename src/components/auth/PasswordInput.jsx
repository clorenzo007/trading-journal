import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Password field with a show/hide toggle, styled like the other auth inputs.
 */
export default function PasswordInput({ value, onChange, placeholder, autoComplete = "current-password", autoFocus }) {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
      <input
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-9 pr-10 py-2.5 text-sm outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
        placeholder={placeholder ?? t("Password")}
        value={value}
        onChange={onChange}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? t("Ocultar contraseña") : t("Mostrar contraseña")}
        title={visible ? t("Ocultar contraseña") : t("Mostrar contraseña")}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-zinc-500 hover:text-zinc-300 transition-colors"
      >
        {visible ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
}
