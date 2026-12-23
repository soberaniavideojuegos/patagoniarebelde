import { getPamphletsForAct } from './pamphlets';
import { ActDefinition, ActId } from './types';

export const TITLE_BACKDROP_URL =
  '/src/assets/images/title_buenos_aires_1909_1795110416428.jpg';

export const ACTS: Record<ActId, ActDefinition> = {
  1: {
    id: 1,
    roman: 'Acto I',
    title: 'Río Gallegos · 1920',
    subtitle: 'La primera huelga del sur',
    dateLabel: 'Noviembre de 1920',
    locationLabel: 'Santa Cruz · Río Gallegos',
    backdropUrl: '/src/assets/images/act1_rio_gallegos_1920_full_1796738850027.jpg',
    historicalBrief:
      'En noviembre de 1920 la Sociedad Obrera de Río Gallegos, adherida a la FORA, impulsa la primera gran huelga de portuarios y peones rurales en Santa Cruz. Antes de llegar al local obrero y aprobar el pliego, deberás asistir a los 3 compañeros heridos en el recorrido para poder abrir el retén policial.',
    objectiveSummary:
      'Asiste a los 3 compañeros heridos [E], reagrupa a portuarios y peones, abre el retén policial y aprueba el Pliego de Condiciones en la Sociedad Obrera.',
    palette: {
      skyTop: '#222d37',
      skyBottom: '#69747a',
      ground: '#2b241d',
      platform: '#463b2f',
      platformTrim: '#8b7657',
      accent: '#c82828',
      lampGlow: '#e0a246',
    },
    worldWidth: 6400,
    spawn: { x: 100, y: 540 },
    openingDialogue: [
      {
        speaker: 'compa',
        name: 'Estibador del muelle',
        role: 'Sociedad Obrera · Río Gallegos',
        text: '¡Soto! La policía territorial y la Liga Patriótica acordonaron los galpones de lana y dejaron tres compañeros heridos en la costa. La Sociedad Rural se niega siquiera a recibir el pliego.',
      },
      {
        speaker: 'simon',
        name: 'Antonio Soto',
        role: 'Secretario de la Sociedad Obrera · FORA',
        text: 'Primero lo urgente: tenemos que asistir a los 3 compañeros heridos en el camino —sin ellos no podremos abrir el retén policial rumbo a la Sociedad Obrera. Recoge piedras del ripio y cúbrete entre coirones y fardos.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'compa',
        name: 'Delegado de estancia',
        role: 'Local de la Sociedad Obrera · FORA',
        text: '¡Aprobado e impreso! El Pliego de Condiciones ya sale para todas las estancias: salario en moneda nacional, catres, un paquete de velas por mes y botiquín en castellano.',
      },
      {
        speaker: 'simon',
        name: 'Antonio Soto',
        role: 'Río Gallegos, noviembre de 1920',
        text: 'Hoy paralizamos el puerto y los galpones. Mañana la huelga recorrerá la estepa entera de Santa Cruz hasta que los estancieros reconozcan la dignidad del peón.',
      },
    ],
    platforms: [
      { id: 'g1', x: 0, y: 600, w: 6400, h: 140, kind: 'ground' },

      // Zona 1: Muelle de Río Gallegos (elevaciones bajas 56–62 px apoyadas en el suelo)
      { id: 'b1_1', x: 340, y: 544, w: 120, h: 56, kind: 'barricade', propStyle: 'dock_crates', grabbable: true },
      { id: 'b1_2', x: 620, y: 538, w: 130, h: 62, kind: 'barricade', propStyle: 'dock_crates', grabbable: true },
      { id: 'b1_3', x: 1020, y: 544, w: 125, h: 56, kind: 'barricade', propStyle: 'cart', grabbable: true },
      { id: 'b1_4', x: 1360, y: 540, w: 135, h: 60, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },

      // Zona 2: Barrio de Galpones
      { id: 'b1_5', x: 1750, y: 542, w: 130, h: 58, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },
      { id: 'b1_6', x: 2410, y: 538, w: 130, h: 62, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },
      { id: 's1_1', x: 2600, y: 482, w: 265, h: 16, kind: 'roof', propStyle: 'patagonia_shed', grabbable: true, oneWay: true },
      { id: 'b1_7', x: 2920, y: 540, w: 140, h: 60, kind: 'barricade', propStyle: 'cart', grabbable: true },

      // Zona 3: Retén Policial (separación holgada entre cajón y alambre de púas para saltar limpio)
      { id: 'b1_8', x: 3300, y: 544, w: 120, h: 56, kind: 'barricade', propStyle: 'dock_crates', grabbable: true },
      { id: 'b1_9', x: 4100, y: 538, w: 135, h: 62, kind: 'barricade', propStyle: 'cart', grabbable: true },
      { id: 's1_2', x: 4275, y: 486, w: 255, h: 16, kind: 'roof', propStyle: 'patagonia_shed', grabbable: true, oneWay: true },

      // Zona 4: Camino a la Sociedad Obrera
      { id: 'b1_10', x: 4860, y: 542, w: 130, h: 58, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },
      { id: 'b1_11', x: 5460, y: 542, w: 130, h: 58, kind: 'barricade', propStyle: 'cart', grabbable: true },
      { id: 'b1_12', x: 5890, y: 544, w: 120, h: 56, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },
    ],
    shadows: [
      { id: 'sh1_1', x: 215, y: 526, w: 102, h: 74, label: 'Coirones altos', coverKind: 'coiron' },
      { id: 'sh1_2', x: 1585, y: 518, w: 108, h: 82, label: 'Fardos de lana', coverKind: 'wool_bales' },
      { id: 'sh1_shed1', x: 2625, y: 502, w: 96, h: 98, label: 'Bajo el cobertizo', coverKind: 'shadow' },
      { id: 'sh1_3', x: 3115, y: 516, w: 118, h: 84, label: 'Carro de lana', coverKind: 'wool_cart' },
      { id: 'sh1_shed2', x: 4295, y: 504, w: 92, h: 96, label: 'Bajo el cobertizo', coverKind: 'shadow' },
      { id: 'sh1_4', x: 4720, y: 502, w: 118, h: 98, label: 'Galpón de chapa', coverKind: 'iron_shed' },
      { id: 'sh1_5', x: 5165, y: 526, w: 98, h: 74, label: 'Coirones altos', coverKind: 'coiron' },
      { id: 'sh1_6', x: 5690, y: 526, w: 96, h: 74, label: 'Coirones altos', coverKind: 'coiron' },
    ],
    guards: [
      // Zona 1: Muelle de Río Gallegos (patrullas despejadas de obstáculos sólidos y aliados sin reagrupar)
      { id: 'p1_1', x: 890, y: 600, minX: 780, maxX: 985, speed: 84, visionRange: 195, dir: -1, kind: 'police', hp: 2 },
      { id: 'p1_2', x: 1310, y: 600, minX: 1265, maxX: 1338, speed: 80, visionRange: 185, dir: -1, kind: 'liga', hp: 2 },

      // Zona 2: Barrio de Galpones (policía territorial + Liga Patriótica)
      { id: 'p1_3', x: 2140, y: 600, minX: 2055, maxX: 2365, speed: 92, visionRange: 205, dir: -1, kind: 'police', hp: 3 },
      { id: 'p1_3b', x: 2300, y: 600, minX: 2150, maxX: 2375, speed: 90, visionRange: 200, dir: -1, kind: 'liga', hp: 2 },
      { id: 'p1_3c', x: 2700, y: 600, minX: 2620, maxX: 2885, speed: 94, visionRange: 210, dir: -1, kind: 'police', hp: 3, hasShield: true },
      { id: 'p1_3d', x: 2825, y: 600, minX: 2640, maxX: 2885, speed: 92, visionRange: 205, dir: 1, kind: 'liga', hp: 2 },

      // Zona 3: Retén Policial
      { id: 'p1_6', x: 3770, y: 600, minX: 3710, maxX: 3970, speed: 96, visionRange: 215, dir: -1, kind: 'police', hp: 3, hasShield: true },
      { id: 'p1_6b', x: 3960, y: 600, minX: 3820, maxX: 4070, speed: 96, visionRange: 210, dir: -1, kind: 'liga', hp: 3 },
      { id: 'p1_6c', x: 4410, y: 600, minX: 4280, maxX: 4535, speed: 100, visionRange: 225, dir: -1, kind: 'police', hp: 3, isShooter: true },

      // Zona 4: Acceso a la Sociedad Obrera
      { id: 'p1_8', x: 5240, y: 600, minX: 5140, maxX: 5420, speed: 104, visionRange: 230, dir: -1, kind: 'liga', hp: 3, isShooter: true },
      { id: 'p1_9', x: 5740, y: 600, minX: 5625, maxX: 5855, speed: 92, visionRange: 195, dir: -1, kind: 'police', hp: 2 },
    ],
    hazards: [
      { id: 'haz1_1', x: 510, y: 582, w: 66, h: 18, kind: 'barbed_wire', label: 'Alambrado de púas' },
      { id: 'haz1_2', x: 3500, y: 582, w: 68, h: 18, kind: 'barbed_wire', label: 'Alambrado de púas' },
    ],
    allies: [
      // Portuarios y peones iniciales en el Muelle de Río Gallegos (banderas en zona segura, detrás de la línea obrera)
      { id: 'w1_1', x: 175, y: 600, minX: 115, maxX: 300, kind: 'banner', rallied: true, hasFlag: true },
      { id: 'w1_2b', x: 245, y: 600, minX: 140, maxX: 315, kind: 'banner', rallied: true, hasFlag: true },
      { id: 'w1_3', x: 1170, y: 600, minX: 1165, maxX: 1335, kind: 'fighter', rallied: false },
      { id: 'w1_3b', x: 1200, y: 600, minX: 1165, maxX: 1335, kind: 'fighter', rallied: false, hasFlag: true },

      // Peones de esquila en el Barrio de Galpones (junto a la bandera caída de la Sociedad Obrera, fuera de patrulla)
      { id: 'w1_4', x: 1905, y: 600, minX: 1900, maxX: 2390, kind: 'fighter', rallied: false, hasFlag: true },
      { id: 'w1_5', x: 1940, y: 600, minX: 1900, maxX: 2390, kind: 'fighter', rallied: false },
      { id: 'w1_5b', x: 1975, y: 600, minX: 1900, maxX: 2390, kind: 'fighter', rallied: false },

      // Grupo en el patio del Retén Policial (despejado de cajas, alambrado de púas y patrullas enemigas)
      { id: 'w1_6', x: 3595, y: 600, minX: 3590, maxX: 4075, kind: 'fighter', rallied: false, hasFlag: true },
      { id: 'w1_6b', x: 3630, y: 600, minX: 3590, maxX: 4075, kind: 'fighter', rallied: false },

      // Columna final hacia la Sociedad Obrera
      { id: 'w1_7', x: 5015, y: 600, minX: 5010, maxX: 5440, kind: 'fighter', rallied: true },
      { id: 'w1_8', x: 5055, y: 600, minX: 5010, maxX: 5440, kind: 'fighter', rallied: false, hasFlag: true },
    ],
    // Caballería desactivada en el Acto I (protagonista en el Acto II)
    cavalry: [],
    searchlights: [],
    interactables: [
      { id: 'br1_1', x: 140, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Fogón de campaña' },
      { id: 'sp1_1', x: 295, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'sp1_1b', x: 965, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'com1_1', x: 1510, y: 550, w: 40, h: 50, kind: 'comrade', label: 'Asistir al estibador herido' },

      { id: 'hist1_banner', x: 1705, y: 550, w: 38, h: 50, kind: 'historic_object', label: 'Alzar la bandera caída de la Sociedad Obrera' },
      { id: 'sp1_2', x: 1895, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'com1_2', x: 2560, y: 550, w: 40, h: 50, kind: 'comrade', label: 'Asistir al peón herido' },
      { id: 'sp1_shed1', x: 2715, y: 447, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'med1_1', x: 2970, y: 510, w: 34, h: 30, kind: 'medkit', label: 'Botiquín en castellano (+2 Vitalidad)' },
      { id: 'br1_2', x: 3068, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Fogón de campaña' },

      { id: 'sp1_2b', x: 3245, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'com1_3', x: 3810, y: 550, w: 40, h: 50, kind: 'comrade', label: 'Asistir al carrero herido' },
      { id: 'tel1_reten', x: 4046, y: 540, w: 36, h: 60, kind: 'telegraph_pole', label: 'Cortar cable del telégrafo' },
      { id: 'sp1_shed2', x: 4385, y: 451, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'lev1_cordon', x: 4575, y: 550, w: 42, h: 50, kind: 'lever', label: 'Abrir el retén policial', targetGateId: 'gate_cordon' },

      { id: 'sp1_3', x: 4820, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'med1_2', x: 5510, y: 512, w: 34, h: 30, kind: 'medkit', label: 'Botiquín en castellano (+2 Vitalidad)' },
      { id: 'sp1_4', x: 5605, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'press1_1', x: 6110, y: 470, w: 175, h: 130, kind: 'printing_press', label: 'Aprobar e imprimir el Pliego de Condiciones' },
    ],
    gates: [
      { id: 'gate_cordon', x: 4650, y: 140, w: 28, h: 460, open: false },
    ],
    checkpoints: [
      { id: 'cp1_1', x: 100, y: 600, sceneName: 'Muelle de Río Gallegos' },
      { id: 'cp1_2', x: 1650, y: 600, sceneName: 'Barrio de Galpones' },
      { id: 'cp1_3', x: 3190, y: 600, sceneName: 'Retén Policial' },
      { id: 'cp1_4', x: 4790, y: 600, sceneName: 'Sociedad Obrera' },
    ],
    dialogueTriggers: [
      {
        id: 'dt1_1',
        x: 1860,
        lines: [
          {
            speaker: 'compa',
            name: 'Peón de galpón',
            role: 'Barrio de Galpones · Río Gallegos',
            text: '¡Soto! Reagrupanos acá —o alza nuestra bandera roja atrás— para sumar a los peones y portuarios. La Liga Patriótica y la policía vigilan la carga de lana.',
          },
        ],
        alliesAlreadyRalliedLines: [
          {
            speaker: 'compa',
            name: 'Peón de galpón',
            role: 'Barrio de Galpones · Río Gallegos',
            text: '¡Alzaste la bandera de la Sociedad Obrera y ya estamos todos en pie, Soto! Avanzamos juntos por los galpones frente a la policía y la Liga Patriótica.',
          },
        ],
      },
      {
        id: 'dt1_2',
        x: 3205,
        lines: [
          {
            speaker: 'narrator',
            name: 'Retén Policial',
            role: 'Río Gallegos · Noviembre de 1920',
            text: 'Adelante está el retén policial que corta el paso al local obrero. Aquí aguarda el tercer compañero herido antes de la palanca de la barrera.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil1_asamblea',
        triggerX: 1555,
        actLabel: 'Acto I · Noviembre de 1920 · Río Gallegos',
        title: 'Asamblea obrera en los galpones',
        context:
          'Los delegados discuten a la intemperie: la Sociedad Rural ofrece una tregua parcial solo para los estibadores del muelle, dejando afuera a los peones de estancia y manteniendo detenidos a los presos sindicales.',
        choices: [
          {
            id: 'sostener_huelga',
            label: 'Sostener la huelga general y el pliego completo',
            summary:
              'Rechazas la tregua patronal: nadie vuelve al trabajo hasta liberar a los presos sindicales y aprobar velas, botiquín en castellano, catres y salario en moneda nacional.',
            consequenceHint: '+3 piedras · Apoyo obrero un 30% más rápido · +25% alerta policial',
          },
          {
            id: 'tregua_parcial',
            label: 'Aceptar una tregua parcial con la Sociedad Rural',
            summary:
              'Pactas un respiro táctico en el puerto para reponer fuerzas y bajar la tensión policial, aunque parte de la columna obrera se desmoviliza.',
            consequenceHint: '+1 Vitalidad (y máx. +1), estamina plena y menor alerta policial · Apoyo obrero un 25% más lento',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(1),
  },

  2: {
    id: 2,
    roman: 'Acto II',
    title: 'La Segunda Huelga',
    subtitle: 'La estepa y las estancias',
    dateLabel: 'Octubre – Noviembre de 1921',
    locationLabel: 'Santa Cruz · Estepa interior',
    backdropUrl: '/src/assets/images/act2_estepa_1921_1796758877537.jpg',
    historicalBrief:
      'En febrero de 1921 la primera huelga logró un triunfo parcial con un convenio firmado tras la mediación del teniente coronel Varela. Pero apenas se retiró el ejército, los estancieros incumplieron lo pactado, impusieron listas negras y despidieron delegados, desatando la segunda gran huelga rural por las estancias de Santa Cruz.',
    objectiveSummary:
      'Recorre la estepa, suma peones y firma vales formales de la Sociedad Obrera en las 3 estancias (Bella Vista, Estancia El Cóndor y El Tero) para coordinar la huelga con la columna del norte.',
    palette: {
      skyTop: '#2c3a47',
      skyBottom: '#8f989e',
      ground: '#33291f',
      platform: '#4e4032',
      platformTrim: '#9e845c',
      accent: '#c82828',
      lampGlow: '#e8a848',
    },
    worldWidth: 16400,
    spawn: { x: 100, y: 540 },
    openingDialogue: [
      {
        speaker: 'compa',
        name: 'Peón esquilador',
        role: 'Cruce de la Estepa · Octubre de 1921',
        text: '¡Soto! En febrero firmamos el convenio y creímos haber ganado. Pero en cuanto se fue el ejército, los estancieros rasgaron el acuerdo, volvieron los vales patronales y colgaron listas negras en todos los galpones.',
      },
      {
        speaker: 'simon',
        name: 'Antonio Soto',
        role: 'Sociedad Obrera de Santa Cruz · FORA',
        text: 'Entonces la estepa entera vuelve a parar. Recorreremos Bella Vista, El Cóndor y El Tero para sumar a los peones en huelga y dejar vales firmados por víveres y caballos, con disciplina obrera.',
      },
      {
        speaker: 'simon',
        name: 'Antonio Soto',
        role: 'Sociedad Obrera de Santa Cruz · FORA',
        text: 'La Liga Patriótica, el gobernador y la prensa alineada con la Sociedad Rural nos acusan de «extranjeros» mientras compañías británicas y grandes terratenientes de afuera se reparten la tierra de Santa Cruz. Quieren desviar la discusión, pero van a tener que responder a nuestra unidad como clase.',
      },
      {
        speaker: 'compa',
        name: 'Peón esquilador',
        role: 'Cruce de la Estepa',
        text: 'La policía rural y la Liga Patriótica patrullan los cascos. Más adelante dejaron clavado el convenio rasgado junto a la lista negra.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'compa',
        name: 'Chasqui a caballo',
        role: 'Enlace desde Río Gallegos · Noviembre de 1921',
        text: '¡Soto, malas noticias del puerto! El teniente coronel Varela desembarcó el 10 de noviembre en Río Gallegos con el 10° de Caballería… pero esta vez no viene a mediar: trae orden de represión sin cuartel.',
      },
      {
        speaker: 'simon',
        name: 'Antonio Soto',
        role: 'Columna Rural · Rumbo al norte',
        text: 'Hay que despachar un chasqui urgente hacia el norte —donde José «Facón Grande» Font organiza a los carreros sobre el ramal de Puerto Deseado— antes de que el 10° de Caballería corte la línea.',
      },
      {
        speaker: 'compa',
        name: 'Chasqui a caballo',
        role: 'Enlace hacia la columna del norte',
        text: 'Partimos ya mismo para coordinar con el norte. ¡La columna entera está lista para marchar!',
      },
    ],
    mountedPatrolZones: [
      { id: 'patrol_steppe_1', triggerX: 4460, endX: 8640, coatStyle: 'tordillo' },
      { id: 'patrol_steppe_2', triggerX: 10300, endX: 14460, coatStyle: 'dark' },
    ],
    platforms: [
      { id: 'g2', x: 0, y: 600, w: 16400, h: 140, kind: 'ground' },

      // Tramo 1: Cruce de la Estepa (tramo amplio y abierto para galopar)
      { id: 'tr2_1', x: 1460, y: 558, w: 112, h: 42, kind: 'barricade', propStyle: 'tranquera', grabbable: true },
      { id: 'b2_1', x: 1790, y: 542, w: 125, h: 58, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },

      // Tramo 2: Estancia Bella Vista (fardos + galpón bajo + carro)
      { id: 'b2_2', x: 2870, y: 540, w: 130, h: 60, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },
      { id: 's2_1', x: 3045, y: 484, w: 265, h: 16, kind: 'roof', propStyle: 'patagonia_shed', grabbable: true, oneWay: true },
      { id: 'b2_3', x: 4050, y: 542, w: 130, h: 58, kind: 'barricade', propStyle: 'cart', grabbable: true },

      // Persecución 1 — Estepa abierta entre Bella Vista y Estancia El Cóndor (~4180 px: 2 zanjas + 3 tranqueras + aguada intermedia)
      { id: 'tr2_2', x: 5780, y: 562, w: 96, h: 38, kind: 'barricade', propStyle: 'tranquera', grabbable: true },
      { id: 'tr2_2b', x: 6960, y: 562, w: 96, h: 38, kind: 'barricade', propStyle: 'tranquera', grabbable: true },
      { id: 'tr2_2c', x: 8160, y: 562, w: 96, h: 38, kind: 'barricade', propStyle: 'tranquera', grabbable: true },

      // Tramo 3: Estancia El Cóndor
      { id: 'b2_4', x: 9560, y: 540, w: 125, h: 60, kind: 'barricade', propStyle: 'dock_crates', grabbable: true },

      // Persecución 2 — Estepa abierta entre Estancia El Cóndor y El Tero (~4160 px: 3 tranqueras + 2 zanjones + aguada intermedia)
      { id: 'tr2_3', x: 11020, y: 562, w: 96, h: 38, kind: 'barricade', propStyle: 'tranquera', grabbable: true },
      { id: 'tr2_3b', x: 12840, y: 562, w: 96, h: 38, kind: 'barricade', propStyle: 'tranquera', grabbable: true },
      { id: 'tr2_3c', x: 13980, y: 562, w: 96, h: 38, kind: 'barricade', propStyle: 'tranquera', grabbable: true },

      // Tramo 4: Estancia El Tero (carro + galpón bajo de esquila + fardos)
      { id: 'b2_5', x: 14690, y: 538, w: 135, h: 62, kind: 'barricade', propStyle: 'cart', grabbable: true },
      { id: 's2_2', x: 14870, y: 484, w: 265, h: 16, kind: 'roof', propStyle: 'patagonia_shed', grabbable: true, oneWay: true },
      { id: 'b2_6', x: 15485, y: 540, w: 130, h: 60, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },
    ],
    shadows: [
      { id: 'sh2_1', x: 820, y: 526, w: 102, h: 74, label: 'Coirones', coverKind: 'coiron' },
      { id: 'sh2_2', x: 2700, y: 526, w: 102, h: 74, label: 'Coirones', coverKind: 'coiron' },
      { id: 'sh2_shed1', x: 3070, y: 504, w: 94, h: 96, label: 'Bajo el galpón', coverKind: 'shadow' },
      { id: 'sh2_3', x: 4480, y: 526, w: 102, h: 74, label: 'Coirones', coverKind: 'coiron' },
      { id: 'sh2_4', x: 8920, y: 518, w: 106, h: 82, label: 'Fardos de lana', coverKind: 'wool_bales' },
      { id: 'sh2_5', x: 10500, y: 526, w: 102, h: 74, label: 'Coirones', coverKind: 'coiron' },
      { id: 'sh2_shed2', x: 14895, y: 504, w: 94, h: 96, label: 'Bajo el galpón', coverKind: 'shadow' },
    ],
    guards: [
      // Tramo 1: Patrulla rural en la estepa abierta
      { id: 'g2_1', x: 2160, y: 600, minX: 1990, maxX: 2350, speed: 88, visionRange: 205, dir: -1, kind: 'police', hp: 2 },

      // Tramo 2: Estancia Bella Vista (despejados de obstáculos sólidos y del galpón principal)
      { id: 'g2_2', x: 3175, y: 600, minX: 3040, maxX: 3340, speed: 92, visionRange: 210, dir: -1, kind: 'liga', hp: 2 },
      { id: 'g2_2b', x: 3470, y: 600, minX: 3345, maxX: 3580, speed: 94, visionRange: 210, dir: -1, kind: 'police', hp: 3 },

      // Tramo 3: Estancia El Cóndor + salida antes del segundo tramo de persecución
      { id: 'g2_3', x: 9180, y: 600, minX: 9060, maxX: 9330, speed: 96, visionRange: 215, dir: -1, kind: 'police', hp: 3, hasShield: true },
      { id: 'g2_3b', x: 9400, y: 600, minX: 9270, maxX: 9500, speed: 95, visionRange: 210, dir: -1, kind: 'liga', hp: 2 },
      { id: 'g2_4', x: 10060, y: 600, minX: 9970, maxX: 10150, speed: 94, visionRange: 210, dir: -1, kind: 'police', hp: 2 },

      // Tramo 4: Estancia El Tero (Liga tirador + policía con escudo)
      { id: 'g2_5', x: 15010, y: 600, minX: 14870, maxX: 15175, speed: 100, visionRange: 225, dir: -1, kind: 'liga', hp: 3, isShooter: true },
      { id: 'g2_5b', x: 15310, y: 600, minX: 15180, maxX: 15425, speed: 98, visionRange: 215, dir: -1, kind: 'police', hp: 3, hasShield: true },
    ],
    hazards: [
      { id: 'haz2_1', x: 1080, y: 574, w: 78, h: 26, kind: 'barbed_wire', label: 'Alambrado de campo' },
      { id: 'haz2_2', x: 5050, y: 586, w: 86, h: 14, kind: 'dry_gully', label: 'Zanjón seco' },
      { id: 'haz2_2b', x: 7580, y: 586, w: 86, h: 14, kind: 'dry_gully', label: 'Zanjón seco' },
      { id: 'haz2_4', x: 10180, y: 574, w: 78, h: 26, kind: 'barbed_wire', label: 'Alambrado de campo' },
      { id: 'haz2_5', x: 11680, y: 586, w: 86, h: 14, kind: 'dry_gully', label: 'Zanjón seco' },
      { id: 'haz2_6', x: 13440, y: 586, w: 86, h: 14, kind: 'dry_gully', label: 'Zanjón seco' },
    ],
    allies: [
      // Peón abanderado en el fogón inicial (los peones de cada estancia aguardan junto a su galpón de esquila)
      { id: 'w2_1', x: 215, y: 600, minX: 120, maxX: 380, kind: 'banner', rallied: true, hasFlag: true },
    ],
    cavalry: [],
    searchlights: [],
    interactables: [
      // Tramo 1: Cruce de la Estepa
      { id: 'br2_1', x: 145, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Fogón de campaña' },
      { id: 'sp2_1', x: 340, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      {
        id: 'hist2_convenio',
        x: 560,
        y: 518,
        w: 46,
        h: 82,
        kind: 'historic_object',
        label: 'Examinar convenio rasgado y lista negra',
      },
      {
        id: 'tr_water_1',
        x: 1270,
        y: 560,
        w: 64,
        h: 40,
        kind: 'horse_trough',
        label: 'Aguada de descanso',
      },

      // Tramo 2: Estancia Bella Vista (1/3)
      { id: 'sp2_2', x: 2590, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'sp2_shed1', x: 3160, y: 449, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      {
        id: 'estancia_1',
        x: 3810,
        y: 536,
        w: 58,
        h: 64,
        kind: 'estancia_post',
        label: 'Sumar peones y firmar vale de la Sociedad Obrera',
        requiredForExit: true,
      },
      { id: 'med2_1', x: 4100, y: 512, w: 34, h: 30, kind: 'medkit', label: 'Botiquín en castellano (+2 Vitalidad)' },

      // Estepa abierta 2→3: aguada de descanso intermedia
      {
        id: 'tr_water_2',
        x: 6420,
        y: 560,
        w: 64,
        h: 40,
        kind: 'horse_trough',
        label: 'Aguada de descanso',
      },

      // Tramo 3: Estancia El Cóndor (2/3)
      { id: 'br2_2', x: 8720, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Fogón de campaña' },
      { id: 'sp2_3', x: 8800, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      {
        id: 'estancia_2',
        x: 9890,
        y: 536,
        w: 58,
        h: 64,
        kind: 'estancia_post',
        label: 'Sumar peones y firmar vale de la Sociedad Obrera',
        requiredForExit: true,
      },

      // Estepa abierta 3→4: aguada de descanso intermedia
      {
        id: 'tr_water_3',
        x: 12280,
        y: 560,
        w: 64,
        h: 40,
        kind: 'horse_trough',
        label: 'Aguada de descanso',
      },

      // Tramo 4: Estancia El Tero (3/3) y salida hacia Jaramillo
      { id: 'sp2_4', x: 14560, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'med2_2', x: 14985, y: 454, w: 34, h: 30, kind: 'medkit', label: 'Botiquín en castellano (+2 Vitalidad)' },
      { id: 'sp2_5', x: 15660, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      {
        id: 'estancia_3',
        x: 15880,
        y: 536,
        w: 58,
        h: 64,
        kind: 'estancia_post',
        label: 'Sumar peones y firmar vale de la Sociedad Obrera',
        requiredForExit: true,
      },
      {
        id: 'exit2',
        x: 16140,
        y: 480,
        w: 130,
        h: 120,
        kind: 'exit_door',
        label: 'Reunir la columna para coordinar con el norte',
      },
    ],
    gates: [],
    checkpoints: [
      { id: 'cp2_1', x: 100, y: 600, sceneName: 'Cruce de la Estepa' },
      { id: 'cp2_2', x: 2480, y: 600, sceneName: 'Estancia Bella Vista' },
      { id: 'cp2_3', x: 8670, y: 600, sceneName: 'Estancia El Cóndor' },
      { id: 'cp2_4', x: 14480, y: 600, sceneName: 'Estancia El Tero' },
    ],
    dialogueTriggers: [
      {
        id: 'dt2_1',
        x: 2515,
        lines: [
          {
            speaker: 'compa',
            name: 'Delegado de Bella Vista',
            role: 'Estancia Bella Vista · Santa Cruz',
            text: 'Adelante está el casco de Bella Vista. Los peones esquiladores aguardan frente al galpón principal para adherirse y firmar el vale de la Sociedad Obrera.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil2_disciplina',
        triggerX: 4280,
        actLabel: 'Acto II · Octubre de 1921 · Estancia Bella Vista',
        title: 'Disciplina en la estancia',
        context:
          'Los peones discuten frente al almacén de ramos generales de la estancia: la columna necesita víveres, yerba y caballos para seguir por la estepa helada, mientras la prensa patronal intenta acusarlos de bandolerismo.',
        choices: [
          {
            id: 'firmar_vales_disciplina',
            label: 'Firmar vales formales y mantener disciplina estricta',
            summary:
              'Registras cada ración y cada caballo con un vale sellado por la Sociedad Obrera y prohíbes cualquier saqueo, ganando respeto entre los trabajadores rurales.',
            consequenceHint: '-25% alerta policial · +1 Vitalidad (y máx. +1) · Apoyo obrero 25% más rápido',
          },
          {
            id: 'requisar_sin_demora',
            label: 'Requisar víveres, caballos y piedras sin demora',
            summary:
              'Tomas provisiones y monturas al instante para acelerar la marcha por la meseta antes de que se organicen las patrullas patronales.',
            consequenceHint: '+4 piedras, estamina plena y +12% agilidad · +25% alerta policial',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(2),
  },

  3: {
    id: 3,
    roman: 'Acto III',
    title: 'Estación Tehuelches y Jaramillo',
    subtitle: 'José «Facón Grande» Font · Columna del Norte',
    dateLabel: '20 – 22 de diciembre de 1921',
    locationLabel: 'Estación Tehuelches · Cañadón · Estación Jaramillo',
    backdropUrl: '/src/assets/images/act3_jaramillo_railway_1921_1796908679585.jpg',
    hasWarmthMechanic: false,
    playerVariant: 'facon_grande',
    historicalBrief:
      'En diciembre de 1921, José «Facón Grande» Font conduce a los carreros y peones del ramal de Puerto Deseado hacia el encuentro con el 10° de Caballería. Entre Estación Tehuelches, el tren militar y el cañadón rumbo a Estación Jaramillo, la columna enfrenta fusiles Mauser y una falsa promesa de tregua.',
    objectiveSummary:
      'Avanza a pie junto a las vías, reagrupa a los carreros, supera el tren militar en Estación Tehuelches y llega al andén de Estación Jaramillo [E].',
    palette: {
      skyTop: '#242c33',
      skyBottom: '#786c5c',
      ground: '#2b241d',
      platform: '#4d3b2c',
      platformTrim: '#8b7355',
      accent: '#c82828',
      lampGlow: '#e8a848',
    },
    worldWidth: 9800,
    spawn: { x: 100, y: 538 },
    openingDialogue: [
      {
        speaker: 'compa',
        name: 'Carrero de Deseado',
        role: 'Campamento de Carreros · 20 de diciembre de 1921',
        text: 'Facón, desde las lomas de Tehuelches avisaron que viene un tren con tropa armada. Todos dicen que es policía brava traída por los estancieros.',
      },
      {
        speaker: 'facon',
        name: 'José «Facón Grande» Font',
        role: 'Delegado de la Columna del Norte',
        text: 'No vamos a entregar a los muchachos sin pelear. Reagrupemos a los carreros por la vía y veamos quién baja de esos vagones.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'narrator',
        name: 'Andén de Estación Jaramillo',
        role: '22 de diciembre de 1921',
        text: 'Bajo la palabra de respetar la vida de los huelguistas que entregaran las armas, José «Facón Grande» Font descendió al andén de Jaramillo para evitar una matanza.',
      },
      {
        speaker: 'facon',
        name: 'José «Facón Grande» Font',
        role: 'Frente al 10° de Caballería',
        text: 'Yo respondo por mi gente, comandante. Que los peones vuelvan sanos a sus campamentos; acá damos la cara como hombres de palabra.',
      },
      {
        speaker: 'narrator',
        name: 'Memoria obrera de Santa Cruz',
        role: 'Diciembre de 1921',
        text: 'El teniente coronel Héctor Benigno Varela rompió la palabra empeñada apenas desarmó a la columna. Facón Grande y decenas de trabajadores fueron fusilados junto a las vías de Jaramillo.',
      },
    ],
    platforms: [
      { id: 'g3', x: 0, y: 600, w: 9800, h: 140, kind: 'ground' },

      // Zona 1: Campamento de Carreros (elementos apoyados en tierra)
      { id: 'p3_crates1', x: 760, y: 544, w: 92, h: 56, kind: 'barricade', propStyle: 'dock_crates', grabbable: true, oneWay: true },
      { id: 'p3_cart1', x: 1320, y: 532, w: 124, h: 68, kind: 'barricade', propStyle: 'cart', grabbable: true, oneWay: true },
      { id: 'p3_bales1', x: 1860, y: 544, w: 96, h: 56, kind: 'barricade', propStyle: 'wool_bales', grabbable: true, oneWay: true },

      // Zona 2: Estación Tehuelches y el Tren Militar (10° de Caballería)
      { id: 'p3_step1', x: 2740, y: 544, w: 94, h: 56, kind: 'barricade', propStyle: 'dock_crates', grabbable: true, oneWay: true },
      { id: 'p3_cart2', x: 2940, y: 532, w: 122, h: 68, kind: 'barricade', propStyle: 'cart', grabbable: true, oneWay: true },
      { id: 'p3_train_step', x: 3250, y: 536, w: 92, h: 64, kind: 'barricade', propStyle: 'dock_crates', grabbable: true, oneWay: true },
      { id: 'p3_wagon1', x: 3360, y: 474, w: 300, h: 126, kind: 'roof', propStyle: 'train_wagon', grabbable: true, oneWay: true },
      { id: 'p3_wagon2', x: 3710, y: 474, w: 300, h: 126, kind: 'roof', propStyle: 'train_wagon', grabbable: true, oneWay: true },
      { id: 'p3_loco', x: 4060, y: 468, w: 360, h: 132, kind: 'roof', propStyle: 'train_locomotive', grabbable: true, oneWay: true },
      { id: 'p3_station_teh', x: 4680, y: 468, w: 290, h: 132, kind: 'roof', propStyle: 'station_tehuelches', grabbable: true, oneWay: true },
      { id: 'p3_bales2', x: 5210, y: 542, w: 100, h: 58, kind: 'barricade', propStyle: 'wool_bales', grabbable: true, oneWay: true },

      // Zona 3: Repliegue al Cañadón
      { id: 'p3_cart3', x: 6120, y: 532, w: 122, h: 68, kind: 'barricade', propStyle: 'cart', grabbable: true, oneWay: true },
      { id: 'p3_bales3', x: 7160, y: 544, w: 98, h: 56, kind: 'barricade', propStyle: 'wool_bales', grabbable: true, oneWay: true },

      // Zona 4: Andén de Estación Jaramillo
      { id: 'p3_crates2', x: 8300, y: 544, w: 96, h: 56, kind: 'barricade', propStyle: 'dock_crates', grabbable: true, oneWay: true },
      { id: 'p3_step2', x: 8655, y: 536, w: 74, h: 64, kind: 'barricade', propStyle: 'dock_crates', grabbable: true, oneWay: true },
      { id: 'p3_wagon3', x: 8740, y: 474, w: 240, h: 126, kind: 'roof', propStyle: 'train_wagon', grabbable: true, oneWay: true },
    ],
    shadows: [
      // Zona 1
      { id: 'sh3_1', x: 520, y: 515, w: 120, h: 85, coverKind: 'overturned_cart' },
      { id: 'sh3_2', x: 1020, y: 525, w: 100, h: 75, coverKind: 'wool_bales' },
      { id: 'sh3_3', x: 1580, y: 515, w: 120, h: 85, coverKind: 'overturned_cart' },
      { id: 'sh3_4', x: 2120, y: 518, w: 98, h: 82, coverKind: 'coiron' },
      // Zona 2
      { id: 'sh3_5', x: 2610, y: 515, w: 112, h: 85, coverKind: 'overturned_cart' },
      { id: 'sh3_6', x: 3115, y: 520, w: 112, h: 80, coverKind: 'railway_crates' },
      { id: 'sh3_7', x: 3630, y: 515, w: 105, h: 85, coverKind: 'railway_crates' },
      { id: 'sh3_8', x: 4775, y: 515, w: 118, h: 85, coverKind: 'overturned_cart' },
      { id: 'sh3_9', x: 5040, y: 522, w: 108, h: 78, coverKind: 'wool_bales' },
      // Zona 3
      { id: 'sh3_10', x: 5860, y: 518, w: 105, h: 82, coverKind: 'coiron' },
      { id: 'sh3_11', x: 6320, y: 514, w: 118, h: 86, coverKind: 'canadon_rock' },
      { id: 'sh3_12', x: 6890, y: 518, w: 108, h: 82, coverKind: 'coiron' },
      { id: 'sh3_13', x: 7440, y: 514, w: 118, h: 86, coverKind: 'canadon_rock' },
      // Zona 4
      { id: 'sh3_14', x: 8040, y: 518, w: 112, h: 82, coverKind: 'railway_crates' },
      { id: 'sh3_15', x: 8535, y: 518, w: 104, h: 82, coverKind: 'coiron' },
      { id: 'sh3_16', x: 9010, y: 515, w: 118, h: 85, coverKind: 'overturned_cart' },
    ],
    guards: [
      // Zona 1: Avanzadilla exploradora del 10° de Caballería
      { id: 's3_1', x: 880, y: 600, minX: 660, maxX: 1220, speed: 84, visionRange: 215, dir: -1, kind: 'soldier', hp: 2 },
      { id: 's3_2', x: 1420, y: 600, minX: 1240, maxX: 1740, speed: 88, visionRange: 225, dir: -1, kind: 'soldier', hp: 3, isShooter: true },
      { id: 's3_3', x: 2040, y: 600, minX: 1880, maxX: 2380, speed: 92, visionRange: 220, dir: -1, kind: 'soldier', hp: 3, hasShield: true },

      // Zona 2: Tren militar y Estación Tehuelches
      { id: 's3_4', x: 2920, y: 600, minX: 2740, maxX: 3180, speed: 92, visionRange: 230, dir: -1, kind: 'soldier', hp: 3, isShooter: true },
      { id: 's3_5', x: 3540, y: 600, minX: 3340, maxX: 3820, speed: 94, visionRange: 235, dir: -1, kind: 'soldier', hp: 4, hasShield: true },
      { id: 's3_6', x: 3860, y: 474, minX: 3740, maxX: 3980, speed: 78, visionRange: 210, dir: -1, kind: 'soldier', hp: 2, isShooter: true },
      { id: 's3_7', x: 4160, y: 600, minX: 3920, maxX: 4380, speed: 96, visionRange: 245, dir: -1, kind: 'soldier', hp: 3, isShooter: true },
      { id: 's3_mg', x: 4542, y: 600, minX: 4532, maxX: 4554, speed: 42, visionRange: 235, dir: -1, kind: 'soldier', hp: 3, isMgGunner: true },
      { id: 's3_8', x: 4840, y: 600, minX: 4680, maxX: 5060, speed: 96, visionRange: 235, dir: -1, kind: 'soldier', hp: 4, hasShield: true },
      { id: 's3_9', x: 5320, y: 600, minX: 5120, maxX: 5440, speed: 100, visionRange: 245, dir: -1, kind: 'soldier', hp: 3, isShooter: true },

      // Zona 3: Persecución y cierre del cañadón
      { id: 's3_10', x: 6560, y: 600, minX: 6260, maxX: 6720, speed: 94, visionRange: 235, dir: -1, kind: 'soldier', hp: 3, isShooter: true },
      { id: 's3_11', x: 7060, y: 600, minX: 6880, maxX: 7380, speed: 98, visionRange: 230, dir: -1, kind: 'soldier', hp: 3, hasShield: true },
      { id: 's3_12', x: 7420, y: 600, minX: 7220, maxX: 7560, speed: 102, visionRange: 245, dir: -1, kind: 'soldier', hp: 3, isShooter: true },

      // Zona 4: Guardia del desvío de Estación Jaramillo
      { id: 's3_13', x: 8260, y: 600, minX: 8080, maxX: 8540, speed: 98, visionRange: 235, dir: -1, kind: 'soldier', hp: 4, hasShield: true },
      { id: 's3_14', x: 8680, y: 600, minX: 8460, maxX: 8960, speed: 104, visionRange: 250, dir: -1, kind: 'soldier', hp: 4, isShooter: true },
      { id: 's3_15', x: 9160, y: 600, minX: 8980, maxX: 9320, speed: 104, visionRange: 245, dir: -1, kind: 'soldier', hp: 4, isShooter: true },
    ],
    hazards: [
      { id: 'haz3_1', x: 1480, y: 584, w: 72, h: 16, kind: 'dry_gully', label: 'Zanjón seco' },
      { id: 'haz3_3', x: 6000, y: 584, w: 78, h: 16, kind: 'dry_gully', label: 'Cañadón seco' },
      { id: 'haz3_4', x: 6760, y: 584, w: 82, h: 16, kind: 'dry_gully', label: 'Cañadón seco' },
      { id: 'haz3_5', x: 7590, y: 584, w: 78, h: 16, kind: 'dry_gully', label: 'Zanjón de las vías' },
    ],
    allies: [
      { id: 'w3_ally1', x: 210, y: 600, minX: 120, maxX: 480, kind: 'banner', rallied: true, hasFlag: true },
      { id: 'w3_ally2', x: 460, y: 600, minX: 380, maxX: 2380, kind: 'fighter', rallied: false },
      { id: 'w3_ally3', x: 960, y: 600, minX: 820, maxX: 2380, kind: 'fighter', rallied: false },
      { id: 'w3_ally4', x: 1740, y: 600, minX: 1560, maxX: 2440, kind: 'fighter', rallied: false },
      { id: 'w3_ally5', x: 4590, y: 600, minX: 4480, maxX: 5540, kind: 'fighter', rallied: false },
      { id: 'w3_ally6', x: 5760, y: 600, minX: 5680, maxX: 7560, kind: 'fighter', rallied: false },
    ],
    cavalry: [],
    searchlights: [],
    interactables: [
      { id: 'sp3_1', x: 280, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'hist3_camp', x: 355, y: 540, w: 54, h: 60, kind: 'historic_object', label: 'Leer parte del campamento de carreros' },
      { id: 'sp3_2', x: 1180, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'med3_1', x: 2290, y: 570, w: 34, h: 30, kind: 'medkit', label: 'Botiquín del campamento (+2 Vitalidad)' },

      { id: 'sp3_3', x: 2740, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'sp3_4', x: 4415, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'med3_2', x: 4990, y: 570, w: 34, h: 30, kind: 'medkit', label: 'Botiquín ferroviario (+2 Vitalidad)' },
      { id: 'sig3_retreat', x: 5492, y: 540, w: 54, h: 60, kind: 'retreat_signal', label: 'Dar señal de repliegue hacia el cañadón' },

      { id: 'sp3_5', x: 6465, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'med3_3', x: 7365, y: 570, w: 34, h: 30, kind: 'medkit', label: 'Botiquín del cañadón (+2 Vitalidad)' },

      { id: 'sp3_6', x: 7940, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'exit3', x: 9380, y: 468, w: 290, h: 132, kind: 'exit_door', label: 'Entrar al andén de Estación Jaramillo' },
    ],
    gates: [],
    checkpoints: [
      { id: 'cp3_1', x: 100, y: 600, sceneName: 'Campamento de Carreros' },
      { id: 'cp3_2', x: 2520, y: 600, sceneName: 'Estación Tehuelches y Tren Militar' },
      { id: 'cp3_3', x: 5620, y: 600, sceneName: 'Repliegue al Cañadón' },
      { id: 'cp3_4', x: 7820, y: 600, sceneName: 'Andén de Estación Jaramillo' },
    ],
    dialogueTriggers: [
      {
        id: 'dt3_tehuelches',
        x: 2560,
        lines: [
          {
            speaker: 'compa',
            name: 'Peón de vía',
            role: 'Acceso a Estación Tehuelches',
            text: '¡No es la policía, Font! Es el 10° de Caballería del Ejército, y bajaron una ametralladora en las vías. Tomá este revólver: tiene unas pocas balas; cuando se acaben, volvemos a tirar piedras.',
          },
          {
            speaker: 'facon',
            name: 'José «Facón Grande» Font',
            role: 'Columna del Norte · Estación Tehuelches',
            text: 'Si ya trajeron tropa de línea con ametralladora pesada, agachate cuando barran las ráfagas o ganemos los techos de los vagones para silenciarla.',
          },
        ],
      },
      {
        id: 'dt3_jaramillo',
        x: 7870,
        lines: [
          {
            speaker: 'facon',
            name: 'José «Facón Grande» Font',
            role: 'Rumbo a Estación Jaramillo',
            text: 'Ahí está el desvío de Estación Jaramillo. Ya enviaron recado de parlamentar en el andén. Último tramo, compañero: pasemos con cautela hasta la estación.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil3_tregua',
        triggerX: 5680,
        actLabel: 'Acto III · 21 de diciembre de 1921 · Cañadón de Tehuelches',
        title: 'Ejército Nacional y promesa de tregua',
        context:
          'Tras superar Estación Tehuelches comprendes que enfrentan a tropas regulares del 10° de Caballería. Un emisario ofrece garantías de parlamentar en Estación Jaramillo si la columna depone las armas.',
        choices: [
          {
            id: 'dispersar_jovenes',
            label: 'Dispersar a los peones jóvenes por la estepa',
            summary:
              'Ordenas a los muchachos y carreros sin montura alejarse por los cañadones antes del choque, mientras cubres la retirada hacia Jaramillo.',
            consequenceHint: '+4 piedras · Estamina plena · -25% alerta en la zona',
          },
          {
            id: 'columna_unida',
            label: 'Mantener la columna unida rumbo al andén',
            summary:
              'Reagrupas a los carreros veteranos bajo una sola voz para exigir garantías colectivas al bajar a parlamentar frente a Jaramillo.',
            consequenceHint: '+2 aliados en el cañadón · +1 Vitalidad · Patrullas en alerta',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(3),
  },

  4: {
    id: 4,
    roman: 'Acto IV',
    title: 'Estancia La Anita: El cerco en el sur',
    subtitle: 'Semanas antes de Tehuelches · Lago Argentino',
    dateLabel: '7–10 de diciembre de 1921',
    locationLabel: 'Estancia La Anita · Lago Argentino',
    backdropUrl: '/src/assets/images/act4_la_anita_cordillera_1797015435377.jpg',
    playerVariant: 'simon',
    historicalBrief:
      'A comienzos de diciembre de 1921, semanas antes de que cayera la columna de Facón Grande en el norte, el 10° de Caballería cercó a Antonio Soto y a cientos de peones en Estancia La Anita, junto al Lago Argentino. Mientras la columna del sur debate en asamblea su próximo paso, llega un bando militar pidiendo la rendición bajo promesa oficial de respetar la vida y otorgar garantías.',
    objectiveSummary:
      'Participa de la asamblea en Estancia La Anita, revisa la proclama oficial y abre paso ante el cerco.',
    palette: {
      skyTop: '#1c2430',
      skyBottom: '#6d6963',
      ground: '#29231d',
      platform: '#4a3a2d',
      platformTrim: '#8b7760',
      accent: '#c82828',
      lampGlow: '#e8a848',
    },
    worldWidth: 14100,
    spawn: { x: 100, y: 538 },
    openingDialogue: [
      {
        speaker: 'compa',
        name: 'Peón de La Anita',
        role: 'Estancia La Anita · 7 de diciembre de 1921',
        text: '¡Soto, el 10° de Caballería cerró los caminos alrededor del Lago Argentino! Dicen que en los galpones colgaron un bando prometiendo garantías y respeto a la vida si entregamos las armas.',
      },
      {
        speaker: 'simon',
        name: 'Antonio Soto',
        role: 'Sociedad Obrera de Santa Cruz · Días antes de Tehuelches',
        text: 'Mientras Facón Grande sostiene la huelga en el ramal del norte, acá quieren encerrarnos contra el lago. Muchos dudan en la asamblea, pero no podemos rendirnos sin garantías reales.',
      },
      {
        speaker: 'simon',
        name: 'Antonio Soto',
        role: 'Galpones de esquila · La Anita',
        text: 'Leamos esa proclama y hablemos con los compañeros antes de decidir entre todos qué medida vamos a tomar.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'simon',
        name: 'Antonio Soto',
        role: 'Hito Fronterizo · 10 de diciembre de 1921',
        text: 'Ahí atrás queda Santa Cruz bajo las armas del 10° de Caballería. Ni los bandos de rendición ni la palabra empeñada frenaron los fusilamientos detrás de los galpones.',
      },
      {
        speaker: 'narrator',
        name: 'Cordillera de los Andes',
        role: 'Rumbo al exilio en Chile',
        text: 'Con el viento andino en contra, Antonio Soto cruzó el hito fronterizo para salvar su vida y denunciar ante los trabajadores de Chile y del mundo la matanza de Estancia La Anita.',
      },
    ],
    mountedPatrolZones: [
      { id: 'patrol_cordillera_1', triggerX: 5250, endX: 12150, coatStyle: 'tordillo' },
    ],
    platforms: [
      { id: 'g4', x: 0, y: 600, w: 14100, h: 140, kind: 'ground' },

      // Zona 1: Estancia La Anita · Galpones de Esquila (0 – 2300)
      { id: 'b4_f1', x: 290, y: 540, w: 120, h: 60, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },
      { id: 's4_1', x: 470, y: 484, w: 265, h: 16, kind: 'roof', propStyle: 'patagonia_shed', grabbable: true, oneWay: true },
      { id: 'b4_c1', x: 920, y: 540, w: 115, h: 60, kind: 'barricade', propStyle: 'dock_crates', grabbable: true },
      { id: 's4_2', x: 1320, y: 484, w: 265, h: 16, kind: 'roof', propStyle: 'patagonia_shed', grabbable: true, oneWay: true },
      { id: 'b4_f2', x: 1750, y: 540, w: 120, h: 60, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },

      // Zona 2: Cerco del 10° y Corrales Exteriores (2300 – 4400)
      { id: 'b4_cart1', x: 2560, y: 532, w: 124, h: 68, kind: 'barricade', propStyle: 'cart', grabbable: true },
      { id: 'b4_crates2', x: 3340, y: 544, w: 96, h: 56, kind: 'barricade', propStyle: 'dock_crates', grabbable: true },
      { id: 'b4_bales3', x: 3860, y: 540, w: 120, h: 60, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },

      // Zona 3: Precordillera abierta a caballo con vados de deshielo (4400 – 12200)
      { id: 'tr4_1', x: 4950, y: 562, w: 96, h: 38, kind: 'barricade', propStyle: 'tranquera', grabbable: true },
      { id: 'tr4_2', x: 7620, y: 562, w: 96, h: 38, kind: 'barricade', propStyle: 'tranquera', grabbable: true },
      { id: 'tr4_3', x: 10380, y: 562, w: 96, h: 38, kind: 'barricade', propStyle: 'tranquera', grabbable: true },

      // Zona 4: Retén fronterizo de campaña y Hito (12250 – 14100)
      { id: 'b4_crates3', x: 12865, y: 544, w: 96, h: 56, kind: 'barricade', propStyle: 'dock_crates', grabbable: true },
    ],
    shadows: [
      // Zona 1
      { id: 'sh4_1', x: 495, y: 504, w: 94, h: 96, label: 'Bajo el galpón', coverKind: 'shadow' },
      { id: 'sh4_2', x: 1090, y: 518, w: 106, h: 82, label: 'Fardos de lana', coverKind: 'wool_bales' },
      { id: 'sh4_3', x: 1345, y: 504, w: 94, h: 96, label: 'Bajo el galpón', coverKind: 'shadow' },
      { id: 'sh4_4', x: 1960, y: 526, w: 102, h: 74, label: 'Coirones', coverKind: 'coiron' },

      // Zona 2
      { id: 'sh4_5', x: 2380, y: 518, w: 104, h: 82, label: 'Coirones', coverKind: 'coiron' },
      { id: 'sh4_6', x: 2850, y: 514, w: 118, h: 86, label: 'Rocas del cañadón', coverKind: 'canadon_rock' },
      { id: 'sh4_7', x: 3490, y: 515, w: 118, h: 85, label: 'Carro volcado', coverKind: 'overturned_cart' },
      { id: 'sh4_8', x: 4060, y: 514, w: 118, h: 86, label: 'Rocas del corral', coverKind: 'canadon_rock' },

      // Zona 3 y Zona 4 (coberturas naturales de estepa y rocas del retén)
      { id: 'sh4_9', x: 4680, y: 514, w: 118, h: 86, label: 'Rocas andinas', coverKind: 'canadon_rock' },
      { id: 'sh4_10', x: 8260, y: 514, w: 118, h: 86, label: 'Rocas andinas', coverKind: 'canadon_rock' },
      { id: 'sh4_11', x: 10860, y: 526, w: 102, h: 74, label: 'Coirones', coverKind: 'coiron' },
      { id: 'sh4_12', x: 12690, y: 514, w: 118, h: 86, label: 'Rocas del retén', coverKind: 'canadon_rock' },
      { id: 'sh4_13', x: 13190, y: 514, w: 118, h: 86, label: 'Rocas del retén', coverKind: 'canadon_rock' },
    ],
    guards: [
      // Zona 1: Avanzadilla frente al casco
      { id: 's4_1', x: 1640, y: 600, minX: 1520, maxX: 1730, speed: 78, visionRange: 175, dir: -1, kind: 'soldier', hp: 2 },

      // Zona 2: Patrullas del 10° de Caballería en los corrales exteriores
      { id: 's4_2', x: 2740, y: 600, minX: 2580, maxX: 2980, speed: 86, visionRange: 210, dir: -1, kind: 'soldier', hp: 3, isShooter: true },
      { id: 's4_3', x: 3280, y: 600, minX: 3060, maxX: 3460, speed: 88, visionRange: 215, dir: -1, kind: 'soldier', hp: 3, hasShield: true },
      { id: 's4_4', x: 3920, y: 600, minX: 3740, maxX: 4140, speed: 92, visionRange: 220, dir: -1, kind: 'soldier', hp: 3, isShooter: true },

      // Zona 4: Retén fronterizo del 10° de Caballería custodiando la barrera alta
      { id: 's4_5', x: 12950, y: 600, minX: 12810, maxX: 13150, speed: 82, visionRange: 215, dir: -1, kind: 'soldier', hp: 3, hasShield: true },
      { id: 's4_6', x: 13260, y: 600, minX: 13150, maxX: 13365, speed: 86, visionRange: 225, dir: -1, kind: 'soldier', hp: 3, isShooter: true },
    ],
    hazards: [
      { id: 'haz4_1', x: 5600, y: 586, w: 86, h: 14, kind: 'dry_gully', label: 'Zanjón rocoso' },
      { id: 'haz4_vado1', x: 6140, y: 590, w: 800, h: 10, kind: 'meltwater_ford', label: 'Vado pedregoso' },
      { id: 'haz4_2', x: 7160, y: 574, w: 78, h: 26, kind: 'barbed_wire', label: 'Alambrado fronterizo' },
      { id: 'haz4_3', x: 8880, y: 586, w: 86, h: 14, kind: 'dry_gully', label: 'Zanjón de piedra' },
      { id: 'haz4_vado2', x: 9240, y: 590, w: 860, h: 10, kind: 'meltwater_ford', label: 'Vado de deshielo' },
      { id: 'haz4_4', x: 11080, y: 574, w: 78, h: 26, kind: 'barbed_wire', label: 'Alambrado fronterizo' },
      { id: 'haz4_5', x: 11640, y: 586, w: 86, h: 14, kind: 'dry_gully', label: 'Zanjón rocoso' },
    ],
    allies: [
      { id: 'w4_1', x: 215, y: 600, minX: 125, maxX: 265, kind: 'banner', rallied: true, hasFlag: true },
      { id: 'w4_rez1', x: 2170, y: 600, minX: 2120, maxX: 4180, kind: 'fighter', rallied: false },
      { id: 'w4_rez2', x: 2225, y: 600, minX: 2140, maxX: 4180, kind: 'fighter', rallied: false },
    ],
    cavalry: [],
    searchlights: [],
    interactables: [
      // Zona 1: Asamblea y galpones de La Anita
      { id: 'br4_1', x: 150, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Fogón de la asamblea' },
      {
        id: 'hist4_bando',
        x: 660,
        y: 518,
        w: 52,
        h: 82,
        kind: 'historic_object',
        label: 'Leer proclama militar de rendición',
      },
      { id: 'sp4_1', x: 785, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'sp4_2', x: 1245, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'med4_1', x: 1430, y: 454, w: 34, h: 30, kind: 'medkit', label: 'Botiquín del galpón (+2 Vitalidad)' },

      // Zona 2: Testimonio del sobreviviente y fuga desde los corrales
      { id: 'sp4_3', x: 2748, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      {
        id: 'hist4_sobreviviente',
        x: 3650,
        y: 535,
        w: 56,
        h: 65,
        kind: 'historic_object',
        label: 'Escuchar al peón herido',
      },
      { id: 'med4_2', x: 4140, y: 570, w: 34, h: 30, kind: 'medkit', label: 'Botiquín de campaña (+2 Vitalidad)' },

      // Zona 3: Precordillera y vados de deshielo
      { id: 'sp4_4', x: 4600, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'tr_water_4_1', x: 5940, y: 560, w: 64, h: 40, kind: 'horse_trough', label: 'Vertiente cordillerana' },
      { id: 'tr_water_4_2', x: 8140, y: 560, w: 64, h: 40, kind: 'horse_trough', label: 'Arroyo cordillerano' },
      { id: 'tr_water_4_3', x: 10660, y: 560, w: 64, h: 40, kind: 'horse_trough', label: 'Vertiente del paso' },

      // Zona 4: Retén fronterizo y Hito
      { id: 'sp4_5', x: 12510, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'med4_3', x: 12600, y: 570, w: 34, h: 30, kind: 'medkit', label: 'Botiquín del paso (+2 Vitalidad)' },
      { id: 'br4_2', x: 13000, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Fogata del retén militar' },
      {
        id: 'lev4_reten',
        x: 13335,
        y: 550,
        w: 42,
        h: 50,
        kind: 'lever',
        label: 'Levantar barrera del retén',
        targetGateId: 'gate4_reten',
      },
      {
        id: 'exit4_hito',
        x: 13720,
        y: 480,
        w: 110,
        h: 120,
        kind: 'exit_door',
        label: 'Cruzar la frontera',
      },
    ],
    gates: [
      { id: 'gate4_reten', x: 13395, y: 410, w: 28, h: 190, open: false },
    ],
    checkpoints: [
      { id: 'cp4_1', x: 100, y: 600, sceneName: 'Estancia La Anita' },
      { id: 'cp4_2', x: 2320, y: 600, sceneName: 'Corrales Exteriores' },
      { id: 'cp4_3', x: 4460, y: 600, sceneName: 'Sendero Cordillerano' },
      { id: 'cp4_4', x: 12300, y: 600, sceneName: 'Retén Fronterizo' },
    ],
    dialogueTriggers: [
      {
        id: 'dt4_corrales',
        x: 2360,
        lines: [
          {
            speaker: 'narrator',
            name: 'Corrales de Estancia La Anita',
            role: '8 de diciembre de 1921',
            text: 'Patrullas del 10° de Caballería vigilan el camino frente a los corrales; detrás del alambrado cerrado quedan tierra removida, gorras y pañuelos tirados junto a las zanjas. Escabúllete entre las rocas y coirones.',
          },
        ],
      },
      {
        id: 'dt4_hito',
        x: 12380,
        lines: [
          {
            speaker: 'simon',
            name: 'Antonio Soto',
            role: 'Retén Fronterizo',
            text: 'Quedó atrás la patrulla a caballo, pero ahí adelante montaron un retén de campaña con barrera alta. Habrá que desmontar y abrir paso a pie hasta el Hito.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil4_laanita',
        triggerX: 2095,
        actLabel: 'Acto IV · 8 de diciembre de 1921 · Estancia La Anita',
        title: 'La asamblea frente al bando de rendición',
        context:
          'Al salir de los galpones de la estancia, dos peones rezagados dudan entre confiar en el bando del 10° de Caballería o abrir paso hacia los corrales exteriores antes del amanecer.',
        choices: [
          {
            id: 'convencer_rezagados',
            label: 'Convencer a los peones rezagados y abrir paso juntos',
            summary:
              'Adviertes a los compañeros frente a ti que la promesa militar es una trampa; ambos se suman a tu avance hacia los corrales, aunque el movimiento despierta mayor alerta en la guardia.',
            consequenceHint: 'Los 2 peones te acompañan · +1 Vitalidad (y máx. +1) · Mayor alerta en Zona 2',
          },
          {
            id: 'partir_rapido',
            label: 'Partir rápido en silencio hacia la montaña',
            summary:
              'Aprovechas la penumbra previa al relevo para cruzar solo en silencio hacia los corrales exteriores; los rezagados se dispersan y las patrullas mantienen menor alerta inicial.',
            consequenceHint: '+4 piedras · Estamina plena · +10% agilidad · Menor alerta en Zona 2',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(4),
  },

  5: {
    id: 5,
    roman: 'Acto Extra I',
    title: 'Las mujeres de La Catalana',
    subtitle: 'Puerto San Julián · La defensa frente al 10° de Caballería',
    dateLabel: '17 de febrero de 1922',
    locationLabel: 'Santa Cruz · Puerto San Julián',
    backdropUrl: '/src/assets/images/act5_san_julian_1922_1797172056897.jpg',
    playerVariant: 'maud_foster',
    isExtraAct: true,
    historicalBrief:
      'El 17 de febrero de 1922, con los fusilamientos de la estepa todavía recientes, patrullas del 10° de Caballería recorren Puerto San Julián tras la campaña rural. Cuando grupos de soldados de franco intentan forzar la entrada de «La Catalana», Maud Foster, Consuelo García, Ángela Fortunato, Amalia Rodríguez y María Juliache —junto a la regenta Paulina Rovira— cierran filas en el zaguán y el portón.',
    objectiveSummary:
      'Cruza la calle con sigilo hasta La Catalana, reúnete con Paulina Rovira y resiste junto a tus 4 compañeras las tandas del 10° hasta enfrentar a la comisión policial.',
    palette: {
      skyTop: '#161c24',
      skyBottom: '#4e5256',
      ground: '#26211c',
      platform: '#3e332a',
      platformTrim: '#7a6854',
      accent: '#c82828',
      lampGlow: '#e8a848',
    },
    worldWidth: 3050,
    spawn: { x: 100, y: 538 },
    openingDialogue: [
      {
        speaker: 'maud',
        name: 'Maud Foster',
        role: 'Pupila de «La Catalana» · Puerto San Julián, 17 de febrero de 1922',
        text: 'Las patrullas del 10° de Caballería andan armadas por el puerto después de la campaña en las estancias. Tengo que cruzar la calle sin llamar la atención y llegar rápido a La Catalana para avisar a Paulina y a las muchachas.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'guard',
        name: 'Comisario de Puerto San Julián',
        role: 'Comisión policial armada · 17 de febrero de 1922',
        text: '¡Basta de escándalo en la vía pública! Quedan todas detenidas por desacato y ofensa a las fuerzas nacionales. Pidan disculpas a la tropa si pretenden seguir trabajando en este puerto.',
      },
      {
        speaker: 'maud',
        name: 'Maud Foster',
        role: 'En nombre de las cinco mujeres de La Catalana',
        text: 'Ninguna de nosotras va a pedir perdón ni va a agachar la cabeza ante quienes fusilaron a los peones.',
      },
      {
        speaker: 'narrator',
        name: 'Memoria de Puerto San Julián',
        role: 'Destierro y dignidad (1922)',
        text: 'Consuelo García, Ángela Fortunato, Amalia Rodríguez, María Juliache y Maud Foster fueron interrogadas en la comisaría y desterradas del puerto sin retractarse jamás. Años más tarde Maud regresó a San Julián, donde hoy descansan sus restos junto a la dignidad de aquella noche.',
      },
    ],
    platforms: [
      { id: 'g5', x: 0, y: 600, w: 3050, h: 140, kind: 'ground' },

      // Parte 1: Llegada sigilosa por el puerto hacia La Catalana (0 – 1350)
      { id: 'b5_1', x: 440, y: 544, w: 118, h: 56, kind: 'barricade', propStyle: 'dock_crates', grabbable: true },
      { id: 's5_1', x: 855, y: 486, w: 245, h: 16, kind: 'roof', propStyle: 'patagonia_shed', grabbable: true, oneWay: true },
      { id: 'b5_2', x: 1240, y: 542, w: 108, h: 58, kind: 'barricade', propStyle: 'cart', grabbable: true },

      // Parte 2: Patio delantero de La Catalana y calle derecha de defensa (1365 – 3050)
      { id: 'b5_3', x: 1945, y: 548, w: 96, h: 52, kind: 'barricade', propStyle: 'dock_crates', grabbable: true, oneWay: true },
      { id: 'b5_4', x: 2425, y: 544, w: 112, h: 56, kind: 'barricade', propStyle: 'dock_crates', grabbable: true, oneWay: true },
      { id: 's5_2', x: 2710, y: 486, w: 250, h: 16, kind: 'roof', propStyle: 'patagonia_shed', grabbable: true, oneWay: true },
    ],
    shadows: [
      { id: 'sh5_1', x: 260, y: 526, w: 96, h: 74, label: 'Coirones del puerto', coverKind: 'coiron' },
      { id: 'sh5_2', x: 880, y: 504, w: 92, h: 96, label: 'Bajo el alero', coverKind: 'shadow' },
      { id: 'sh5_3', x: 1675, y: 506, w: 130, h: 94, label: 'Galería de La Catalana', coverKind: 'shadow' },
      { id: 'sh5_4', x: 2740, y: 504, w: 105, h: 96, label: 'Galpón del puerto', coverKind: 'iron_shed' },
    ],
    guards: [
      // Parte 1: Patrullas armadas del 10° vigilando el puerto (investigan piedras normalmente, NO huyen)
      { id: 's5_p1_1', x: 700, y: 600, minX: 590, maxX: 830, speed: 68, visionRange: 175, dir: -1, kind: 'soldier', hp: 2, isShooter: true, offDuty: false },
      { id: 's5_p1_2', x: 1120, y: 600, minX: 1000, maxX: 1215, speed: 70, visionRange: 175, dir: -1, kind: 'soldier', hp: 2, isShooter: true, offDuty: false },
    ],
    hazards: [],
    allies: [
      { id: 'w5_consuelo', x: 1695, y: 600, minX: 1625, maxX: 2110, kind: 'fighter', rallied: false, displayName: 'Consuelo García' },
      { id: 'w5_angela', x: 1780, y: 600, minX: 1625, maxX: 2110, kind: 'fighter', rallied: false, displayName: 'Ángela Fortunato' },
      { id: 'w5_amalia', x: 1865, y: 600, minX: 1625, maxX: 2110, kind: 'fighter', rallied: false, displayName: 'Amalia Rodríguez' },
      { id: 'w5_maria', x: 1950, y: 600, minX: 1625, maxX: 2110, kind: 'fighter', rallied: false, displayName: 'María Juliache' },
    ],
    cavalry: [],
    searchlights: [],
    interactables: [
      { id: 'sp5_1', x: 340, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras de la calle (+3)' },
      { id: 'med5_1', x: 1455, y: 570, w: 34, h: 30, kind: 'medkit', label: 'Agua y paños del zaguán (+2 Vitalidad)' },
      { id: 'sp5_2', x: 1765, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger escobas y palos del zaguán (+3)' },
      { id: 'med5_2', x: 2210, y: 570, w: 34, h: 30, kind: 'medkit', label: 'Botiquín del portón (+2 Vitalidad)' },
      { id: 'sp5_3', x: 2305, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger cascotes y palos de la vereda (+3)' },
      {
        id: 'exit5_comision',
        x: 2230,
        y: 500,
        w: 132,
        h: 100,
        kind: 'exit_door',
        label: 'Enfrentar a la comisión policial',
      },
    ],
    gates: [],
    checkpoints: [
      { id: 'cp5_1', x: 100, y: 600, sceneName: 'Puerto San Julián' },
      { id: 'cp5_2', x: 1490, y: 600, sceneName: 'Entrada de La Catalana' },
    ],
    dialogueTriggers: [
      {
        id: 'dt5_paulina',
        x: 1515,
        lines: [
          {
            speaker: 'paulina',
            name: 'Paulina Rovira',
            role: 'Regenta de «La Catalana»',
            text: '¡Llegaste a tiempo, Maud! Suben grupos de soldados de franco desde el puerto con intención de entrar a la fuerza. Consuelo, Ángela, Amalia y María ya están listas en el zaguán: decidamos cómo frenarlos en el portón.',
          },
          {
            speaker: 'maud',
            name: 'Maud Foster',
            role: 'Pupila de «La Catalana»',
            text: 'No les vamos a abrir la puerta, Paulina. Nos quedamos las cinco juntas defendiendo la entrada de La Catalana.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil5_lacatalana',
        triggerX: 99999,
        actLabel: 'Acto Extra I · 17 de febrero de 1922 · La Catalana',
        title: 'Defensa del portón de La Catalana',
        context:
          'Paulina, Consuelo, Ángela, Amalia, María y Maud ya cerraron filas en el zaguán mientras los primeros soldados de franco del 10° avanzan por la vereda hacia el portón.',
        choices: [
          {
            id: 'trabar_puertas',
            label: 'Trabar el portón y resistir desde el zaguán',
            summary:
              'Cruzan mesas y tablones en el umbral del portón: los soldados deberán forzar primero la tranca mientras los desgastas con cascotes y palos (Q) desde atrás y rematas con la escoba (F) si ceden las maderas.',
            consequenceHint: 'Barricada con resistencia en el portón · +3 escobas y palos del zaguán · +1 Vitalidad',
          },
          {
            id: 'salir_al_frente',
            label: 'Plantar cara juntas al frente del zaguán',
            summary:
              'Sin tranca ni cobertura en la puerta, la presión entra directa sobre las cinco, pero tus compañeras cierran una línea firme en el umbral con mayor daño y empuje de escoba sin ceder terreno.',
            consequenceHint: 'Sin tranca en el portón · Línea firme con mayor daño y empuje de escoba',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(5),
  },

  6: {
    id: 6,
    roman: 'Acto Extra II',
    title: 'Kurt Wilckens · Calle Fitz Roy',
    subtitle: 'Buenos Aires · 27 de enero de 1923',
    dateLabel: '27 de enero de 1923',
    locationLabel: 'Buenos Aires · Palermo, Calle Fitz Roy 2461',
    backdropUrl: '/src/assets/images/act6_palermo_1923_1797256399286.jpg',
    playerVariant: 'kurt_wilckens',
    isExtraAct: true,
    historicalBrief:
      'El 27 de enero de 1923, tras conocerse en Buenos Aires los fusilamientos sin juicio en Santa Cruz, el militante anarquista alemán Kurt Gustav Wilckens se dirige hacia el domicilio del teniente coronel Héctor Benigno Varela en la calle Fitz Roy 2461, en el barrio de Palermo.',
    objectiveSummary:
      'Atraviesa las cuadras de Pacífico ocultando el paquete de las paradas policiales, espera en Fitz Roy 2461 a que la niña del barrio quede fuera de peligro y completa la acción ante Varela antes de que llegue el vigilante de la esquina.',
    palette: {
      skyTop: '#9a8c76',
      skyBottom: '#d8c5a0',
      ground: '#3a322a',
      platform: '#4e4236',
      platformTrim: '#8b7965',
      accent: '#c82828',
      lampGlow: '#e8b968',
    },
    worldWidth: 3400,
    spawn: { x: 100, y: 538 },
    openingDialogue: [
      {
        speaker: 'wilckens',
        name: 'Kurt Gustav Wilckens',
        role: 'Obrero y militante pacifista · Buenos Aires, mañana del 27 de enero de 1923',
        text: 'Desde que llegaron las noticias de Santa Cruz no puedo mirar para otro lado. Hay que evitar las paradas policiales hasta llegar a Fitz Roy 2461: Varela va a tener que responder por los fusilamientos.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'guard',
        name: 'Agente de parada (Palermo)',
        role: 'Policía de la Capital · Esquina de Fitz Roy, 27 de enero de 1923',
        text: '¡Alto ahí, quede quieto con las manos a la vista! No intente escapar... ¿cómo, no va a correr?',
      },
      {
        speaker: 'wilckens',
        name: 'Kurt Gustav Wilckens',
        role: 'Frente a Fitz Roy 2461',
        text: 'No voy a huir ni a resistirme. «No fue venganza; la venganza es indigna de un anarquista.» Él ordenó fusilar sin juicio a cientos de peones en la Patagonia; yo cumplí con mi conciencia y acepto lo que siga.',
      },
      {
        speaker: 'narrator',
        name: 'Memoria Obrera · Penitenciaría Nacional (1923)',
        role: '15 de junio de 1923 · Buenos Aires',
        text: 'Wilckens fue detenido sin resistencia en la misma vereda de Fitz Roy. Cinco meses después, mientras convalecía en su celda de la Penitenciaría Nacional, fue asesinado a traición por Jorge Ernesto Pérez Millán Temperley, miembro de la Liga Patriótica Argentina, provocando una huelga general de repudio en la ciudad.',
      },
    ],
    platforms: [
      { id: 'g6', x: 0, y: 600, w: 3400, h: 140, kind: 'ground' },

      // Tramo 1: Cuadras de Pacífico hacia Fitz Roy (0 – 2020) — todo apoyado en la vereda, sin balcones flotantes
      { id: 'b6_1', x: 380, y: 544, w: 105, h: 56, kind: 'barricade', propStyle: 'cart', grabbable: true },
      { id: 'b6_2', x: 760, y: 536, w: 112, h: 64, kind: 'barricade', propStyle: 'kiosk', grabbable: true, oneWay: true },
      { id: 'b6_crates', x: 1070, y: 544, w: 104, h: 56, kind: 'barricade', propStyle: 'dock_crates', grabbable: true },
      { id: 'b6_3', x: 1480, y: 544, w: 108, h: 56, kind: 'barricade', propStyle: 'cobble_barricade', grabbable: true },

      // Tramo 2: Entrada de la cuadra de Fitz Roy 2461 (carro de reparto apoyado en la calle)
      { id: 'b6_4', x: 2255, y: 548, w: 138, h: 52, kind: 'barricade', propStyle: 'cart', grabbable: true, oneWay: true },
    ],
    shadows: [
      { id: 'sh6_1', x: 245, y: 486, w: 96, h: 114, label: 'Zaguán de Pacífico', coverKind: 'zaguan_pillar' },
      { id: 'sh6_2', x: 768, y: 504, w: 96, h: 96, label: 'Quiosco de diarios', coverKind: 'kiosk' },
      { id: 'sh6_3', x: 1295, y: 455, w: 108, h: 145, label: 'Tipa de Palermo', coverKind: 'palermo_tree' },
      { id: 'sh6_4', x: 1775, y: 486, w: 110, h: 114, label: 'Pilares del portón', coverKind: 'zaguan_pillar' },
    ],
    guards: [
      { id: 'g6_1', x: 640, y: 600, minX: 515, maxX: 740, speed: 62, visionRange: 175, dir: -1, kind: 'police', hp: 2 },
      { id: 'g6_2', x: 1170, y: 600, minX: 980, maxX: 1275, speed: 66, visionRange: 180, dir: -1, kind: 'police', hp: 2 },
      { id: 'g6_3', x: 1675, y: 600, minX: 1595, maxX: 1765, speed: 64, visionRange: 180, dir: -1, kind: 'police', hp: 2 },
      // Vigilante de parada en la esquina derecha de Fitz Roy (acude corriendo tras la detonación)
      { id: 'g6_corner', x: 3260, y: 600, minX: 3180, maxX: 3340, speed: 56, visionRange: 150, dir: -1, kind: 'police', hp: 3 },
    ],
    hazards: [],
    allies: [],
    cavalry: [],
    searchlights: [],
    interactables: [
      { id: 'sp6_1', x: 295, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras de la calle (+3)' },
      { id: 'sp6_2', x: 1410, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger adoquines sueltos (+3)' },
      { id: 'med6_1', x: 1880, y: 570, w: 34, h: 30, kind: 'medkit', label: 'Pañuelo y agua de la fuente (+2 Vitalidad)' },
      {
        id: 'act6_fitzroy_target',
        x: 2565,
        y: 500,
        w: 480,
        h: 100,
        kind: 'exit_door',
        label: 'Lanzar paquete sobre Varela (E / Q)',
      },
    ],
    gates: [],
    checkpoints: [
      { id: 'cp6_1', x: 100, y: 600, sceneName: 'Calles de Pacífico' },
      { id: 'cp6_2', x: 2040, y: 600, sceneName: 'Cuadra de Fitz Roy 2461' },
    ],
    dialogueTriggers: [
      {
        id: 'dt6_fitzroy',
        x: 2140,
        lines: [
          {
            speaker: 'wilckens',
            name: 'Kurt Gustav Wilckens',
            role: 'Frente a Fitz Roy 2461 · Palermo',
            text: 'Ahí está la casa número 2461. Varela sale solo a la vereda y empieza a caminar rumbo a Santa Fe. Pero una niña del barrio cruza por delante: mediré el momento exacto antes de que alcance la esquina para lanzar sin herir a nadie.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil6_conciencia',
        triggerX: 1980,
        actLabel: 'Acto Extra II · 27 de enero de 1923 · Calle Fitz Roy',
        title: 'La conciencia antes de Fitz Roy 2461',
        context:
          'A pocos metros de la cuadra de Fitz Roy, el peso del paquete recuerda el principio pacifista que siempre defendiste. En instantes habrá que cuidar ante todo a quien pase por la vereda.',
        choices: [
          {
            id: 'serenidad_civil',
            label: 'Priorizar la calma y resguardar a los vecinos',
            summary:
              'Aseguras el paso sereno y te concentras en medir cada segundo frente a la verja para que ningún transeúnte corra peligro; tras el estallido tendrás mayor entereza antes de que llegue el vigilante.',
            consequenceHint: '+1 Vitalidad (y máx. +1) · Estamina plena · +1,2s extra antes de la detención',
          },
          {
            id: 'avance_decidido',
            label: 'Avanzar decidido aceptando el desenlace',
            summary:
              'Aceleras el paso hacia el 2461 asumiendo desde el primer instante las consecuencias físicas y policiales de la acción sobre tu propio cuerpo.',
            consequenceHint: '+3 piedras · +10% agilidad · Estamina plena · Mayor tensión inicial',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(6),
  },
};
