/**
 * Lessons shown on the welcome screen (before the Dashboard) and in Concepts.
 * Same shape as a concept: Spanish text in the main fields, English in `en`.
 * `highlight`: positions (from 0) of the items shown in color.
 */
export const LESSON_CARDS = [
  {
    id: "reglas",
    title: "Reglas no negociables",
    highlight: [0, 3],
    items: [
      "El stop no se mueve ni se cancela.",
      "Respeto mi riesgo por trade, aunque el setup parezca seguro.",
      "Si no hay señal, no hay trade. Quedarse afuera también es decidir.",
      "Si toco mi límite de pérdida diaria, cierro la computadora.",
      "Mi plan vale sobre todo en la mala racha.",
      "No copio trades ni cambio de estrategia por unas pocas pérdidas.",
    ],
    en: {
      title: "Non-negotiable rules",
      items: [
        "I never move or cancel my stop.",
        "I respect my risk per trade, even when the setup looks certain.",
        "No signal, no trade. Staying out is a decision too.",
        "If I hit my daily loss limit, I shut the computer down.",
        "My plan matters most during a losing streak.",
        "I don't copy trades or switch strategies over a few losses.",
      ],
    },
  },
  {
    id: "mentalidad",
    title: "Mentalidad",
    highlight: [1, 2],
    items: [
      "Un trade suelto es casi azar: mi nivel se ve en cientos.",
      "Una pérdida es un costo del negocio, no algo personal.",
      "Persistir es mejorar; repetir el mismo error es terquedad.",
      "Lo que ya perdí no es motivo para seguir en un trade.",
      "Me comparo con mi mes pasado, no con quien lleva diez años.",
      "El trading es una parte de mi vida, no toda mi vida.",
    ],
    en: {
      title: "Mindset",
      items: [
        "One trade is mostly chance: my level shows over hundreds.",
        "A loss is a business cost, not something personal.",
        "Persistence means improving; repeating a mistake is stubbornness.",
        "What I already lost is no reason to stay in a trade.",
        "I compare myself with last month, not with a ten-year veteran.",
        "Trading is one part of my life, not all of it.",
      ],
    },
  },
];

/** Monthly review questions. The keys are the ones the backend stores. */
export const MONTHLY_QUESTIONS = [
  { key: "learning", text: "¿Estoy aprendiendo de mis errores o los estoy repitiendo?" },
  { key: "decisions", text: "¿Tomo mejores decisiones que el mes pasado?" },
  { key: "enjoyment", text: "¿Disfruto el proceso o solo espero el resultado?" },
  { key: "life", text: "¿El trading está mejorando mi vida o me está desgastando?" },
];

const LESSONS_VIDEO_ID = "n150qHpcpyo";

export const LESSONS_VIDEO = {
  _id: `video-${LESSONS_VIDEO_ID}`,
  category: "media",
  title: "Is Trading Really a Career Worth Pursuing?",
  author: "Stick Trader",
  description: "El trading como profesión: disciplina, proceso y costos ocultos (41 min, en inglés)",
  url: `https://www.youtube.com/watch?v=${LESSONS_VIDEO_ID}`,
  en: { description: "Trading as a profession: discipline, process and hidden costs (41 min)" },
};

/** Adds the video to the reference list, unless an admin already loaded it. */
export function withLessonsVideo(items) {
  return items.some((i) => i.url?.includes(LESSONS_VIDEO_ID)) ? items : [...items, LESSONS_VIDEO];
}
