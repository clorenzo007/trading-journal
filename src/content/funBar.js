/**
 * Lighter side of the status bar: jokes, riddles and short phrases.
 * `move` is the emoji animation (see .app-fun-* in app.css). Riddles have an
 * `answer`, shown a few seconds later or on click.
 * Keep each line under ~95 characters so it fits next to the status icons.
 */
export const FUN_ITEMS = [
  // Phrases
  { icon: "🧘", move: "float", es: "La paciencia también es una posición.", en: "Patience is a position too." },
  { icon: "🐢", move: "walk", es: "Lento y con plan llega más lejos que rápido y con bronca.", en: "Slow with a plan goes further than fast and angry." },
  { icon: "🛡️", move: "pulse", es: "Hoy cuidás la cuenta para poder operar mañana.", en: "Protect the account today so you can trade tomorrow." },
  { icon: "📓", move: "wiggle", es: "Lo que no anotás, lo volvés a pagar.", en: "What you don't write down, you pay for again." },
  { icon: "☕", move: "float", es: "¿Saltó el stop? Café primero, gráfico después.", en: "Stopped out? Coffee first, chart later." },
  { icon: "🌱", move: "pulse", es: "Un buen proceso crece aunque hoy el resultado no se vea.", en: "A good process grows even when today's result doesn't show it." },
  { icon: "🎯", move: "pulse", es: "No hace falta acertar siempre: hace falta seguir el plan siempre.", en: "You don't have to be right every time, just follow the plan every time." },
  // Jokes
  { icon: "🕯️", move: "wiggle", es: "Mi vela favorita es la de la torta: esa nunca me saltó el stop.", en: "My favorite candle is the one on the cake: it never hit my stop." },
  { icon: "🐻", move: "walk", es: "—¿Por qué el oso no hace day trading? —Porque prefiere hibernar la posición.", en: "Why doesn't the bear day trade? He'd rather hibernate on his position." },
  { icon: "🐂", move: "walk", es: "Un toro entra a un gráfico… y rompe la resistencia.", en: "A bull walks into a chart… and breaks the resistance." },
  { icon: "🔮", move: "float", es: "Mi bola de cristal también está en demo.", en: "My crystal ball is still on a demo account too." },
  { icon: "🤖", move: "wiggle", es: "Le pregunté al mercado qué iba a hacer. Me dejó en visto.", en: "I asked the market what it would do next. It left me on read." },
  { icon: "🍕", move: "wiggle", es: "La única porción que se toma sin confirmación es la de pizza.", en: "The only slice you can take without confirmation is pizza." },
  { icon: "😴", move: "float", es: "El lateral del mediodía: la siesta oficial del mercado.", en: "Midday chop: the market's official nap." },
  // Riddles
  { icon: "🤔", move: "wiggle", es: "Adivinanza: tengo mecha y cuerpo, pero no soy persona. ¿Qué soy?", en: "Riddle: I have a wick and a body, but I'm not a person. What am I?", answer: { es: "¡Una vela!", en: "A candle!" } },
  { icon: "🕳️", move: "pulse", es: "Adivinanza: nazco cuando el precio se apura y casi siempre vuelven a visitarme. ¿Qué soy?", en: "Riddle: I'm born when price rushes, and it often comes back to visit. What am I?", answer: { es: "Un FVG.", en: "An FVG." } },
  { icon: "🪂", move: "float", es: "Adivinanza: nadie me quiere usar, pero sin mí la caída duele más. ¿Qué soy?", en: "Riddle: nobody wants to use me, but without me the fall hurts more. What am I?", answer: { es: "El stop loss.", en: "The stop loss." } },
  { icon: "👻", move: "float", es: "Adivinanza: te empujo a entrar tarde y nunca pongo la plata. ¿Quién soy?", en: "Riddle: I push you to enter late and I never pay for it. Who am I?", answer: { es: "El FOMO.", en: "FOMO." } },
  { icon: "🪞", move: "wiggle", es: "Adivinanza: te muestro tus errores sin gritarte. ¿Qué soy?", en: "Riddle: I show you your mistakes without yelling. What am I?", answer: { es: "Tu journal.", en: "Your journal." } },
  { icon: "🏖️", move: "float", es: "Adivinanza: soy el trade que nunca pierde. ¿Cuál soy?", en: "Riddle: I'm the trade that never loses. Which one am I?", answer: { es: "El que no tomaste sin señal.", en: "The one you skipped because there was no signal." } },
];
