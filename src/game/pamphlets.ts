import { ActId, PamphletDef } from './types';

export const HISTORICAL_PAMPHLETS: PamphletDef[] = [
  // ==================== ACTO I: RÍO GALLEGOS (NOVIEMBRE DE 1920) ====================
  {
    id: 'pamphlet_1_1',
    actId: 1,
    x: 685,
    y: 538,
    publication: 'Sociedad Obrera de Río Gallegos · F.O.R.A.',
    quoteSource: 'Documento histórico · Primer Pliego de Condiciones de los peones rurales (noviembre de 1920)',
    dateLabel: 'Noviembre de 1920',
    title: 'El Pliego de Condiciones: velas y botiquín en castellano',
    excerpt:
      '«Pieza higiénica para no más de tres hombres, catre de hierro, un paquete de velas por mes a cada peón, botiquín con instrucciones en castellano, descanso dominical y salario mínimo de $100 en moneda nacional.»',
    historicalNote:
      'En las estancias laneras de Santa Cruz, los peones dormían hacinados en galpones sin calefacción, cobraban en vales o moneda chilena devaluada y debían comprar de su propio bolsillo las velas para alumbrarse en las largas noches australes. El reclamo de un botiquín con instrucciones en castellano respondía a que muchas estancias de capital británico solo disponían de folletos en inglés.',
    locationHint: 'Acto I · Cajones del Muelle de Río Gallegos',
  },
  {
    id: 'pamphlet_1_2',
    actId: 1,
    x: 2475,
    y: 538,
    publication: 'Sociedad Obrera de Oficios Varios · Santa Cruz',
    quoteSource: 'Registro sindical · Comunicados de la Sociedad Obrera de Río Gallegos (1920)',
    dateLabel: 'Julio – Noviembre de 1920',
    title: 'La Sociedad Obrera y el conflicto portuario',
    excerpt:
      '«Ningún vapor será cargado ni descargado mientras permanezcan clausurados nuestros locales y detenidos los delegados de la huelga.»',
    historicalNote:
      'A mediados de 1920, la Sociedad Obrera de Río Gallegos —con el delegado gallego Antonio Soto como secretario general— articuló a estibadores portuarios, carreros, peones de playa, mozos de hotel y trabajadores rurales. Tras la prohibición policial de un acto en memoria de Francisco Ferrer y el arresto de militantes, el sindicato declaró el boicot y la huelga general en puertos y galpones.',
    locationHint: 'Acto I · Fardos de lana en el Barrio de Galpones',
  },
  {
    id: 'pamphlet_1_3',
    actId: 1,
    x: 4165,
    y: 538,
    publication: 'Crónica Austral · Prensa Obrera',
    quoteSource: 'Testimonio histórico · Conflictos rurales de Santa Cruz (fines de 1920)',
    dateLabel: 'Noviembre de 1920',
    title: 'Estancieros, policía territorial y Liga Patriótica',
    excerpt:
      '«Cuando la lana quedó detenida en los galpones, los dueños de la tierra exigieron gendarmes, allanamientos y brigadas armadas contra el sindicato.»',
    historicalNote:
      'Ante la caída internacional del precio de la lana tras la Primera Guerra Mundial, las grandes firmas latifundistas agrupadas en la Sociedad Rural de Santa Cruz rechazaron el pliego obrero. Con respaldo del gobernador interino Edelmiro Correa Falcón, la policía territorial y brigadas locales de la Liga Patriótica Argentina hostigaron a los delegados, allanaron el local obrero y escoltaron rompehuelgas.',
    locationHint: 'Acto I · Carro rural antes del Retén Policial',
  },

  // ==================== ACTO II: LA ESTEPA Y LAS ESTANCIAS (OCTUBRE–NOVIEMBRE DE 1921) ====================
  {
    id: 'pamphlet_2_1',
    actId: 2,
    x: 1852,
    y: 542,
    publication: 'Convenio Laboral de Santa Cruz · Febrero de 1921',
    quoteSource: 'Registro histórico · Laudo arbitral de Río Gallegos (22 de febrero de 1921)',
    dateLabel: 'Febrero – Septiembre de 1921',
    title: 'El convenio de febrero de 1921 y las listas negras',
    excerpt:
      '«Los estancieros abonarán salarios en moneda nacional, proveerán vivienda seca, catres, velas y botiquín en castellano, y se comprometen a no tomar represalias contra los huelguistas.»',
    historicalNote:
      'La primera huelga concluyó en febrero de 1921 con un triunfo parcial obrero tras la mediación del teniente coronel Héctor Benigno Varela y el gobernador Ángel Ignacio Yza. Sin embargo, apenas se retiró la tropa en mayo, los grandes estancieros nucleados en la Sociedad Rural desconocieron el convenio: pagaron nuevamente en vales, despidieron a los delegados y difundieron listas negras en toda la estepa para impedirles conseguir trabajo.',
    locationHint: 'Acto II · Fardos de lana en el Cruce de la Estepa',
  },
  {
    id: 'pamphlet_2_2',
    actId: 2,
    x: 6712,
    y: 540,
    publication: 'Sociedad Obrera de Oficios Varios · Santa Cruz',
    quoteSource: 'Documento de campaña · Vales firmados por las columnas rurales (noviembre de 1921)',
    dateLabel: 'Octubre – Noviembre de 1921',
    title: 'Los vales firmados por la Sociedad Obrera',
    excerpt:
      '«Recibimos de la administración víveres secos, yerba y caballada para la columna en huelga. El presente vale será saldado por la Sociedad Obrera al cumplirse el convenio firmado.»',
    historicalNote:
      'Contra la propaganda patronal y de la prensa porteña que tildaba a los peones de «bandoleros», las columnas encabezadas por Antonio Soto y José «Facón Grande» Font mantuvieron una estricta disciplina interna: prohibieron el alcohol, impidieron el saqueo y dejaron recibos escritos y firmados por cada caballo, oveja o ración tomada en las estancias para sostener la huelga.',
    locationHint: 'Acto II · Cajones de Estancia La Flor',
  },
  {
    id: 'pamphlet_2_3',
    actId: 2,
    x: 9650,
    y: 540,
    publication: 'Manifiesto Rural · F.O.R.A. Santa Cruz',
    quoteSource: 'Crónica histórica · Segunda huelga rural y regreso del 10° de Caballería (noviembre de 1921)',
    dateLabel: 'Noviembre de 1921',
    title: 'Segunda huelga general y envío del 10° de Caballería',
    excerpt:
      '«Clausurados nuestros locales y perseguidos los delegados, la estepa entera detiene la esquila hasta que se cumpla la palabra empeñada y queden libres los presos.»',
    historicalNote:
      'En octubre de 1921 la Sociedad Obrera lanzó la segunda huelga general paralizando la esquila en todo el territorio de Santa Cruz. Presionado por la Sociedad Rural, la Liga Patriótica y las legaciones británica y chilena, el gobierno nacional despachó nuevamente al 10° de Caballería al mando de Varela, que desembarcó en Río Gallegos el 10 de noviembre con instrucciones drásticas de represión.',
    locationHint: 'Acto II · Fardos de lana en Estancia El Tero',
  },

  // ==================== ACTO III: USHUAIA (1918) ====================
  {
    id: 'pamphlet_3_1',
    actId: 3,
    x: 695,
    y: 420,
    publication: 'Grito de Alcorta · Movimiento Agrario y F.O.M.',
    quoteSource: 'Cita textual · Proclama de la Comisión de Huelga de Alcorta (junio de 1912)',
    dateLabel: '1912 – 1917',
    title: 'Huelgas Ferroviarias, del Campo y de los Puertos',
    excerpt:
      '«No hemos podido pagar nuestras deudas y el comercio, salvo algunas honrosas excepciones, nos niega la libreta. Seguimos ilusionados con una buena cosecha, y ella ha llegado, pero continuamos en la miseria.»',
    historicalNote:
      'El Grito de Alcorta (1912) sacudió el campo santafesino y pampeano contra los contratos abusivos de arrendamiento, mientras las huelgas ferroviarias de 1912 y 1917 («La Fraternidad» y la FOF) y los conflictos de la Federación Obrera Marítima (FOM, encabezada por Francisco García) demostraron el poder estratégico del transporte y los puertos patagónicos en vísperas de 1918.',
    locationHint: 'Acto III · Cornisa sobre los talleres',
  },
  {
    id: 'pamphlet_3_2',
    actId: 3,
    x: 2665,
    y: 440,
    publication: 'Simón Radowitzky · Penal de Ushuaia',
    quoteSource: 'Cita textual · Carta de Simón Radowitzky a la F.O.R.A. (25 de octubre de 1927)',
    dateLabel: '1911 – 1927',
    title: 'El Presidio del Fin del Mundo y la Solidaridad',
    excerpt:
      '«Sin esperanza, pero resignado, enfermo y debilitado, pero con valor, esperaba tranquilamente en mi larga y silenciosa reclusión entre cuatro paredes, sin ver la luz del día, sin poder hablar a nadie, esperaba tranquilamente y con firmeza la muerte...»',
    historicalNote:
      'Simón Radowitzky —salvado de la pena de muerte por ser menor de edad— fue confinado en el Presidio de Ushuaia desde 1911 como el recluso 155, soportando aislamiento, trabajo forzado en el Monte Susana y tormentos denunciados en Buenos Aires. En noviembre de 1918, militantes como Apolinario Barrera, Salvadora Medina Onrubia y trabajadores marítimos organizaron una audaz fuga por el Canal Beagle, antes de su recaptura días después en Chile.',
    locationHint: 'Acto III · Cornisa del patio central',
  },
  {
    id: 'pamphlet_3_3',
    actId: 3,
    x: 5365,
    y: 405,
    publication: 'La Protesta · Semana Trágica',
    quoteSource: 'Cita textual · Diario «La Protesta» (enero de 1919)',
    dateLabel: 'Diciembre 1918 – Enero 1919',
    title: 'Vísperas de la Semana Trágica de 1919',
    excerpt:
      '«El crimen de las fuerzas policiales, embriagadas por el gobierno y Vasena, clama una explosión revolucionaria.»',
    historicalNote:
      'A fines de 1918, mientras crecía la agitación por la libertad de Radowitzky y los presos sociales, estalló la huelga en los talleres metalúrgicos Pedro Vasena e Hijos en reclamo de la jornada de 8 horas y descanso dominical. En enero de 1919, la represión policial y parapolicial desencadenó la Semana Trágica: una insurrección obrera y huelga general que paralizó Buenos Aires y dejó cientos de trabajadores asesinados.',
    locationHint: 'Acto III · Acantilados antes del muelle',
  },

  // ==================== ACTO EXTRA: CAMPAÑA POR LA LIBERACIÓN (1920–1930) ====================
  {
    id: 'pamphlet_4_1',
    actId: 4,
    x: 910,
    y: 375,
    publication: 'Campaña Pro-Indulto · Comités y Prensa',
    dateLabel: '1920 – 14 de Abril de 1930',
    title: 'Salvadora Medina Onrubia y la Campaña por la Libertad',
    historicalNote:
      'Tras la fuga fallida de 1918, la escritora y militante anarquista Salvadora Medina Onrubia encabezó comités pro-presos, actos callejeros y gestiones directas ante Hipólito Yrigoyen. Al clamor libertario de la FORA, «La Protesta» y «La Antorcha» se sumaron organizaciones con métodos distintos —como el Partido Socialista desde «La Vanguardia» y el Partido Comunista, fundado en 1918, a través del Socorro Rojo— que, aun rechazando el atentado individual, denunciaron veinte años de tormento y reclamaron el indulto, finalmente firmado el 14 de abril de 1930.',
    locationHint: 'Acto extra · Cornisa sobre Boedo',
  },
  {
    id: 'pamphlet_4_2',
    actId: 4,
    x: 3685,
    y: 345,
    publication: 'Liga Patriótica Argentina · Estatutos',
    quoteSource: 'Documento original · Estatutos de la Liga Patriótica Argentina (abril de 1919)',
    dateLabel: '1919 – 1930',
    title: 'La Liga Patriótica Argentina y las Brigadas Patronales',
    excerpt:
      '«Los miembros de la Liga se comprometen, bajo su fe y honor de argentinos, a cooperar por todos los medios a su alcance, e impedir: [...] 2° Las conferencias públicas y en locales cerrados no permitidos sobre temas anarquistas y maximalistas que entrañen un peligro para nuestra nacionalidad.»',
    historicalNote:
      'Surgida durante la Semana Trágica de enero de 1919 y presidida por Manuel Carlés, la Liga Patriótica Argentina reunió a jóvenes de elite, militares retirados y rompehuelgas financiados por sectores patronales. Sus brigadas armadas hostigaron mítines, destrozaron imprentas de periódicos y atacaron locales obreros durante toda la década de 1920, enfrentando la resistencia organizada de militantes socialistas, comunistas y anarquistas —denunciada tanto desde «La Vanguardia» como desde «La Protesta» y el Socorro Rojo.',
    locationHint: 'Acto extra · Tejados frente a las recovas',
  },
];

export function getPamphletsForAct(actId: ActId): PamphletDef[] {
  return HISTORICAL_PAMPHLETS.filter((p) => p.actId === actId);
}

export interface EpilogueSection {
  period: string;
  text: string;
}

export const HISTORICAL_EPILOGUE: {
  subtitle: string;
  title: string;
  intro: string;
  sections: EpilogueSection[];
} = {
  subtitle: 'Epílogo histórico · Noviembre de 1918 – 1956',
  title: 'Del Canal Beagle a la memoria obrera',
  intro:
    'Tras burlar los reflectores y la ventisca de Ushuaia junto a Apolinario Barrera, el bote se abre paso entre las aguas heladas del Canal Beagle. En la historia real, su fuga se volvió un símbolo imborrable de solidaridad libertaria frente al encierro del fin del mundo.',
  sections: [
    {
      period: '7 de noviembre de 1918 · 5 días libre',
      text: 'Simón y Apolinario cruzaron el Beagle por aguas australes, pero tras cinco días de fuga fueron interceptados en la costa chilena cerca de Punta Arenas; luego permaneció detenido más de dos semanas en Chile hasta ser devuelto al penal de Ushuaia bajo estricto aislamiento.',
    },
    {
      period: '14 de abril de 1930 · El indulto',
      text: 'Una vasta campaña popular, obrera y estudiantil bajo la consigna «¡Libertad a Radowitzky!» obligó al presidente Hipólito Yrigoyen a firmar el indulto tras más de veinte años de presidio.',
    },
    {
      period: '1931–1956 · Uruguay, España y México',
      text: 'Expulsado al Uruguay, sobrevivió a las cárceles de la dictadura de Terra, combatió junto a las columnas libertarias durante la Revolución Española (1936–1939) y falleció en Ciudad de México el 29 de febrero de 1956.',
    },
  ],
};
