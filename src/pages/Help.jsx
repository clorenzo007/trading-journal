import { ChevronDown, BookOpen, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const MANUAL_URL = "https://claude.ai/artifact/9YRpBNrNA4UYj7Tyxyq49S";

const FAQ_SECTIONS = [
  {
    title: "Primeros pasos",
    items: [
      ["¿Cómo me registro?", "Desde Registrate cargás tu email y una contraseña. Te llega un código de 6 dígitos por email: ingresalo para verificar la cuenta. Si intentás entrar sin haberla verificado, la app te vuelve a pedir el código y podés pedir que te lo reenvíen."],
      ["No veo nada en el Dashboard, ¿qué hago?", "Necesitás al menos una cuenta de trading activa. Andá a Cuentas, creá una (o tocá Activar en una existente) y elegila en el selector Cuenta."],
      ["¿Cómo me muevo por la app?", "En la computadora, el menú está a la izquierda: arriba el botón Nuevo trade y al pie el selector de cuenta, el idioma, el tema y el botón para salir. En el celular tenés una barra abajo con Inicio, Trades, el botón + para cargar un trade, Emocional y Más, que abre el menú completo."],
      ["¿Cómo cambio el idioma o el tema claro/oscuro?", "Con el switch ES / EN y el botón del sol/luna, al pie del menú lateral (en el celular, dentro de Más). Las dos elecciones quedan guardadas para la próxima vez que entres."],
    ],
  },
  {
    title: "Cuentas",
    items: [
      ["¿Qué diferencia hay entre una cuenta activa y la cuenta en uso?", "Podés tener varias cuentas activas a la vez, y todas aparecen en el selector Cuenta. La cuenta en uso es la que elegís en ese selector (en Cuentas lleva la etiqueta En uso): el Dashboard, los trades nuevos y las importaciones corresponden a esa cuenta. Para cambiarla usá el selector o tocá Usar en la lista de Cuentas."],
      ["¿Qué tipos de cuenta puedo crear?", "Real, Demo, Fondeo y Evaluación. Elegís el tipo al crear o editar la cuenta, junto con el proveedor, el número, la moneda y el balance inicial."],
      ["¿Qué diferencia hay entre desactivar, archivar y eliminar una cuenta?", "Desactivar la saca del selector pero la deja en la lista, y Activar la vuelve a habilitar. Archivar la oculta de la lista (la ves con el filtro Archivadas) y Desarchivar la recupera. Eliminar borra para siempre la cuenta con todos sus trades, imágenes y días sin trade, y no se puede deshacer. Podés marcar varias cuentas y eliminarlas juntas."],
    ],
  },
  {
    title: "Trades",
    items: [
      ["¿Qué se carga en el wizard de un trade?", "Con Nuevo trade (o el + en el celular) recorrés estos pasos: identidad (símbolo, estrategia, patrón, timeframe de entrada, etapa y cuentas a las que copiaste el trade), modelo (sesgo diario y checklist de confluencias), entrada, riesgo, salida (con tipo de cierre: TP, SL, BE, BE positivo, parcial o manual), psicología antes y después (incluida la emoción durante el trade y su intensidad de 1 a 5), revisión de la ejecución (si seguiste el plan, errores, puntaje y lección), imágenes (contexto HTF, entrada y cierre) y confirmación."],
      ["¿Las estrategias y patrones se autocompletan solos?", "No: primero cargalos en Configuración → Estrategias / Patrones. Ahí sí van a aparecer sugeridos en el paso 1 del wizard."],
      ["Cargué un trade mal, ¿puedo corregirlo o borrarlo?", "Sí. En Operaciones abrí el trade y tocá Editar trade para volver a pasar por el wizard con esos datos cargados. Para borrarlo usá Eliminar trade, en la vista del trade o en la lista de Operaciones: te pide confirmación y no se puede deshacer."],
      ["¿Puedo importar mi historial de MetaTrader?", "Sí, desde Importar trades podés subir un archivo .xlsx o .csv. Se carga en la cuenta en uso, y los trades que ya estaban cargados se omiten como duplicados."],
      ["¿Cómo exporto mis trades?", "Con Exportar, en el Dashboard o en Operaciones. Podés filtrar por período o fechas, estrategia, patrón, símbolo, etapa, dirección, resultado, tipo de cierre, sesgo y revisión, y ves cuántos trades van a salir. Se descarga en Excel, PDF o Word, con un resumen (win rate, P/L, R, expectativa, drawdown máximo y racha perdedora) y, si querés, las notas de cada trade."],
      ["¿Para qué sirven los Días sin trade?", "Para registrar las sesiones que miraste y no operaste: fecha, símbolo, etapa, sesgo y su origen (CRT o tendencia), motivo, confluencias que sí aparecieron, si el sesgo se cumplió y notas. Arriba ves un resumen por motivo, y cada día se puede editar o eliminar."],
    ],
  },
  {
    title: "Análisis",
    items: [
      ["¿Qué muestra el Dashboard?", "Tarjetas con el resumen de la cuenta, el resultado acumulado, la disciplina, el calendario de P/L, los resultados por sesión, los horarios de mercado y los últimos trades. Podés filtrar por sesión. En Más análisis tenés el panel de modelo y ejecución (resultados en R por ejecución, sesgo, confluencias y errores más caros) y el heatmap anual."],
      ["¿Cómo navego el calendario y el heatmap?", "Con los selectores de mes y año, las flechas o Hoy saltás a cualquier mes, y el calendario y el heatmap se mueven juntos. En el heatmap anual elegís el año, ves su resumen y, si tocás un día, se abren sus trades."],
      ["¿Cómo se decide a qué sesión pertenece un trade?", "Por la hora de entrada, que se carga en hora de Nueva York. Si la entrada cae en el solapamiento entre Londres y Nueva York, cuenta como Nueva York."],
      ["¿Qué es el Análisis emocional?", "Un informe armado con las emociones, la intensidad y la revisión de ejecución que cargás en cada trade: resultados por emoción e intensidad, lo que estás haciendo bien y un plan de acción ordenado por lo que más te cuesta. Podés ver 30 días, 90 días o Todo; si en los últimos 90 días hay pocos trades, muestra todos. No es un diagnóstico psicológico, sino una guía para tu rutina."],
    ],
  },
  {
    title: "Configuración y usuarios",
    items: [
      ["¿Qué hay en Material de referencia?", "Libros (con portada y PDF o EPUB), sitios de interés y podcasts/videos inspiradores. Los administradores los cargan, editan y ordenan desde Configuración → Material de referencia, o con el botón Administrar de esa página."],
      ["Olvidé mi contraseña, ¿qué hago?", "Pedile a un administrador que te la resetee desde Configuración → Usuarios. Todavía no hay recuperación de contraseña autogestionada."],
      ["¿Quién puede crear o administrar usuarios?", "Sólo los administradores ven Configuración → Usuarios. Ahí crean usuarios, cambian roles, deshabilitan cuentas, resetean contraseñas y ven las cuentas de trading de cada usuario con su estado. También pueden eliminar de una vez a los usuarios que no tienen ninguna cuenta."],
    ],
  },
];

export default function Help() {
  const { t } = useLanguage();
  const [openKey, setOpenKey] = useState("0-0");

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-2 duration-300">
      <h1 className="text-2xl font-bold text-white mb-1">{t("Ayuda")}</h1>
      <p className="text-zinc-400 text-sm mb-6">{t("Preguntas frecuentes sobre cómo usar el journal.")}</p>

      <a
        href={MANUAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between gap-3 bg-indigo-600 hover:bg-indigo-500 transition-colors rounded-xl px-5 py-4 mb-8 text-white"
      >
        <span className="flex items-center gap-3">
          <BookOpen size={20} />
          <span>
            <span className="block font-semibold">{t("Manual de usuario completo")}</span>
            <span className="block text-xs text-indigo-100">{t("Guía paso a paso con capturas, para consultar online.")}</span>
          </span>
        </span>
        <ExternalLink size={18} className="shrink-0" />
      </a>

      <div className="space-y-8">
        {FAQ_SECTIONS.map((section, s) => (
          <section key={section.title}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">{t(section.title)}</h2>
            <div className="space-y-2">
              {section.items.map(([q, a], i) => {
                const key = `${s}-${i}`;
                const isOpen = openKey === key;
                return (
                  <div key={q} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenKey(isOpen ? null : key)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium text-zinc-100 hover:text-white transition-colors"
                      aria-expanded={isOpen}
                    >
                      {t(q)}
                      <ChevronDown
                        size={16}
                        className={`shrink-0 text-zinc-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-sm text-zinc-400 leading-relaxed">{t(a)}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
