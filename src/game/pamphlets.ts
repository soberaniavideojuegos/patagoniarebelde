import { ActId, PamphletDef } from './types';

export const HISTORICAL_PAMPHLETS: PamphletDef[] = [
  // ==================== ACTO I: RÍO GALLEGOS (NOVIEMBRE DE 1920) ====================
  {
    id: 'pamphlet_1_1',
    actId: 1,
    x: 685,
    y: 538,
    publication: 'Sociedad Obrera de Río Gallegos · F.O.R.A.',
    quoteSource: 'Síntesis histórica · Primer Pliego de Condiciones de los peones rurales (noviembre de 1920)',
    dateLabel: 'Noviembre de 1920',
    title: 'El Pliego de Condiciones: velas y botiquín en castellano',
    excerpt:
      'Pieza higiénica para no más de tres hombres, catre de hierro, un paquete de velas por mes a cada peón, botiquín con instrucciones en castellano, descanso dominical y salario mínimo de $100 en moneda nacional.',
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
    quoteSource: 'Síntesis histórica · Comunicados de la Sociedad Obrera de Río Gallegos (1920)',
    dateLabel: 'Julio – Noviembre de 1920',
    title: 'La Sociedad Obrera y el conflicto portuario',
    excerpt:
      'Ningún vapor será cargado ni descargado mientras permanezcan clausurados nuestros locales y detenidos los delegados de la huelga.',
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
    quoteSource: 'Síntesis histórica · Conflictos rurales de Santa Cruz (fines de 1920)',
    dateLabel: 'Noviembre de 1920',
    title: 'Estancieros, policía territorial y Liga Patriótica',
    excerpt:
      'Cuando la lana quedó detenida en los galpones, los dueños de la tierra exigieron gendarmes, allanamientos y brigadas armadas contra el sindicato.',
    historicalNote:
      'Ante la caída internacional del precio de la lana tras la Primera Guerra Mundial, las grandes firmas latifundistas agrupadas en la Sociedad Rural de Santa Cruz rechazaron el pliego obrero. Con respaldo del gobernador interino Edelmiro Correa Falcón —quien era además secretario de la propia Sociedad Rural—, la policía territorial y brigadas locales de la Liga Patriótica Argentina hostigaron a los delegados, allanaron el local obrero y escoltaron rompehuelgas. Como documentó Osvaldo Bayer, mientras la Liga Patriótica y los estancieros invocaban el patriotismo acusando de «agitadores extranjeros» a peones chilenos y delegados españoles, buena parte de las tierras de Santa Cruz estaba concentrada en enormes latifundios británicos y grandes consorcios laneros.',
    locationHint: 'Acto I · Carro rural antes del Retén Policial',
  },

  // ==================== ACTO II: LA ESTEPA Y LAS ESTANCIAS (OCTUBRE–NOVIEMBRE DE 1921) ====================
  {
    id: 'pamphlet_2_1',
    actId: 2,
    x: 2410,
    y: 595,
    publication: 'Convenio Laboral de Santa Cruz · Febrero de 1921',
    quoteSource: 'Síntesis histórica · Laudo arbitral de Río Gallegos (22 de febrero de 1921)',
    dateLabel: 'Febrero – Septiembre de 1921',
    title: 'El convenio de febrero de 1921 y las listas negras',
    excerpt:
      'Los estancieros abonarán salarios en moneda nacional, proveerán vivienda seca, catres, velas y botiquín en castellano, y se comprometen a no tomar represalias contra los huelguistas.',
    historicalNote:
      'La primera huelga concluyó en febrero de 1921 con un triunfo parcial obrero tras la mediación del teniente coronel Héctor Benigno Varela y el gobernador Ángel Ignacio Yza. Sin embargo, apenas se retiró la tropa en mayo, los grandes estancieros nucleados en la Sociedad Rural desconocieron el convenio: pagaron nuevamente en vales, despidieron a los delegados y difundieron listas negras en toda la estepa para impedirles conseguir trabajo.',
    locationHint: 'Acto II · Camino llano rumbo a Estancia Bella Vista',
  },
  {
    id: 'pamphlet_2_2',
    actId: 2,
    x: 9740,
    y: 595,
    publication: 'Sociedad Obrera de Oficios Varios · Santa Cruz',
    quoteSource: 'Síntesis histórica · Vales firmados por las columnas rurales (noviembre de 1921)',
    dateLabel: 'Octubre – Noviembre de 1921',
    title: 'Los vales firmados por la Sociedad Obrera',
    excerpt:
      'Recibimos de la administración víveres secos, yerba y caballada para la columna en huelga. El presente vale será saldado por la Sociedad Obrera al cumplirse el convenio firmado.',
    historicalNote:
      'Contra la propaganda patronal y de la prensa porteña que tildaba a los peones de «bandoleros», las columnas encabezadas por Antonio Soto y José «Facón Grande» Font mantuvieron una estricta disciplina interna: prohibieron el alcohol, impidieron el saqueo y dejaron recibos escritos y firmados por cada caballo, oveja o ración tomada en las estancias para sostener la huelga.',
    locationHint: 'Acto II · Frente al galpón de Estancia El Cóndor',
  },
  {
    id: 'pamphlet_2_3',
    actId: 2,
    x: 15740,
    y: 595,
    publication: 'Manifiesto Rural · F.O.R.A. Santa Cruz',
    quoteSource: 'Síntesis histórica · Segunda huelga rural y regreso del 10° de Caballería (noviembre de 1921)',
    dateLabel: 'Noviembre de 1921',
    title: 'Segunda huelga general y envío del 10° de Caballería',
    excerpt:
      'Clausurados nuestros locales y perseguidos los delegados, la estepa entera detiene la esquila hasta que se cumpla la palabra empeñada y queden libres los presos.',
    historicalNote:
      'En octubre de 1921 la Sociedad Obrera lanzó la segunda huelga general paralizando la esquila en todo el territorio de Santa Cruz. La retórica patronal de «defensa de la patria» contra peones chilenos y trabajadores inmigrantes encubría la presión directa de compañías británicas, legaciones extranjeras y grandes terratenientes sobre el gobierno nacional, que despachó nuevamente al 10° de Caballería al mando de Varela, desembarcado en Río Gallegos el 10 de noviembre con instrucciones drásticas de represión.',
    locationHint: 'Acto II · Frente al galpón de Estancia El Tero',
  },

  // ==================== ACTO III: TEHUELCHES Y JARAMILLO (20–22 DE DICIEMBRE DE 1921) ====================
  {
    id: 'pamphlet_3_1',
    actId: 3,
    x: 1905,
    y: 544,
    publication: 'Columna del Norte · Carreros de Puerto Deseado',
    quoteSource: 'Síntesis histórica · La columna de José «Facón Grande» Font (diciembre de 1921)',
    dateLabel: 'Noviembre – Diciembre de 1921',
    title: 'José «Facón Grande» Font y los carreros del norte',
    excerpt:
      'Nos llaman bandoleros porque pedimos jornal digno y que no nos roben en la balanza ni con vales sin valor. Cada caballo y cada oveja que tomamos llevan su vale firmado.',
    historicalNote:
      'Entre Puerto Deseado, Pico Truncado y Las Heras, el carrero entrerriano José «Facón Grande» Font encabezó una de las columnas más disciplinadas de la huelga rural de 1921. Respetado por su palabra y su facón al cinto, mantuvo el orden en los campamentos y coordinó la marcha ferroviaria hacia el sur para unirse con los peones de Antonio Soto.',
    locationHint: 'Acto III · Fardos de lana en el Campamento de Carreros',
  },
  {
    id: 'pamphlet_3_2',
    actId: 3,
    x: 3510,
    y: 474,
    publication: 'Ferrocarril Patagónico · Estación Tehuelches',
    quoteSource: 'Síntesis histórica · Combate de Estación Tehuelches (21 de diciembre de 1921)',
    dateLabel: '21 de diciembre de 1921',
    title: 'El combate de Tehuelches y la llegada del 10° de Caballería',
    excerpt:
      'Al ver bajar gente armada del tren, creímos que era otra partida de policía brava. Cuando sonaron los Mauser comprendimos que peleábamos contra el Ejército.',
    historicalNote:
      'El 21 de diciembre de 1921, las tropas del 10° de Caballería comandadas por el teniente coronel Héctor Benigno Varela arribaron en tren militar a Estación Tehuelches. Al confundir inicialmente a los soldados con fuerzas policiales enviadas por los estancieros, los huelguistas ofrecieron resistencia con armas cortas y escasas escopetas antes de replegarse por los cañadones hacia Jaramillo.',
    locationHint: 'Acto III · Techo del vagón del tren militar en Tehuelches',
  },
  {
    id: 'pamphlet_3_3',
    actId: 3,
    x: 7710,
    y: 595,
    publication: 'Memoria de Santa Cruz · Estación Jaramillo',
    quoteSource: 'Síntesis histórica · Represión en Estación Jaramillo (22 de diciembre de 1921)',
    dateLabel: '22 de diciembre de 1921',
    title: 'La promesa de tregua y la emboscada de Jaramillo',
    excerpt:
      'Bajamos al andén bajo palabra de que respetarían la vida de quienes entregaran las armas. Apenas nos formaron junto a las vías, faltaron a la palabra empeñada.',
    historicalNote:
      'El 22 de diciembre de 1921, tras recibir garantías de respeto a la vida para parlamentar en Estación Jaramillo, Facón Grande depuso las armas para evitar una masacre de los peones que lo acompañaban. Varela incumplió la tregua, ordenó su detención inmediata y su fusilamiento sumario junto a decenas de trabajadores ferroviarios y rurales en las inmediaciones de la estación.',
    locationHint: 'Acto III · Junto al zanjón antes de Estación Jaramillo',
  },

  // ==================== ACTO IV: ESTANCIA LA ANITA Y EL PASO A CHILE (7–10 DE DICIEMBRE DE 1921) ====================
  {
    id: 'pamphlet_4_1',
    actId: 4,
    x: 1120,
    y: 540,
    publication: 'Asamblea de Estancia La Anita · Lago Argentino',
    quoteSource: 'Síntesis histórica · Última asamblea obrera de La Anita (7 de diciembre de 1921)',
    dateLabel: '7 de diciembre de 1921',
    title: 'La asamblea en los galpones de La Anita',
    excerpt:
      'El comandante promete respetar la vida de todos si deponemos las armas; pero cuando un ejército viene sin jueces ni garantías, entregarse es quedar indefenso en campo abierto.',
    historicalNote:
      'A comienzos de diciembre de 1921 —semanas antes del combate de Tehuelches y Jaramillo en el norte—, las columnas obreras del sur comandadas por Antonio Soto quedaron cercadas en Estancia La Anita, cerca del Lago Argentino. Ante la proclama de rendición del 10° de Caballería, la asamblea se dividió: la mayoría optó por entregarse confiando en la palabra militar, mientras Soto y un puñado de compañeros decidieron cruzar a caballo hacia Chile.',
    locationHint: 'Acto IV · Galpones de esquila de Estancia La Anita',
  },
  {
    id: 'pamphlet_4_2',
    actId: 4,
    x: 3650,
    y: 595,
    publication: 'Investigación histórica · Osvaldo Bayer',
    quoteSource: 'Síntesis histórica · Los fusilamientos clandestinos en Santa Cruz (diciembre de 1921)',
    dateLabel: 'Diciembre de 1921',
    title: 'Fusilamientos ilegales: sin estado de sitio ni pena de muerte',
    excerpt:
      'No regía estado de sitio, no existía ley marcial ni consejo de guerra, y el Código Penal argentino no contemplaba la pena de muerte por huelga ni por sedición.',
    historicalNote:
      'Apenas se concretó la rendición en La Anita, el 10° de Caballería desarmó a los peones y procedió a ejecuciones sumarias junto a las barrancas y cañadones de la estancia. Todo ocurrió al margen de la Constitución y de las leyes vigentes: sin declaración de estado de sitio, sin bandos legales ni juicio previo, y con la prohibición expresa del Código Penal de aplicar la pena capital.',
    locationHint: 'Acto IV · Zanjones y corrales exteriores de La Anita',
  },
  {
    id: 'pamphlet_4_3',
    actId: 4,
    x: 8420,
    y: 595,
    publication: 'Prensa Obrera Austral · Magallanes y Santa Cruz',
    quoteSource: 'Síntesis histórica · La fuga de Antonio Soto hacia Chile (diciembre de 1921)',
    dateLabel: '10 de diciembre de 1921',
    title: 'La travesía de la cordillera y la denuncia desde Chile',
    excerpt:
      'Cruzamos los pasos cordilleranos con los caballos extenuados para que no pudieran enterrar también la verdad de lo que hicieron con nuestros compañeros en Santa Cruz.',
    historicalNote:
      'Mientras las patrullas vigilaban los boquetes fronterizos, Antonio Soto y unos pocos compañeros lograron abrirse paso a caballo entre la estepa pedregosa y las estribaciones andinas hasta cruzar el hito hacia territorio chileno. Desde Punta Arenas y Puerto Natales, Soto y otros sobrevivientes redactaron los primeros relatos escritos que denunciaron la masacre de 1921.',
    locationHint: 'Acto IV · Arroyo cordillerano rumbo al Hito Fronterizo',
  },

  // ==================== ACTO EXTRA I: LAS MUJERES DE LA CATALANA (PUERTO SAN JULIÁN · 17 DE FEBRERO DE 1922) ====================
  {
    id: 'pamphlet_5_1',
    actId: 5,
    x: 960,
    y: 472,
    publication: 'Crónica de Puerto San Julián · 17 de febrero de 1922',
    quoteSource: 'Investigación histórica · Osvaldo Bayer',
    dateLabel: '17 de febrero de 1922',
    title: '«¡Con asesinos no!»: las cinco mujeres de La Catalana',
    excerpt:
      '«¡Asesinos! ¡Con asesinos no nos acostamos!»',
    historicalNote:
      'El 17 de febrero de 1922, cuando una partida de soldados del 10° de Caballería regresaba de reprimir la huelga rural y pretendió ingresar de franco al prostíbulo «La Catalana» en Puerto San Julián, sus cinco pupilas —Consuelo García, Ángela Fortunato, Amalia Rodríguez, María Juliache y Maud Foster— se negaron unánimemente a atenderlos y los expulsaron a escobazos y palos bajo la regencia de Paulina Rovira.',
    locationHint: 'Acto Extra I · Techo de chapa en la calle de Puerto San Julián',
  },
  {
    id: 'pamphlet_5_2',
    actId: 5,
    x: 2880,
    y: 472,
    publication: 'Archivo de la Memoria Austral · Osvaldo Bayer',
    quoteSource: 'Síntesis histórica · Registro policial y memoria oral de Puerto San Julián (1922)',
    dateLabel: 'Febrero de 1922',
    title: 'Maud Foster: destierro, dignidad y memoria en San Julián',
    excerpt:
      'Detenidas por la policía local e interrogadas por desacato moral, ninguna pidió disculpas; fueron desterradas de la localidad por negarse a atender a la tropa.',
    historicalNote:
      'Mientras buena parte de los notables locales agasajaba a los oficiales del 10° de Caballería, fueron cinco trabajadoras sexuales —en su mayoría hijas de obreros e inmigrantes— quienes señalaron públicamente los crímenes de la estepa. Tras ser arrestadas por una comisión policial, sufrieron el destierro del pueblo. Años más tarde, Maud Foster volvió a establecerse en Puerto San Julián, donde hoy descansa y donde su gesto pasó a la memoria popular patagónica.',
    locationHint: 'Acto Extra I · Techo del galpón frente a la esquina del puerto',
  },

  // ==================== ACTO EXTRA II: KURT WILCKENS · CALLE FITZ ROY (27 DE ENERO DE 1923) ====================
  {
    id: 'pamphlet_6_1',
    actId: 6,
    x: 1122,
    y: 542,
    publication: 'Prensa Libertaria · Buenos Aires, enero de 1923',
    quoteSource: 'Carta de Kurt Wilckens desde la prisión (21 de mayo de 1923)',
    dateLabel: '27 de enero de 1923',
    title: '«No es por venganza»: el gesto en la calle Fitz Roy 2461',
    excerpt:
      '«¡No fue venganza! Yo no vi en Varela al insignificante oficial. No, él era todo en la Patagonia: gobierno, juez, verdugo y sepulturero. Intenté herir en él al ídolo desnudo de un sistema criminal. ¡Pero la venganza es indigna de un anarquista!»',
    historicalNote:
      'En la mañana del 27 de enero de 1923, el obrero alemán y militante pacifista Kurt Gustav Wilckens aguardó frente al domicilio de Fitz Roy 2461, en Palermo, Buenos Aires. Al salir el teniente coronel Héctor Benigno Varela —jefe de las represiones en Santa Cruz—, Wilckens arrojó un artefacto casero; cuando la niña María Antonia Pelazzo cruzó inesperadamente por la vereda en el momento del estallido, la cubrió con su propio cuerpo y recibió esquirlas en una pierna, herida que le impidió escapar tras efectuar los disparos de revólver y lo mantuvo convaleciente en prisión.',
    locationHint: 'Acto Extra II · Cajones sobre la vereda de Palermo rumbo a Fitz Roy',
  },
  {
    id: 'pamphlet_6_2',
    actId: 6,
    x: 2425,
    y: 595,
    publication: 'Crónica Obrera · Penitenciaría Nacional (junio de 1923)',
    quoteSource: 'Síntesis histórica · El asesinato de Kurt Wilckens en prisión (junio de 1923)',
    dateLabel: '15 de junio de 1923',
    title: 'La emboscada en la Penitenciaría Nacional y la huelga general',
    excerpt:
      'Mientras dormía convaleciente en su celda de la Penitenciaría Nacional, fue asesinado a balazos con complicidad carcelaria por un integrante de la Liga Patriótica.',
    historicalNote:
      'Tras entregarse pacíficamente en Fitz Roy 2461, Kurt Wilckens quedó alojado en la Penitenciaría Nacional de la calle Las Heras recuperándose de sus heridas. La noche del 15 de junio de 1923, Jorge Ernesto Pérez Millán Temperley —miembro de la Liga Patriótica Argentina, pariente político de Varela y expolicía voluntario de la represión en el sur— ingresó armado al pabellón gracias a complicidades internas y lo baleó mientras dormía; Wilckens murió en la madrugada del 16 de junio, desatando una huelga general de repudio en Buenos Aires.',
    locationHint: 'Acto Extra II · Vereda de la cuadra antes de Fitz Roy 2461',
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
  subtitle: 'Epílogo histórico · Santa Cruz, 1921 – 1923',
  title: 'Memoria de las huelgas australes',
  intro:
    'Desde los galpones de Río Gallegos hasta el cerco cordillerano en Estancia La Anita, la represión del 10° de Caballería se extendió por la estepa, los valles andinos y el ramal ferroviario del norte. La memoria obrera conservó los nombres de quienes cayeron y de quienes cruzaron la frontera para denunciar lo ocurrido.',
  sections: [
    {
      period: 'Diciembre de 1921 · Fusilamientos en La Anita y Jaramillo',
      text: 'A comienzos de diciembre se consumaron las ejecuciones masivas en Estancia La Anita y otras estancias del sur; semanas después, el 22 de diciembre, Varela faltó a su palabra de tregua en Estación Jaramillo sobre los carreros de Facón Grande. Cientos de peones rurales y militantes de la FORA fueron fusilados sin juicio.',
    },
    {
      period: 'Diciembre de 1921 – Enero de 1922 · La fuga hacia Chile',
      text: 'Tras la asamblea del 7 de diciembre en Estancia La Anita, Antonio Soto y un puñado de sobrevivientes escaparon del cerco y cruzaron a caballo la cordillera rumbo a Magallanes y Punta Arenas, eludiendo las patrullas de frontera para salvar su vida y poder dar testimonio directo de la huelga.',
    },
    {
      period: '1922 – 1923 · Repudio, denuncia y memoria',
      text: 'Frente al silencio oficial, las denuncias desde el exilio, gestos de dignidad como el de las mujeres de San Julián en 1922 y la acción de Wilckens en 1923 quebraron el olvido. Décadas más tarde, la investigación de Osvaldo Bayer desmontó la coartada xenófoba sobre tierras concentradas en latifundios extranjeros y restituyó la verdad histórica.',
    },
  ],
};
