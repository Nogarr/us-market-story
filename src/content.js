// Todo el texto de la presentación, en español e inglés.

export const UI = {
  es: {
    appName: 'Wall Street · 15 días',
    loading: 'Analizando la economía de Estados Unidos del 12/11/2026 al 27/11/2026',
    loadSteps: [
      'Conectando con FRED (Reserva Federal de St. Louis)…',
      'Cruzando cierres con Yahoo Finance…',
      'Ordenando 11 jornadas de operaciones…',
      'Armando el piso de operaciones…',
      'Despertando a los operadores…',
    ],
    next: 'Siguiente',
    prev: 'Anterior',
    hint: 'Usá ← → o la barra espaciadora',
    boss: 'El Jefe',
    provisional: 'provisional',
    mute: 'Silenciar',
    unmute: 'Activar sonido',
    restart: 'Volver a empezar',
    online: 'En línea',
    readThis: '¡Leé esto!',
  },
  en: {
    appName: 'Wall Street · 15 days',
    loading: 'Analyzing the US economy from 11/12/2026 to 11/27/2026',
    loadSteps: [
      'Connecting to FRED (St. Louis Fed)…',
      'Cross-checking closes with Yahoo Finance…',
      'Sorting 11 trading sessions…',
      'Building the trading floor…',
      'Waking up the traders…',
    ],
    next: 'Next',
    prev: 'Back',
    hint: 'Use ← → or the space bar',
    boss: 'The Boss',
    provisional: 'provisional',
    mute: 'Mute',
    unmute: 'Sound on',
    restart: 'Start over',
    online: 'Online',
    readThis: 'Read this!',
  },
}

const S = {
  summary: { es: 'Resumen', en: 'Summary' },
  act1: { es: 'Acto I · El shock', en: 'Act I · The shock' },
  act2: { es: 'Acto II · El desplome', en: 'Act II · The crash' },
  act3: { es: 'Acto III · El rebote', en: 'Act III · The rebound' },
  context: { es: 'Contexto de fondo', en: 'The big picture' },
  facts: { es: '4 datos que llaman la atención', en: '4 standout facts' },
  method: { es: 'Cómo lo hice', en: 'How I built it' },
  sources: { es: 'Fuentes y confianza', en: 'Sources & confidence' },
  end: { es: 'Fin', en: 'The end' },
}

// mood: calm | shock | worry | panic | cheer | think
// camera: title | boss | crowd | wide | board
export const SLIDES = [
  {
    id: 'title', camera: 'title', mood: 'calm', section: null, panel: 'title', date: '2026-11-12',
    bubbles: { es: [], en: [] },
  },
  {
    id: 'sum1', camera: 'boss', mood: 'calm', section: S.summary, panel: 'keynumbers', date: '2026-11-27',
    attention: 1, // índice del globo que señala el cuadro de información
    bubbles: {
      es: ['¡Atención, piso! Les cuento las últimas dos semanas en tres líneas.', 'Pero antes, algo importante: ¡lean el cuadro de información! Ahí están los números y los datos que respaldan todo lo que digo. Yo cuento la historia; el cuadro tiene la prueba.', 'Uno: en 15 días la bolsa pasó por un shock, un desplome y un rebote.'],
      en: ['Listen up, floor! Here are the last two weeks in three lines.', 'But first, something important: read the info panel! It has the numbers and data behind everything I say. I tell the story; the panel has the proof.', 'One: in 15 days the market went through a shock, a crash and a rebound.'],
    },
  },
  {
    id: 'sum2', camera: 'boss2', mood: 'think', section: S.summary, panel: 'chart', date: '2026-11-27',
    bubbles: {
      es: ['Dos: el detonante fue Nvidia. Su CEO renunció por un escándalo… y volvió 11 días después.', 'Como el mercado depende tanto de la IA, una sola empresa movió todo Wall Street.'],
      en: ['Two: the trigger was Nvidia. Its CEO resigned over a scandal… and was back 11 days later.', 'Because the market leans so heavily on AI, one company moved all of Wall Street.'],
    },
  },
  {
    id: 'sum3', camera: 'boss', mood: 'calm', section: S.summary, panel: 'daily', date: '2026-11-27',
    bubbles: {
      es: ['Tres: todo pasó con la inflación alta y una Fed que se prepara para SUBIR las tasas.', 'Acá tienen el diario de cada jornada. Antes de la historia, vamos a los datos crudos.'],
      en: ['Three: all of this with high inflation and a Fed getting ready to RAISE rates.', "Here's the day-by-day log. Before the story, let's look at the raw data."],
    },
  },
  {
    id: 'raw', camera: 'board', mood: 'think', section: { es: 'Datos crudos', en: 'Raw data' }, panel: 'raw', date: '2026-11-25',
    bubbles: {
      es: ['Ahora, sin cuentos: los números tal cual los publica el mercado.', 'Apertura, máximo, mínimo, cierre y volumen de cada jornada, más Nvidia día por día. Se pueden descargar en CSV y verificar.'],
      en: ['Now, no storytelling: the numbers exactly as the market publishes them.', 'Open, high, low, close and volume for every session, plus Nvidia day by day. Download the CSV and check them yourself.'],
    },
  },
  {
    id: 'stats', camera: 'boss2', mood: 'calm', section: { es: 'Estadísticas', en: 'Statistics' }, panel: 'stats', date: '2026-11-27',
    bubbles: {
      es: ['Con esos datos crudos calculé estas métricas en código, no a ojo.', 'Lo más fuerte: el S&P cayó en 9 de las 11 jornadas, y Nvidia bajó las 7 ruedas seguidas del 12 al 20: −27,7%.', 'Y el S&P y el VIX se movieron casi en espejo: correlación de −0,96. Cuando cae la bolsa, sube el miedo.'],
      en: ['With that raw data I computed these metrics in code, not by eye.', 'The headline: the S&P fell in 9 of 11 sessions, and Nvidia dropped 7 sessions in a row from the 12th to the 20th: −27.7%.', 'And the S&P and the VIX moved almost as mirror images: a −0.96 correlation. When stocks fall, fear rises.'],
    },
  },
  {
    id: 'act1', camera: 'crowd', mood: 'shock', section: S.act1, panel: 'act', date: '2026-11-13',
    range: [0, 1],
    bubbles: {
      es: ['Jueves 12: cae la bomba. Jensen Huang, CEO de Nvidia, renuncia tras un escándalo personal.', 'Nvidia llega a caer 14% en el día… pero recupera la mitad antes del cierre.', 'Y el viernes 13, la inflación mayorista sale altísima: +6,5% anual.'],
      en: ['Thursday the 12th: bombshell. Nvidia CEO Jensen Huang resigns after a personal scandal.', 'Nvidia falls as much as 14% intraday… but claws back half by the close.', 'And on Friday the 13th, wholesale inflation comes in hot: +6.5% year over year.'],
    },
    stats: [
      { label: { es: 'S&P 500 del 11 al 13/11', en: 'S&P 500, Nov 11 → 13' }, value: (f) => f.pct(7561.67 / 7619.38 - 1) },
      { label: { es: 'Caída máxima de Nvidia el 12/11', en: 'Nvidia intraday low, Nov 12' }, value: () => '−14%' },
      { label: { es: 'Inflación mayorista (PPI) octubre', en: 'Wholesale inflation (PPI), Oct' }, value: (f) => '+' + f.num(6.5, 1) + '%' },
    ],
    toasts: [
      { icon: '⚠', who: 'Nvidia', text: { es: 'Jensen Huang renuncia como CEO', en: 'Jensen Huang resigns as CEO' } },
      { icon: '▲', who: 'PPI', text: { es: 'Inflación mayorista: +6,5% anual', en: 'Wholesale inflation: +6.5% YoY' } },
    ],
  },
  {
    id: 'act2a', camera: 'crowd', mood: 'worry', section: S.act2, panel: 'act', date: '2026-11-18',
    range: [2, 4],
    bubbles: {
      es: ['Lunes 16: empieza la venta. Nvidia toca su precio más bajo desde julio de 2025.', 'Martes 17: Nvidia presenta resultados enormes: ingresos por US$115.800 millones, más del doble que hace un año.', '¿Y el mercado? Ni se inmutó. El miércoles 18 el S&P suma su quinta baja seguida.'],
      en: ['Monday the 16th: the selling starts. Nvidia hits its lowest price since July 2025.', 'Tuesday the 17th: Nvidia posts blowout results: US$115.8 billion in revenue, more than double a year earlier.', 'And the market? Shrugged. By Wednesday the 18th the S&P has five straight losses.'],
    },
    stats: [
      { label: { es: 'S&P 500 del 13 al 18/11', en: 'S&P 500, Nov 13 → 18' }, value: (f) => f.pct(7323.63 / 7561.67 - 1) },
      { label: { es: 'Ingresos trimestrales de Nvidia', en: 'Nvidia quarterly revenue' }, value: (f) => 'US$' + f.num(115.8, 1) + (f.lang === 'es' ? ' mil M' : 'B') },
      { label: { es: 'VIX (índice del miedo)', en: 'VIX (fear gauge)' }, value: (f) => f.num(19.3, 1) + ' → ' + f.num(24.56, 1) },
    ],
    toasts: [
      { icon: '▼', who: 'NVDA', text: { es: 'Mínimo desde julio de 2025', en: 'Lowest since July 2025' } },
      { icon: '$', who: 'Nvidia', text: { es: 'Resultados: US$115.800 M de ingresos', en: 'Earnings: US$115.8B revenue' } },
    ],
  },
  {
    id: 'act2b', camera: 'wide', mood: 'panic', section: S.act2, panel: 'act', date: '2026-11-20',
    range: [5, 6],
    bubbles: {
      es: ['Jueves 19: Anthropic sale a la bolsa. Es la mayor salida a bolsa de la historia.', 'Pero ese mismo día, más del 90% de las acciones del S&P 500 caen.', 'Viernes 20: ¡PÁNICO! El S&P se desploma 3,7%, Nvidia se hunde 14% y el índice entra en corrección: más de 10% abajo de su máximo.'],
      en: ['Thursday the 19th: Anthropic goes public. The largest IPO in history.', 'But that same day, more than 90% of S&P 500 stocks fall.', 'Friday the 20th: PANIC! The S&P plunges 3.7%, Nvidia sinks 14% and the index enters a correction: more than 10% below its peak.'],
    },
    stats: [
      { label: { es: 'S&P 500 en la semana', en: 'S&P 500 for the week' }, value: (f) => f.pct(6910.39 / 7561.67 - 1) },
      { label: { es: 'VIX el 20/11 (máximo del período)', en: 'VIX on Nov 20 (period high)' }, value: (f) => f.num(35.89, 2) },
      { label: { es: 'Anthropic: precio IPO → cierre día 1', en: 'Anthropic: IPO price → day-1 close' }, value: (f) => 'US$83 → US$' + f.num(97.17, 2) },
    ],
    toasts: [
      { icon: '★', who: 'Nasdaq: ANT', text: { es: 'Anthropic debuta: la mayor IPO de la historia', en: 'Anthropic debuts: largest IPO ever' } },
      { icon: '▼', who: 'S&P 500', text: { es: '−3,7%: entra en corrección', en: '−3.7%: enters correction' } },
    ],
  },
  {
    id: 'act3a', camera: 'crowd', mood: 'cheer', section: S.act3, panel: 'act', date: '2026-11-23',
    range: [7, 7],
    bubbles: {
      es: ['Lunes 23: giro total. El directorio de Nvidia vuelve a poner a Huang como CEO.', 'Nvidia vuela más de 30% en un día y el S&P sube 4,7%: su mejor día desde abril de 2025.', '¡Recuperamos más de la mitad de la caída de la semana en una sola jornada!'],
      en: ["Monday the 23rd: total reversal. Nvidia's board reinstates Huang as CEO.", 'Nvidia soars more than 30% in a day and the S&P jumps 4.7%: its best day since April 2025.', "We won back more than half of last week's drop in a single session!"],
    },
    stats: [
      { label: { es: 'S&P 500 el 23/11', en: 'S&P 500 on Nov 23' }, value: (f) => f.pct(7237.17 / 6910.39 - 1) },
      { label: { es: 'Nasdaq el 23/11', en: 'Nasdaq on Nov 23' }, value: (f) => f.pct(24089.56 / 22617.73 - 1) },
      { label: { es: 'Nvidia en un día', en: 'Nvidia in one day' }, value: () => '+30%+' },
    ],
    toasts: [
      { icon: '✔', who: 'Nvidia', text: { es: 'Huang vuelve como CEO', en: 'Huang is back as CEO' } },
      { icon: '▲', who: 'S&P 500', text: { es: '+4,7%: mejor día desde abril de 2025', en: '+4.7%: best day since April 2025' } },
    ],
  },
  {
    id: 'act3b', camera: 'board', mood: 'cheer', section: S.act3, panel: 'act', date: '2026-11-27',
    range: [8, 10],
    bubbles: {
      es: ['Miércoles 25, otro susto: inflación alta y aranceles. El S&P cae hasta 6.970 a la mañana…', '…pero aparecen compradores y cierra casi plano.', 'Viernes 27, media jornada: +1,6%. Cerramos 5,6% arriba del piso, pero todavía 3,9% abajo del 12.'],
      en: ['Wednesday the 25th, another scare: hot inflation and tariffs. The S&P sinks to 6,970 in the morning…', '…but buyers step in and it closes almost flat.', 'Friday the 27th, half-day session: +1.6%. We end 5.6% above the low, but still 3.9% below the 12th.'],
    },
    stats: [
      { label: { es: 'Mínimo intradía del 25/11', en: 'Intraday low, Nov 25' }, value: (f) => f.num(6970.11, 2) },
      { label: { es: 'S&P 500 desde el piso (20→27/11)', en: 'S&P 500 off the low (Nov 20 → 27)' }, value: (f) => f.pct(7297.49 / 6910.39 - 1) },
      { label: { es: 'S&P 500 en todo el período', en: 'S&P 500, whole period' }, value: (f) => f.pct(7297.49 / 7592.4 - 1) },
    ],
    toasts: [
      { icon: '!', who: 'PCE', text: { es: 'Inflación alta: susto a la apertura', en: 'Hot inflation: scare at the open' } },
      { icon: '▲', who: 'S&P 500', text: { es: '+1,6% en media jornada (provisional)', en: '+1.6% in a half day (provisional)' } },
    ],
  },
  {
    id: 'context', camera: 'boss2', mood: 'think', section: S.context, panel: 'context', date: '2026-11-27',
    bubbles: {
      es: ['Dos fuerzas de fondo explican tanto nervio.', 'Una: inflación alta. El mercado le da más de 90% de chances a que la Fed SUBA las tasas en diciembre.', 'Dos: el mercado depende de la IA. Pocas empresas gigantes deciden hacia dónde va todo.'],
      en: ['Two big-picture forces explain all the nerves.', 'One: high inflation. Markets see a 90%+ chance the Fed RAISES rates in December.', 'Two: the market leans on AI. A handful of giant companies set the direction for everything.'],
    },
  },
  {
    id: 'facts', camera: 'wide', mood: 'cheer', section: S.facts, panel: 'facts', date: '2026-11-27',
    bubbles: {
      es: ['Y para cerrar la historia, cuatro datos que llaman la atención.'],
      en: ['And to wrap up the story, four facts that stand out.'],
    },
  },
  {
    id: 'method', camera: 'boss', mood: 'calm', section: S.method, panel: 'method', date: '2026-11-27',
    bubbles: {
      es: ['¿Cómo se hizo este análisis? Con Claude, de punta a punta.', 'Pero con una regla: ningún número sin verificarlo en una fuente oficial.'],
      en: ['How was this analysis made? With Claude, end to end.', 'But with one rule: no number goes in without checking it against an official source.'],
    },
  },
  {
    id: 'sources', camera: 'boss2', mood: 'calm', section: S.sources, panel: 'sources', date: '2026-11-27',
    bubbles: {
      es: ['Estas son las fuentes, con el nivel de confianza de cada dato. Todo se puede chequear con un clic.'],
      en: ['Here are the sources, with a confidence level for each data point. Everything is one click away.'],
    },
  },
  {
    id: 'conclusion', camera: 'boss', mood: 'think', section: { es: 'Conclusión', en: 'Conclusion' }, panel: 'conclusion', date: '2026-11-27',
    bubbles: {
      es: [
        'Cierro con la conclusión. En 15 días el S&P perdió 3,9%: cayó 9% hasta el piso y recuperó un poco más de la mitad.',
        'La lección principal: el mercado está tan concentrado en la IA que el problema de una sola empresa se volvió el problema de todo el índice.',
        'El rebote fue fuerte, pero lo de fondo sigue igual: inflación alta y una Fed que se prepara para subir tasas.',
        'Lo próximo a mirar: Huang declara ante el Congreso el 1 de diciembre, y la Fed decide en su reunión de diciembre.',
      ],
      en: [
        "Let me wrap up. In 15 days the S&P lost 3.9%: it fell 9% to the low and won back a bit more than half.",
        "The main lesson: the market is so concentrated in AI that one company's problem became the whole index's problem.",
        'The rebound was strong, but the backdrop has not changed: high inflation and a Fed getting ready to raise rates.',
        "What to watch next: Huang appears before Congress on December 1, and the Fed decides at its December meeting.",
      ],
    },
  },
  {
    id: 'end', camera: 'title', mood: 'cheer', section: S.end, panel: 'end', date: '2026-11-27',
    bubbles: {
      es: ['¡Eso es todo, piso! Gracias por mirar.'],
      en: ["That's all, floor! Thanks for watching."],
    },
  },
]

export const PANELS = {
  es: {
    title: {
      kicker: 'Análisis de mercado · Noviembre 2026',
      title: '15 días en Wall Street',
      sub: 'Shock, desplome y rebote: la bolsa de EE.UU. del 12 al 27 de noviembre de 2026.',
      by: 'Análisis y presentación hechos con Claude · por Valentín Nogar',
      start: 'Comenzar',
    },
    keynumbers: {
      title: 'Números clave',
      cols: ['Índice', '12/11', 'Piso 20/11', '27/11', 'Caída', 'Rebote', 'Total'],
      vix: 'VIX (índice del miedo)',
      vixText: 'de 18,70 a 35,89: casi se duplicó',
      note: 'El Nasdaq, donde pesan más las tecnológicas, fue el que más cayó y el que más rebotó.',
    },
    chart: {
      title: 'La montaña rusa',
      acts: ['Shock', 'Desplome', 'Rebote'],
      note: 'Cierres diarios. La línea punteada del 27/11 es provisional.',
    },
    daily: {
      title: 'Diario de cada jornada',
      cols: ['Fecha', 'S&P 500', 'Día', 'VIX', 'Qué pasó'],
      events: {
        '2026-11-12': 'Renuncia Jensen Huang (Nvidia)',
        '2026-11-13': 'Inflación mayorista alta',
        '2026-11-16': 'Fuerte venta de tecnológicas',
        '2026-11-17': 'Nvidia presenta resultados',
        '2026-11-18': 'Quinta baja seguida',
        '2026-11-19': 'IPO de Anthropic; cae 2%',
        '2026-11-20': 'Piso: entra en corrección',
        '2026-11-23': 'Vuelve Huang: +4,7%',
        '2026-11-24': 'Leve baja',
        '2026-11-25': 'Susto a la mañana, cierra casi plano',
        '2026-11-27': 'Media jornada: suba',
      },
    },
    raw: {
      title: 'Datos crudos',
      tabs: ['S&P 500 (OHLC)', 'Índices', 'Nvidia'],
      ohlc: ['Fecha', 'Apertura', 'Máximo', 'Mínimo', 'Cierre', 'Volumen'],
      idx: ['Fecha', 'S&P 500', 'Dow Jones', 'Nasdaq', 'VIX'],
      nvda: ['Fecha', 'Apertura', 'Máximo', 'Mínimo', 'Cierre', 'Día', 'Volumen'],
      candles: 'Velas diarias del S&P 500 (verde: cerró arriba de la apertura; rojo: abajo) y volumen operado.',
      nvdaNote: 'Del 23/11 en adelante Yahoo todavía no publica la serie de Nvidia: el 23/11 la prensa reporta +31,5%.',
      ohlcNote: 'Volumen en miles de millones de acciones. El 27/11 solo tiene cierre (provisional, de prensa).',
      download: 'Descargar CSV',
    },
    statsP: {
      title: 'Estadísticas del período',
      cols: ['', 'S&P 500', 'Dow Jones', 'Nasdaq'],
      rows: { updown: 'Días en suba / baja', best: 'Mejor día', worst: 'Peor día', avgAbs: 'Movimiento diario promedio', vol: 'Volatilidad diaria (desvío)', annVol: 'Volatilidad anualizada', mdd: 'Caída máxima (cierre a cierre)' },
      market: 'Mercado (S&P 500)',
      tiles: {
        maxVol: 'Volumen del 20/11 vs. promedio del período',
        maxRange: 'Mayor rango intradía (20/11, máx. − mín.)',
        avgRange: 'Rango intradía promedio',
        intraday: 'Mínimo intradía vs. 12/11',
        corrNas: 'Correlación diaria S&P 500 – Nasdaq',
        corrVix: 'Correlación diaria S&P 500 – VIX',
        nasVsSp: 'Volatilidad del Nasdaq vs. S&P 500',
      },
      nvda: 'Nvidia (12 al 20/11)',
      nvdaTiles: {
        total: 'Variación 11/11 → 20/11',
        streak: 'Jornadas en baja',
        worst: 'Peor día (20/11)',
        vol12: 'Volumen del 12/11 vs. promedio de 30 días',
        beta: 'Beta vs. S&P 500 (7 jornadas)',
      },
      note: 'Calculado en código a partir de los cierres de FRED/Yahoo. Volatilidad = desvío estándar de las variaciones diarias (anualizada × √252). Con 7 a 11 jornadas, las correlaciones y la beta son indicativas.',
    },
    actRaw: { cols: ['Fecha', 'S&P 500', 'Dow', 'Nasdaq', 'VIX', 'NVDA'], vol: 'Vol.', range: 'Rango' },
    actWindow: 'Lo que pasó',
    context: {
      title: 'Contexto de fondo',
      fed: { h: 'Inflación alta, Fed en modo suba', p: 'Los futuros de tasas daban más de 90% de probabilidad de una suba de 0,25 puntos en diciembre. Es lo contrario de lo que el mercado esperaba a principios de año.', big: '+90%', bigLabel: 'chance de suba de tasas' },
      ai: { h: 'Un mercado muy dependiente de la IA', p: 'La gran duda: ¿la IA va a generar suficiente ganancia para justificar inversiones enormes y precios tan altos? Por eso una noticia sobre una sola empresa movió a todo el mercado.', big: '1', bigLabel: 'empresa movió todo el índice' },
    },
    facts: {
      title: '4 datos que llaman la atención',
      items: [
        { big: '11 días', h: 'Ida y vuelta de Nvidia', p: 'Renuncia, desplome, regreso y más de +30% en un solo día.' },
        { big: 'Récord', h: 'La mayor IPO de la historia', p: 'Anthropic salió a la bolsa en plena caída del mercado.' },
        { big: '×1,9', h: 'El miedo casi se duplicó', p: 'El VIX pasó de 18,70 a 35,89 en 6 jornadas.' },
        { big: '18 meses', h: 'Del peor al mejor', p: 'Peor semana en más de 18 meses y, enseguida, el mejor día desde abril de 2025.' },
      ],
    },
    method: {
      title: 'Cómo hice el análisis',
      steps: [
        { h: 'Plan', p: 'Definí el período (12 al 27/11) y qué contar: números, causas y contexto.' },
        { h: 'Investigación', p: 'Claude buscó en la web los cierres diarios (AP), las causas de cada día (CNBC, Zacks, Barchart) y el contexto (Fed, IPO).' },
        { h: 'Verificación cruzada', p: 'Comparé cada cierre en FRED y en Yahoo Finance: coincidieron exactos hasta el 25/11.' },
        { h: 'Corrección', p: 'Tres cierres que habíamos estimado se reemplazaron por los oficiales. El del 27/11 queda marcado como provisional.' },
        { h: 'Cálculo', p: 'Las estadísticas (volatilidad, correlaciones, caída máxima, beta) se calculan en código desde los datos crudos, no las estima la IA. El CSV se puede descargar.' },
        { h: 'Storytelling', p: 'Ordené los datos en tres actos (shock, desplome y rebote) para que se entienda sin saber de finanzas.' },
        { h: 'Construcción', p: 'Claude programó la escena 3D en React Three Fiber; yo definí la estética, la estructura y revisé cada escena. Publicado en Vercel.' },
      ],
      me: 'Yo', meItems: 'Preguntas, criterio, diseño y revisión',
      ai: 'Claude', aiItems: 'Búsqueda, cálculos, verificación y código',
    },
    sources: {
      title: 'Fuentes y nivel de confianza',
      cols: ['Dato', 'Fuente', 'Confianza'],
      levels: { high: 'Alta', medium: 'Media-alta', pending: 'Pendiente' },
      note: 'Las causas de cada día son interpretación periodística; los números vienen de fuentes oficiales.',
    },
    conclusion: {
      title: 'Conclusión del análisis',
      verdict: 'Fueron 15 días de alta volatilidad: el mercado cayó 9% en una semana, recuperó más de la mitad y terminó 3,9% abajo. El rebote fue fuerte, pero las causas de fondo siguen abiertas.',
      blocks: [
        {
          h: '1. El balance: más bajas que subas, y un rebote que no alcanzó',
          p: 'Del 12 al 27/11 el S&P 500 perdió 3,9%, el Dow 2,9% y el Nasdaq 4,9%. El S&P cayó en 9 de las 11 jornadas. Del cierre del 12/11 al piso del 20/11 perdió 9,0%, y en el peor momento del día llegó a estar 9,3% abajo. Desde el piso recuperó 5,6%: un poco más de la mitad de lo perdido, pero no todo.',
          chips: ['S&P −3,9%', '9 de 11 días en baja', 'Caída máx. −9,0%', 'Rebote +5,6%'],
        },
        {
          h: '2. La causa principal: concentración en la IA',
          p: 'El detonante no fue un dato económico sino una noticia de una sola empresa. Nvidia cayó en las 7 jornadas del 12 al 20/11 (−27,7%) y se movió 2,8 veces lo que el S&P. El Nasdaq, más cargado de tecnológicas, fue 1,38 veces más volátil que el S&P, y los dos se movieron casi idénticos (correlación 0,99). Cuando pocas empresas pesan tanto, el problema de una se vuelve el problema del índice.',
          chips: ['Nvidia −27,7%', 'Beta 2,8', 'Nasdaq ×1,38 más volátil', 'Correlación 0,99'],
        },
        {
          h: '3. Los resultados no alcanzaron: pesó más la incertidumbre',
          p: 'Nvidia presentó ingresos por US$115.800 millones, más del doble que un año antes, y aun así cayó 2,9% al día siguiente. El mercado reaccionó más a quién conduce la empresa que a cuánto vende: el rebote más grande (+4,7% del S&P, +31,5% de Nvidia) llegó recién con la vuelta de Huang, no con los números.',
          chips: ['Ingresos +103% interanual', 'Nvidia −2,9% al día siguiente', 'S&P +4,7% con la vuelta de Huang'],
        },
        {
          h: '4. El miedo se puede medir',
          p: 'El VIX pasó de 18,70 a 35,89 (×1,9) y se movió casi en espejo con el S&P (correlación −0,96): cada caída de la bolsa vino con una suba del miedo. El volumen más alto del período (6,68 mil millones de acciones, 25% sobre el promedio) y el mayor rango del día (316 puntos) coincidieron con el piso del 20/11.',
          chips: ['VIX ×1,9', 'Correlación −0,96', 'Volumen +25% el 20/11'],
        },
        {
          h: '5. Lo que el rebote no resolvió',
          p: 'Las presiones de fondo siguen: la inflación mayorista subió 6,5% anual en octubre, el dato de inflación del 25/11 volvió a salir alto y el mercado le daba más de 90% de chances a una suba de tasas de la Fed en diciembre. Al 27/11 el S&P sigue 3,9% abajo del 12/11 y todavía por debajo de su máximo de octubre.',
          chips: ['PPI +6,5% anual', 'Fed: +90% de chances de suba', 'S&P aún bajo su máximo'],
        },
      ],
      watchH: 'Qué mirar en las próximas semanas',
      watch: [
        '1/12: Jensen Huang declara ante tres comités de la Cámara de Representantes (entrevista a puertas cerradas). El 2/12 declara el abogado general de Nvidia.',
        'La reunión de diciembre de la Fed: si confirma la suba de tasas que el mercado ya espera.',
        'Los próximos datos de inflación, que vienen saliendo altos.',
        'El cierre oficial del 27/11 en FRED y Yahoo, para confirmar el dato provisional.',
      ],
      limitsH: 'Límites de este análisis',
      limits: 'Son 11 jornadas: alcanza para describir lo que pasó, no para predecir. Las correlaciones y la beta con tan pocos datos son indicativas. Las causas de cada día son interpretación periodística; los números vienen de fuentes oficiales. No es una recomendación de inversión.',
    },
    end: {
      title: '¡Gracias!',
      p: 'Del shock al rebote en 15 días: el S&P 500 terminó 3,9% abajo, después de caer 9% y recuperar más de la mitad.',
      disclaimer: 'Esto no es una recomendación de inversión. Datos al 27/11/2026.',
    },
  },
  en: {
    title: {
      kicker: 'Market analysis · November 2026',
      title: '15 Days on Wall Street',
      sub: 'Shock, crash and rebound: the US stock market from November 12 to 27, 2026.',
      by: 'Analysis and presentation built with Claude · by Valentín Nogar',
      start: 'Start',
    },
    keynumbers: {
      title: 'Key numbers',
      cols: ['Index', 'Nov 12', 'Low Nov 20', 'Nov 27', 'Drop', 'Rebound', 'Total'],
      vix: 'VIX (fear gauge)',
      vixText: 'from 18.70 to 35.89: almost doubled',
      note: 'The tech-heavy Nasdaq fell the most and bounced the most.',
    },
    chart: {
      title: 'The roller coaster',
      acts: ['Shock', 'Crash', 'Rebound'],
      note: 'Daily closes. The dotted Nov 27 segment is provisional.',
    },
    daily: {
      title: 'Day-by-day log',
      cols: ['Date', 'S&P 500', 'Day', 'VIX', 'What happened'],
      events: {
        '2026-11-12': 'Jensen Huang resigns (Nvidia)',
        '2026-11-13': 'Hot wholesale inflation',
        '2026-11-16': 'Heavy tech selling',
        '2026-11-17': 'Nvidia reports earnings',
        '2026-11-18': 'Fifth straight loss',
        '2026-11-19': 'Anthropic IPO; market −2%',
        '2026-11-20': 'Low: enters correction',
        '2026-11-23': 'Huang returns: +4.7%',
        '2026-11-24': 'Slight dip',
        '2026-11-25': 'Morning scare, closes almost flat',
        '2026-11-27': 'Half-day session: gains',
      },
    },
    raw: {
      title: 'Raw data',
      tabs: ['S&P 500 (OHLC)', 'Indexes', 'Nvidia'],
      ohlc: ['Date', 'Open', 'High', 'Low', 'Close', 'Volume'],
      idx: ['Date', 'S&P 500', 'Dow Jones', 'Nasdaq', 'VIX'],
      nvda: ['Date', 'Open', 'High', 'Low', 'Close', 'Day', 'Volume'],
      candles: 'Daily S&P 500 candles (green: closed above the open; red: below) and traded volume.',
      nvdaNote: 'From Nov 23 on, Yahoo has not yet published the Nvidia series: the press reports +31.5% on Nov 23.',
      ohlcNote: 'Volume in billions of shares. Nov 27 has a close only (provisional, from the press).',
      download: 'Download CSV',
    },
    statsP: {
      title: 'Period statistics',
      cols: ['', 'S&P 500', 'Dow Jones', 'Nasdaq'],
      rows: { updown: 'Up / down days', best: 'Best day', worst: 'Worst day', avgAbs: 'Average daily move', vol: 'Daily volatility (std. dev.)', annVol: 'Annualized volatility', mdd: 'Max drawdown (close to close)' },
      market: 'Market (S&P 500)',
      tiles: {
        maxVol: 'Nov 20 volume vs. period average',
        maxRange: 'Largest intraday range (Nov 20, high − low)',
        avgRange: 'Average intraday range',
        intraday: 'Intraday low vs. Nov 12',
        corrNas: 'Daily correlation S&P 500 – Nasdaq',
        corrVix: 'Daily correlation S&P 500 – VIX',
        nasVsSp: 'Nasdaq volatility vs. S&P 500',
      },
      nvda: 'Nvidia (Nov 12–20)',
      nvdaTiles: {
        total: 'Change Nov 11 → Nov 20',
        streak: 'Down sessions',
        worst: 'Worst day (Nov 20)',
        vol12: 'Nov 12 volume vs. 30-day average',
        beta: 'Beta vs. S&P 500 (7 sessions)',
      },
      note: 'Computed in code from FRED/Yahoo closes. Volatility = standard deviation of daily changes (annualized × √252). With 7 to 11 sessions, correlations and beta are indicative.',
    },
    actRaw: { cols: ['Date', 'S&P 500', 'Dow', 'Nasdaq', 'VIX', 'NVDA'], vol: 'Vol.', range: 'Range' },
    actWindow: 'What happened',
    context: {
      title: 'The big picture',
      fed: { h: 'Hot inflation, a Fed ready to hike', p: 'Rate futures priced a 90%+ chance of a quarter-point hike in December. The opposite of what markets expected at the start of the year.', big: '90%+', bigLabel: 'odds of a rate hike' },
      ai: { h: 'A market that leans on AI', p: 'The big question: will AI generate enough profit to justify huge investments and sky-high valuations? That is why news about a single company moved the whole market.', big: '1', bigLabel: 'company moved the whole index' },
    },
    facts: {
      title: '4 standout facts',
      items: [
        { big: '11 days', h: "Nvidia's round trip", p: 'Resignation, crash, comeback and a 30%+ jump in a single day.' },
        { big: 'Record', h: 'The largest IPO in history', p: 'Anthropic went public in the middle of a market sell-off.' },
        { big: '×1.9', h: 'Fear almost doubled', p: 'The VIX went from 18.70 to 35.89 in 6 sessions.' },
        { big: '18 months', h: 'From worst to best', p: 'Worst week in more than 18 months, then the best day since April 2025.' },
      ],
    },
    method: {
      title: 'How I built the analysis',
      steps: [
        { h: 'Plan', p: 'Set the period (Nov 12–27) and what to cover: numbers, causes and context.' },
        { h: 'Research', p: 'Claude searched the web for daily closes (AP), what drove each day (CNBC, Zacks, Barchart) and context (Fed, IPO).' },
        { h: 'Cross-check', p: 'I compared every close in FRED and Yahoo Finance: they matched exactly through Nov 25.' },
        { h: 'Correction', p: 'Three closes we had estimated were replaced with official figures. Nov 27 stays flagged as provisional.' },
        { h: 'Calculation', p: 'The statistics (volatility, correlations, max drawdown, beta) are computed in code from the raw data, not estimated by the AI. The CSV is downloadable.' },
        { h: 'Storytelling', p: 'I organized the data into three acts (shock, crash, rebound) so it makes sense without a finance background.' },
        { h: 'Build', p: 'Claude coded the 3D scene in React Three Fiber; I defined the look, the structure and reviewed every scene. Deployed on Vercel.' },
      ],
      me: 'Me', meItems: 'Questions, judgment, design and review',
      ai: 'Claude', aiItems: 'Search, calculations, verification and code',
    },
    sources: {
      title: 'Sources & confidence',
      cols: ['Data', 'Source', 'Confidence'],
      levels: { high: 'High', medium: 'Medium-high', pending: 'Pending' },
      note: 'What drove each day is journalistic interpretation; the numbers come from official sources.',
    },
    conclusion: {
      title: 'Conclusion of the analysis',
      verdict: 'Fifteen days of high volatility: the market fell 9% in a week, won back more than half and ended 3.9% lower. The rebound was strong, but the underlying causes are still unresolved.',
      blocks: [
        {
          h: '1. The balance: more down days than up, and a rebound that fell short',
          p: 'From Nov 12 to 27 the S&P 500 lost 3.9%, the Dow 2.9% and the Nasdaq 4.9%. The S&P fell in 9 of 11 sessions. From the Nov 12 close to the Nov 20 low it lost 9.0%, and at its intraday worst it was 9.3% down. From the low it recovered 5.6%: a bit more than half of the loss, but not all of it.',
          chips: ['S&P −3.9%', '9 of 11 days down', 'Max drawdown −9.0%', 'Rebound +5.6%'],
        },
        {
          h: '2. The main cause: concentration in AI',
          p: 'The trigger was not economic data but news about a single company. Nvidia fell in all 7 sessions from Nov 12 to 20 (−27.7%) and moved 2.8 times as much as the S&P. The tech-heavy Nasdaq was 1.38 times as volatile as the S&P, and the two moved almost identically (0.99 correlation). When a few companies weigh this much, one company\'s problem becomes the index\'s problem.',
          chips: ['Nvidia −27.7%', 'Beta 2.8', 'Nasdaq ×1.38 volatility', '0.99 correlation'],
        },
        {
          h: '3. Strong results were not enough: uncertainty weighed more',
          p: 'Nvidia reported US$115.8 billion in revenue, more than double a year earlier, and still fell 2.9% the next day. The market reacted more to who leads the company than to how much it sells: the biggest rebound (S&P +4.7%, Nvidia +31.5%) came only with Huang\'s return, not with the numbers.',
          chips: ['Revenue +103% YoY', 'Nvidia −2.9% next day', 'S&P +4.7% on Huang\'s return'],
        },
        {
          h: '4. Fear can be measured',
          p: 'The VIX went from 18.70 to 35.89 (×1.9) and moved almost as a mirror image of the S&P (−0.96 correlation): every drop in stocks came with a rise in fear. The highest volume of the period (6.68 billion shares, 25% above average) and the widest daily range (316 points) both landed on the Nov 20 low.',
          chips: ['VIX ×1.9', '−0.96 correlation', 'Volume +25% on Nov 20'],
        },
        {
          h: '5. What the rebound did not fix',
          p: 'The underlying pressures remain: wholesale inflation rose 6.5% year over year in October, the Nov 25 inflation reading came in hot again, and markets saw a 90%+ chance of a Fed rate hike in December. As of Nov 27 the S&P is still 3.9% below Nov 12 and below its October peak.',
          chips: ['PPI +6.5% YoY', 'Fed: 90%+ odds of a hike', 'S&P still below peak'],
        },
      ],
      watchH: 'What to watch in the coming weeks',
      watch: [
        'Dec 1: Jensen Huang appears before three House committees (closed-door interview). Nvidia\'s general counsel follows on Dec 2.',
        'The Fed\'s December meeting: whether it delivers the hike markets already expect.',
        'The next inflation readings, which keep coming in hot.',
        'The official Nov 27 close in FRED and Yahoo, to confirm the provisional figure.',
      ],
      limitsH: 'Limits of this analysis',
      limits: 'This covers 11 sessions: enough to describe what happened, not to predict. With so few data points, correlations and beta are indicative. What drove each day is journalistic interpretation; the numbers come from official sources. This is not investment advice.',
    },
    end: {
      title: 'Thank you!',
      p: 'From shock to rebound in 15 days: the S&P 500 ended 3.9% lower, after falling 9% and winning back more than half.',
      disclaimer: 'This is not investment advice. Data as of 11/27/2026.',
    },
  },
}
