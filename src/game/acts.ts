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
        text: '¡Soto! La policía territorial y la Liga Patriótica acordonaron los galpones de lana y detuvieron a tres compañeros en la costa. La Sociedad Rural se niega siquiera a recibir el pliego.',
      },
      {
        speaker: 'simon',
        name: 'Antonio Soto',
        role: 'Secretario de la Sociedad Obrera · FORA',
        text: 'Primero lo urgente: tenemos que asistir a los 3 compañeros heridos en el camino con [E] —sin ellos no podremos abrir el retén policial rumbo a la Sociedad Obrera. Recoge piedras del ripio (Q para arrojar, F de cerca) y cúbrete entre coirones y fardos.',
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
      { id: 'com1_2', x: 2560, y: 550, w: 40, h: 50, kind: 'comrade', label: 'Asistir al peón detenido' },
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
            text: '¡Soto! Pulsa E junto a nosotros —o alza nuestra bandera roja atrás— para reagrupar a los peones y portuarios. La Liga Patriótica y la policía vigilan la carga de lana.',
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
        title: 'Asamblea en la Sociedad Obrera',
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
      'Recorre la estepa, suma peones y firma vales formales de la Sociedad Obrera en las 3 estancias (Bella Vista, La Flor y El Tero) y reúne la columna rumbo a Estación Jaramillo.',
    palette: {
      skyTop: '#2c3a47',
      skyBottom: '#8f989e',
      ground: '#33291f',
      platform: '#4e4032',
      platformTrim: '#9e845c',
      accent: '#c82828',
      lampGlow: '#e8a848',
    },
    worldWidth: 10500,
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
        text: 'Entonces la estepa entera vuelve a parar. Recorreremos Bella Vista, La Flor y El Tero para sumar a los peones en huelga y dejar vales firmados por víveres y caballos, con disciplina obrera.',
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
        text: '¡Soto, malas noticias del puerto! El teniente coronel Varela desembarcó otra vez en Río Gallegos con el 10° de Caballería… pero esta vez no viene a mediar: trae orden de represión sin cuartel.',
      },
      {
        speaker: 'simon',
        name: 'Antonio Soto',
        role: 'Columna Rural · Rumbo al norte',
        text: '¿Y la columna de José «Facón Grande» Font? Tenemos que avisarles antes de que los rodeen en la línea del ferrocarril.',
      },
      {
        speaker: 'compa',
        name: 'Chasqui a caballo',
        role: 'Rumbo a Estación Jaramillo',
        text: 'Facón Grande resiste hacia el norte, cerca de Estación Jaramillo. ¡La columna entera está lista para marchar!',
      },
    ],
    platforms: [
      { id: 'g2', x: 0, y: 600, w: 10500, h: 140, kind: 'ground' },

      // Tramo 1: Cruce de la Estepa (tramo amplio y abierto para galopar)
      { id: 'tr2_1', x: 1460, y: 558, w: 112, h: 42, kind: 'barricade', propStyle: 'tranquera', grabbable: true },
      { id: 'b2_1', x: 1790, y: 542, w: 125, h: 58, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },

      // Tramo 2: Estancia Bella Vista (fardos + galpón bajo + carro)
      { id: 'b2_2', x: 2870, y: 540, w: 130, h: 60, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },
      { id: 's2_1', x: 3045, y: 484, w: 265, h: 16, kind: 'roof', propStyle: 'patagonia_shed', grabbable: true, oneWay: true },
      { id: 'b2_3', x: 4050, y: 542, w: 130, h: 58, kind: 'barricade', propStyle: 'cart', grabbable: true },

      // Estepa abierta entre Bella Vista y La Flor
      { id: 'tr2_2', x: 5100, y: 558, w: 112, h: 42, kind: 'barricade', propStyle: 'tranquera', grabbable: true },

      // Tramo 3: Estancia La Flor
      { id: 'b2_4', x: 6650, y: 540, w: 125, h: 60, kind: 'barricade', propStyle: 'dock_crates', grabbable: true },

      // Estepa abierta entre La Flor y El Tero
      { id: 'tr2_3', x: 7840, y: 558, w: 112, h: 42, kind: 'barricade', propStyle: 'tranquera', grabbable: true },

      // Tramo 4: Estancia El Tero (carro + galpón bajo de esquila + fardos)
      { id: 'b2_5', x: 8790, y: 538, w: 135, h: 62, kind: 'barricade', propStyle: 'cart', grabbable: true },
      { id: 's2_2', x: 8970, y: 484, w: 265, h: 16, kind: 'roof', propStyle: 'patagonia_shed', grabbable: true, oneWay: true },
      { id: 'b2_6', x: 9585, y: 540, w: 130, h: 60, kind: 'barricade', propStyle: 'wool_bales', grabbable: true },
    ],
    shadows: [
      { id: 'sh2_1', x: 820, y: 526, w: 102, h: 74, label: 'Coirones', coverKind: 'coiron' },
      { id: 'sh2_2', x: 2700, y: 526, w: 102, h: 74, label: 'Coirones', coverKind: 'coiron' },
      { id: 'sh2_shed1', x: 3070, y: 504, w: 94, h: 96, label: 'Bajo el galpón', coverKind: 'shadow' },
      { id: 'sh2_3', x: 4480, y: 526, w: 102, h: 74, label: 'Coirones', coverKind: 'coiron' },
      { id: 'sh2_4', x: 6010, y: 518, w: 106, h: 82, label: 'Fardos de lana', coverKind: 'wool_bales' },
      { id: 'sh2_5', x: 7590, y: 526, w: 102, h: 74, label: 'Coirones', coverKind: 'coiron' },
      { id: 'sh2_shed2', x: 8995, y: 504, w: 94, h: 96, label: 'Bajo el galpón', coverKind: 'shadow' },
    ],
    guards: [
      // Tramo 1: Patrulla rural en la estepa abierta
      { id: 'g2_1', x: 2160, y: 600, minX: 1990, maxX: 2350, speed: 88, visionRange: 205, dir: -1, kind: 'police', hp: 2 },

      // Tramo 2: Estancia Bella Vista (despejados de obstáculos sólidos y del galpón principal)
      { id: 'g2_2', x: 3175, y: 600, minX: 3040, maxX: 3340, speed: 92, visionRange: 210, dir: -1, kind: 'liga', hp: 2 },
      { id: 'g2_2b', x: 3470, y: 600, minX: 3345, maxX: 3580, speed: 94, visionRange: 210, dir: -1, kind: 'police', hp: 3 },

      // Tramo 3: Estancia La Flor + patrulla en la estepa
      { id: 'g2_3', x: 6270, y: 600, minX: 6150, maxX: 6420, speed: 96, visionRange: 215, dir: -1, kind: 'police', hp: 3, hasShield: true },
      { id: 'g2_3b', x: 6490, y: 600, minX: 6360, maxX: 6590, speed: 95, visionRange: 210, dir: -1, kind: 'liga', hp: 2 },
      { id: 'g2_4', x: 8360, y: 600, minX: 8235, maxX: 8490, speed: 94, visionRange: 215, dir: -1, kind: 'police', hp: 2 },

      // Tramo 4: Estancia El Tero (Liga tirador + policía con escudo)
      { id: 'g2_5', x: 9110, y: 600, minX: 8970, maxX: 9275, speed: 100, visionRange: 225, dir: -1, kind: 'liga', hp: 3, isShooter: true },
      { id: 'g2_5b', x: 9410, y: 600, minX: 9280, maxX: 9525, speed: 98, visionRange: 215, dir: -1, kind: 'police', hp: 3, hasShield: true },
    ],
    hazards: [
      { id: 'haz2_1', x: 1080, y: 574, w: 78, h: 26, kind: 'barbed_wire', label: 'Alambrado de campo' },
      { id: 'haz2_2', x: 4720, y: 586, w: 86, h: 14, kind: 'dry_gully', label: 'Zanjón seco' },
      { id: 'haz2_3', x: 5450, y: 574, w: 78, h: 26, kind: 'barbed_wire', label: 'Alambrado de campo' },
      { id: 'haz2_4', x: 7360, y: 574, w: 78, h: 26, kind: 'barbed_wire', label: 'Alambrado de campo' },
      { id: 'haz2_5', x: 8090, y: 586, w: 86, h: 14, kind: 'dry_gully', label: 'Zanjón seco' },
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

      // Estepa abierta 2→3: aguada de descanso
      {
        id: 'tr_water_2',
        x: 4910,
        y: 560,
        w: 64,
        h: 40,
        kind: 'horse_trough',
        label: 'Aguada de descanso',
      },

      // Tramo 3: Estancia La Flor (2/3)
      { id: 'br2_2', x: 5810, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Fogón de campaña' },
      { id: 'sp2_3', x: 5890, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      {
        id: 'estancia_2',
        x: 6980,
        y: 536,
        w: 58,
        h: 64,
        kind: 'estancia_post',
        label: 'Sumar peones y firmar vale de la Sociedad Obrera',
        requiredForExit: true,
      },

      // Estepa abierta 3→4: aguada de descanso
      {
        id: 'tr_water_3',
        x: 7490,
        y: 560,
        w: 64,
        h: 40,
        kind: 'horse_trough',
        label: 'Aguada de descanso',
      },

      // Tramo 4: Estancia El Tero (3/3) y salida hacia Jaramillo
      { id: 'sp2_4', x: 8660, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'med2_2', x: 9085, y: 454, w: 34, h: 30, kind: 'medkit', label: 'Botiquín en castellano (+2 Vitalidad)' },
      { id: 'sp2_5', x: 9760, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      {
        id: 'estancia_3',
        x: 9980,
        y: 536,
        w: 58,
        h: 64,
        kind: 'estancia_post',
        label: 'Sumar peones y firmar vale de la Sociedad Obrera',
        requiredForExit: true,
      },
      {
        id: 'exit2',
        x: 10240,
        y: 480,
        w: 130,
        h: 120,
        kind: 'exit_door',
        label: 'Reunir la columna rumbo a Estación Jaramillo',
      },
    ],
    gates: [],
    checkpoints: [
      { id: 'cp2_1', x: 100, y: 600, sceneName: 'Cruce de la Estepa' },
      { id: 'cp2_2', x: 2480, y: 600, sceneName: 'Estancia Bella Vista' },
      { id: 'cp2_3', x: 5740, y: 600, sceneName: 'Estancia La Flor' },
      { id: 'cp2_4', x: 8580, y: 600, sceneName: 'Estancia El Tero' },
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
    title: 'La Fuga del Fin del Mundo',
    subtitle: 'Evasión del Penal de Ushuaia',
    dateLabel: 'Noviembre de 1918',
    locationLabel: 'Tierra del Fuego · Canal Beagle',
    backdropUrl: '/src/assets/images/act3_ushuaia_prison_1918_1795110415856.jpg',
    historicalBrief:
      'Nueve años de aislamiento en el presidio austral. Con ayuda de Apolinario Barrera y otros reclusos solidarios, Simón abre los tres pabellones bajo la ventisca rumbo al Canal Beagle.',
    objectiveSummary:
      'Sigue el mapa clandestino, abriga tu paso, sabotea reflectores o roba la llave de cada celador hasta abordar el bote en el Beagle.',
    palette: {
      skyTop: '#0b121a',
      skyBottom: '#182636',
      ground: '#16202b',
      platform: '#2a394a',
      platformTrim: '#8ca7be',
      accent: '#c82828',
      lampGlow: '#e8b964',
    },
    worldWidth: 6800,
    spawn: { x: 100, y: 540 },
    hasWarmthMechanic: true,
    openingDialogue: [
      {
        speaker: 'apolinario',
        name: 'Apolinario Barrera',
        role: 'Red de fuga · Ushuaia',
        text: 'Simón, en las pasarelas altas de los talleres dejamos el mapa clandestino de la fuga: consíguelo para saber qué celador lleva cada llave y dónde sabotear los reflectores.',
      },
      {
        speaker: 'simon',
        name: 'Simón Radowitzky',
        role: 'Recluso N.° 155 · Ushuaia',
        text: 'El frío corta el aliento. No nos alejemos demasiado de los braseros y esperemos el barrido de cada reflector antes de cruzar.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'apolinario',
        name: 'Apolinario Barrera',
        role: 'Canal Beagle',
        text: '¡Sube al bote, Simón! Los remos están listos y la tormenta borra nuestras huellas en la nieve. ¡Zarpamos hacia aguas libres!',
      },
      {
        speaker: 'simon',
        name: 'Simón Radowitzky',
        role: 'Hacia la libertad',
        text: 'Ninguna cárcel del fin del mundo pudo doblegar nuestra voluntad. La solidaridad obrera volvió a abrir las rejas.',
      },
    ],
    platforms: [
      { id: 'g3', x: 0, y: 600, w: 6800, h: 140, kind: 'ice' },

      // Zona 1: Talleres y primer pabellón
      { id: 'p3_1', x: 370, y: 510, w: 180, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_2', x: 620, y: 420, w: 220, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_3', x: 920, y: 335, w: 210, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_4', x: 1200, y: 460, w: 180, h: 24, kind: 'stone', grabbable: true, oneWay: true },

      // Zona 2: Patio central con reflector 1
      { id: 'p3_5', x: 1700, y: 520, w: 140, h: 80, kind: 'stone', grabbable: true },
      { id: 'p3_6', x: 1920, y: 430, w: 220, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_7', x: 2220, y: 345, w: 240, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_8', x: 2540, y: 440, w: 210, h: 24, kind: 'stone', grabbable: true, oneWay: true },
      { id: 'p3_9', x: 2840, y: 520, w: 140, h: 80, kind: 'stone', grabbable: true },

      // Zona 3: Muralla exterior bajo la ventisca y reflector 2
      { id: 'p3_10', x: 3260, y: 505, w: 180, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_11', x: 3530, y: 415, w: 220, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_12', x: 3840, y: 330, w: 240, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_13', x: 4170, y: 435, w: 200, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_14', x: 4460, y: 520, w: 140, h: 80, kind: 'ice', grabbable: true },

      // Zona 4: Acantilados del Canal Beagle y muelle de fuga
      { id: 'p3_15', x: 4920, y: 495, w: 190, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_16', x: 5200, y: 405, w: 220, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_17', x: 5510, y: 495, w: 190, h: 24, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_18', x: 5800, y: 520, w: 150, h: 80, kind: 'ice', grabbable: true },
      { id: 'p3_18b', x: 6025, y: 535, w: 68, h: 22, kind: 'ice', grabbable: true, oneWay: true },
      { id: 'p3_19', x: 6160, y: 575, w: 560, h: 35, kind: 'dock', grabbable: true },
    ],
    shadows: [
      { id: 'sh3_1', x: 240, y: 495, w: 100, h: 105, label: 'Taller' },
      { id: 'sh3_2', x: 1570, y: 495, w: 100, h: 105, label: 'Contrafuerte' },
      { id: 'sh3_3', x: 3120, y: 495, w: 100, h: 105, label: 'Muro norte' },
      { id: 'sh3_4', x: 4770, y: 495, w: 110, h: 105, label: 'Roca costera' },
    ],
    guards: [
      { id: 'w3_1', x: 640, y: 600, minX: 400, maxX: 980, speed: 86, visionRange: 205, dir: 1, kind: 'warden', hp: 2, keyGateId: 'gate_workshop' },
      // Guardia reforzada del Patio de Piedra (Zona 2)
      { id: 'w3_2a', x: 1940, y: 600, minX: 1865, maxX: 2220, speed: 92, visionRange: 210, dir: -1, kind: 'warden', hp: 3 },
      { id: 'w3_2', x: 2240, y: 600, minX: 1940, maxX: 2560, speed: 92, visionRange: 215, dir: -1, kind: 'warden', hp: 3, hasShield: true },
      { id: 'w3_2b', x: 2640, y: 600, minX: 2360, maxX: 2815, speed: 98, visionRange: 215, dir: 1, kind: 'warden', hp: 3, keyGateId: 'gate_yard' },
      { id: 'w3_3', x: 2340, y: 345, minX: 2240, maxX: 2440, speed: 78, visionRange: 170, dir: 1, kind: 'warden', hp: 2 },
      // Celadores de la Muralla Exterior (Zona 3)
      { id: 'w3_4a', x: 3480, y: 600, minX: 3300, maxX: 3820, speed: 94, visionRange: 215, dir: -1, kind: 'warden', hp: 3, hasShield: true },
      { id: 'w3_4', x: 3860, y: 600, minX: 3560, maxX: 4160, speed: 98, visionRange: 235, dir: -1, kind: 'warden', hp: 3, isShooter: true },
      { id: 'w3_4b', x: 4240, y: 600, minX: 3960, maxX: 4435, speed: 102, visionRange: 220, dir: 1, kind: 'warden', hp: 3, keyGateId: 'gate_outer' },
      { id: 'w3_5', x: 3960, y: 330, minX: 3860, maxX: 4060, speed: 82, visionRange: 175, dir: -1, kind: 'warden', hp: 2 },
      { id: 'w3_6', x: 5340, y: 600, minX: 4950, maxX: 5760, speed: 105, visionRange: 245, dir: -1, kind: 'warden', hp: 3, isShooter: true },
    ],
    hazards: [
      { id: 'haz3_1', x: 2070, y: 582, w: 68, h: 18, kind: 'barbed_wire', label: 'Alambre de púas' },
      { id: 'haz3_2', x: 3670, y: 582, w: 72, h: 18, kind: 'barbed_wire', label: 'Alambre de púas' },
      { id: 'haz3_3', x: 5975, y: 580, w: 165, h: 20, kind: 'cliff_gap', label: 'Escollo helado del Beagle' },
    ],
    allies: [
      // Reclusos solidarios en los talleres, patio central y muralla exterior
      { id: 'w3_ally1', x: 180, y: 600, minX: 120, maxX: 260, kind: 'prisoner', rallied: true },
      { id: 'w3_ally2', x: 1510, y: 600, minX: 1490, maxX: 2950, kind: 'prisoner', rallied: false },
      { id: 'w3_ally2b', x: 1545, y: 600, minX: 1500, maxX: 2950, kind: 'prisoner', rallied: false },
      { id: 'w3_ally3', x: 3145, y: 600, minX: 3120, maxX: 4590, kind: 'prisoner', rallied: false },
      { id: 'w3_ally3b', x: 3178, y: 600, minX: 3130, maxX: 4590, kind: 'prisoner', rallied: false },
    ],
    cavalry: [],
    searchlights: [
      {
        id: 'sl1',
        originX: 2180,
        originY: 130,
        groundY: 600,
        minAngle: -0.62,
        maxAngle: 0.58,
        sweepSpeed: 0.92,
        beamWidth: 120,
        phase: 0,
      },
      {
        id: 'sl2',
        originX: 3780,
        originY: 130,
        groundY: 600,
        minAngle: -0.64,
        maxAngle: 0.56,
        sweepSpeed: 1.05,
        beamWidth: 125,
        phase: 1.6,
      },
      {
        id: 'sl3',
        originX: 5380,
        originY: 135,
        groundY: 600,
        minAngle: -0.66,
        maxAngle: 0.54,
        sweepSpeed: 1.12,
        beamWidth: 125,
        phase: 2.9,
      },
    ],
    interactables: [
      { id: 'sp3_1', x: 295, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'hist3_map', x: 700, y: 370, w: 40, h: 50, kind: 'historic_object', label: 'Examinar mapa clandestino de la fuga' },
      { id: 'lev3_1', x: 1005, y: 285, w: 42, h: 50, kind: 'lever', label: 'Abrir reja de los talleres', targetGateId: 'gate_workshop' },
      { id: 'braz3_1', x: 1120, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Calentarse en el brasero' },
      { id: 'hist3_coat', x: 1265, y: 410, w: 38, h: 50, kind: 'historic_object', label: 'Vestir chaquetón de celador oculto' },
      { id: 'sp3_2', x: 1620, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'fuse3_1', x: 2010, y: 380, w: 34, h: 50, kind: 'fusebox', label: 'Sabotear tablero del reflector sur', targetSearchlightId: 'sl1' },
      { id: 'lev3_2', x: 2320, y: 295, w: 42, h: 50, kind: 'lever', label: 'Abrir portón del patio', targetGateId: 'gate_yard' },
      { id: 'braz3_2', x: 2740, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Calentarse en el brasero' },
      { id: 'med3_1', x: 2880, y: 490, w: 34, h: 30, kind: 'medkit', label: 'Botiquín de enfermería (+2 Vitalidad)' },
      { id: 'sp3_3', x: 3190, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'fuse3_2', x: 3615, y: 365, w: 34, h: 50, kind: 'fusebox', label: 'Sabotear tablero del reflector oeste', targetSearchlightId: 'sl2' },
      { id: 'lev3_3', x: 3940, y: 280, w: 42, h: 50, kind: 'lever', label: 'Abrir muralla exterior', targetGateId: 'gate_outer' },
      { id: 'braz3_3', x: 4380, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Calentarse en el brasero' },
      { id: 'sp3_4', x: 4840, y: 565, w: 36, h: 35, kind: 'stone_pile', label: 'Recoger piedras (+3)' },
      { id: 'fuse3_3', x: 5000, y: 445, w: 34, h: 50, kind: 'fusebox', label: 'Sabotear tablero del reflector del Beagle', targetSearchlightId: 'sl3' },
      { id: 'med3_2', x: 5260, y: 375, w: 34, h: 30, kind: 'medkit', label: 'Botiquín de enfermería (+2 Vitalidad)' },
      { id: 'braz3_4', x: 5690, y: 550, w: 44, h: 50, kind: 'brazier', label: 'Calentarse en el brasero' },
      { id: 'boat_exit', x: 6460, y: 505, w: 110, h: 75, kind: 'escape_boat', label: 'Abordar el bote de Apolinario' },
    ],
    gates: [
      { id: 'gate_workshop', x: 1450, y: 140, w: 28, h: 460, open: false },
      { id: 'gate_yard', x: 3030, y: 140, w: 28, h: 460, open: false },
      { id: 'gate_outer', x: 4660, y: 140, w: 28, h: 460, open: false },
    ],
    checkpoints: [
      { id: 'cp3_1', x: 100, y: 600, sceneName: 'Talleres del Presidio' },
      { id: 'cp3_2', x: 1530, y: 600, sceneName: 'Patio de Piedra' },
      { id: 'cp3_3', x: 3100, y: 600, sceneName: 'Muralla y Ventisca' },
      { id: 'cp3_4', x: 4740, y: 600, sceneName: 'Acantilados del Beagle' },
    ],
    dialogueTriggers: [
      {
        id: 'dt3_1',
        x: 4745,
        lines: [
          {
            speaker: 'apolinario',
            name: 'Apolinario Barrera',
            role: 'Costa del Canal Beagle',
            text: '¡Ya casi salimos, Simón! El último reflector barre la escollera y los celadores patrullan la nieve. Calienta las manos en el brasero y corre al muelle.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil3_presos',
        triggerX: 3090,
        actLabel: 'Acto III · Noviembre de 1918 · Pabellón Exterior',
        title: 'Las celdas del pabellón',
        context:
          'Al cruzar el portón hacia la muralla exterior, escuchas golpes apagados tras los cerrojos del anexo. Otros presos aguardan una señal para sumarse a la evasión bajo la ventisca.',
        choices: [
          {
            id: 'liberar_presos',
            label: 'Abrir las celdas y liberar a los presos',
            summary:
              'Descorres los pasadores del pabellón anexo para que más reclusos solidarios cubran el avance entre la muralla y los acantilados.',
            consequenceHint:
              '+3 presos aliados · +1 Vitalidad · Alerta y barrido de reflectores más intensos',
          },
          {
            id: 'sigilo_apolinario',
            label: 'Mantener el plan silencioso con Apolinario',
            summary:
              'Evitas el ruido de las rejas para no despertar a las torres de guardia y reservas munición para el cruce del Beagle.',
            consequenceHint:
              '+3 piedras y estamina plena · Disipa alertas y mantiene el ritmo normal de reflectores',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(3),
  },

  4: {
    id: 4,
    roman: 'Acto extra',
    title: 'Campaña por la liberación',
    subtitle: 'Frente solidario por el indulto (1920–1930)',
    dateLabel: '1920 – 1930',
    locationLabel: 'Boedo · Av. de Mayo · Plaza de Mayo',
    backdropUrl: '/src/assets/images/title_buenos_aires_1909_1795110416428.jpg',
    playerVariant: 'militante',
    ammoVariant: 'flyer',
    isExtraAct: true,
    historicalBrief:
      'Recapturado Simón Radowitzky en 1918, una militante obrera recorre los barrios y locales políticos para articular una campaña amplia por su libertad entre anarquistas, socialistas y comunistas frente al acoso de la Liga Patriótica.',
    objectiveSummary:
      'Distrae patrullas con volantes (Q), esquiva (C) o empuja (F), reúne las 3 adhesiones (FORA, Casa del Pueblo y Partido Comunista) y súmalas al mitin en Plaza de Mayo.',
    palette: {
      skyTop: '#151218',
      skyBottom: '#2d201c',
      ground: '#1a1514',
      platform: '#322723',
      platformTrim: '#8a6246',
      accent: '#c82828',
      lampGlow: '#e8a848',
    },
    worldWidth: 5140,
    spawn: { x: 100, y: 540 },
    openingDialogue: [
      {
        speaker: 'salvadora',
        name: 'Salvadora Medina Onrubia',
        role: 'Comité Pro-Presos Sociales · Imprenta de Boedo',
        text: 'Compañera, la fuga del Beagle cayó en Chile y volvieron a sepultar a Simón en Ushuaia. Las brigadas de la Liga Patriótica vigilan la salida con la policía.',
      },
      {
        speaker: 'militante',
        name: 'Militante obrera',
        role: 'Volanteo y agitación · Buenos Aires, década de 1920',
        text: 'Llevo fajos de volantes para desviar a las patrullas sin caer en choques frontales (Q / clic para arrojar volantes, C para esquive ágil, F para empujar de cerca).',
      },
      {
        speaker: 'salvadora',
        name: 'Salvadora Medina Onrubia',
        role: 'Comité Pro-Presos Sociales',
        text: 'Para arrancar el indulto no alcanzamos solos los anarquistas: junta el pliego de la FORA, pasa por la Casa del Pueblo socialista y suma al joven Partido Comunista antes de llevar las adhesiones al mitin en Plaza de Mayo.',
      },
    ],
    closingDialogue: [
      {
        speaker: 'militante',
        name: 'Militante obrera',
        role: 'Mitin en Plaza de Mayo',
        text: '¡Aquí están las adhesiones de talleres, estudiantes, anarquistas, socialistas y comunistas! Ni la Liga Patriótica ni los garrotes pudieron impedir el acto en Plaza de Mayo.',
      },
      {
        speaker: 'salvadora',
        name: 'Salvadora Medina Onrubia',
        role: '14 de abril de 1930',
        text: 'La movilización en la calle y la campaña pública vencieron veinte años de encierro austral: hoy se arrancó el indulto. Cuando el pueblo rompe el cerco en unidad solidaria, hasta los muros de Ushuaia ceden.',
      },
    ],
    platforms: [
      { id: 'g4', x: 0, y: 600, w: 5140, h: 140, kind: 'ground' },

      // Escena 1: Imprenta Clandestina · Boedo
      { id: 'b4_1', x: 280, y: 525, w: 120, h: 75, kind: 'barricade', propStyle: 'kiosk', grabbable: true, oneWay: true },
      { id: 'r4_1', x: 470, y: 445, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_2', x: 770, y: 375, w: 240, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'b4_2', x: 1105, y: 505, w: 125, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_3', x: 1235, y: 410, w: 185, h: 22, kind: 'roof', grabbable: true, oneWay: true },

      // Escena 2: Av. de Mayo y Locales Obreros
      { id: 'b4_3', x: 1760, y: 520, w: 130, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_4', x: 1940, y: 435, w: 240, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_5', x: 2250, y: 365, w: 220, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'b4_4', x: 2630, y: 510, w: 140, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_6', x: 2820, y: 425, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_7', x: 3115, y: 345, w: 180, h: 22, kind: 'roof', grabbable: true, oneWay: true },

      // Escena 3: Recovas hacia Plaza de Mayo
      { id: 'b4_5', x: 3480, y: 515, w: 120, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_8', x: 3590, y: 430, w: 190, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_9', x: 3625, y: 345, w: 210, h: 22, kind: 'roof', grabbable: true, oneWay: true },
      { id: 'r4_10', x: 4060, y: 515, w: 140, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_11', x: 4250, y: 435, w: 230, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
      { id: 'r4_12', x: 4530, y: 515, w: 140, h: 22, kind: 'balcony', grabbable: true, oneWay: true },
    ],
    shadows: [
      { id: 'sh4_1', x: 200, y: 495, w: 90, h: 105, label: 'Zaguán', coverKind: 'shadow' },
      { id: 'sh4_2', x: 675, y: 495, w: 95, h: 105, label: 'Kiosco', coverKind: 'kiosk' },
      { id: 'sh4_3', x: 1650, y: 495, w: 95, h: 105, label: 'Portón', coverKind: 'shadow' },
      { id: 'sh4_4', x: 2495, y: 495, w: 95, h: 105, label: 'Recova', coverKind: 'column' },
      { id: 'sh4_5', x: 3500, y: 495, w: 95, h: 105, label: 'Recova', coverKind: 'column' },
      { id: 'sh4_6', x: 4185, y: 495, w: 95, h: 105, label: 'Kiosco', coverKind: 'kiosk' },
    ],
    guards: [
      // Escena 1: Liga Patriótica y policía frente a la imprenta de Boedo
      { id: 'l4_1', x: 560, y: 600, minX: 400, maxX: 730, speed: 92, visionRange: 190, dir: -1, kind: 'liga', hp: 2 },
      { id: 'p4_1', x: 890, y: 600, minX: 750, maxX: 1010, speed: 84, visionRange: 185, dir: -1, kind: 'police', hp: 2 },
      { id: 'l4_2', x: 1290, y: 600, minX: 1120, maxX: 1450, speed: 96, visionRange: 200, dir: -1, kind: 'liga', hp: 2 },

      // Escena 2: Brigadas de la Liga rondando los locales socialista y comunista
      { id: 'l4_3', x: 1860, y: 600, minX: 1710, maxX: 2010, speed: 94, visionRange: 195, dir: 1, kind: 'liga', hp: 2 },
      { id: 'p4_2', x: 2320, y: 600, minX: 2140, maxX: 2540, speed: 90, visionRange: 205, dir: -1, kind: 'police', hp: 3 },
      { id: 'l4_4', x: 2820, y: 600, minX: 2630, maxX: 3000, speed: 98, visionRange: 205, dir: -1, kind: 'liga', hp: 2 },
      { id: 'p4_3', x: 2940, y: 425, minX: 2840, maxX: 3030, speed: 78, visionRange: 170, dir: -1, kind: 'police', hp: 2 },

      // Escena 3: Cerco combinado antes de Plaza de Mayo
      { id: 'l4_5', x: 3780, y: 600, minX: 3580, maxX: 4040, speed: 100, visionRange: 210, dir: -1, kind: 'liga', hp: 3, isShooter: true },
      { id: 'p4_4', x: 4240, y: 600, minX: 4030, maxX: 4480, speed: 94, visionRange: 215, dir: -1, kind: 'police', hp: 3, hasShield: true },
      { id: 'l4_6', x: 4600, y: 600, minX: 4400, maxX: 4700, speed: 102, visionRange: 215, dir: -1, kind: 'liga', hp: 2 },
    ],
    allies: [],
    cavalry: [],
    searchlights: [],
    interactables: [
      { id: 'sp4_1', x: 320, y: 490, w: 34, h: 35, kind: 'stone_pile', label: 'Recoger fajos de volantes (+4)' },
      {
        id: 'coal4_fora',
        x: 985,
        y: 510,
        w: 80,
        h: 90,
        kind: 'coalition_stop',
        label: 'Reunir pliegos de la FORA con Salvadora',
      },
      { id: 'lev4_1', x: 1315, y: 360, w: 42, h: 50, kind: 'lever', label: 'Abrir paso hacia Av. de Mayo', targetGateId: 'gate4_1' },

      { id: 'sp4_2', x: 1805, y: 485, w: 34, h: 35, kind: 'stone_pile', label: 'Recoger fajos de volantes (+4)' },
      {
        id: 'coal4_ps',
        x: 2015,
        y: 510,
        w: 88,
        h: 90,
        kind: 'coalition_stop',
        label: 'Entrar a la Casa del Pueblo (Partido Socialista)',
      },
      { id: 'med4_1', x: 2350, y: 335, w: 34, h: 30, kind: 'medkit', label: 'Botiquín solidario (+2 Vitalidad)' },
      {
        id: 'coal4_pc',
        x: 3045,
        y: 510,
        w: 88,
        h: 90,
        kind: 'coalition_stop',
        label: 'Sumar adhesión en el local del Partido Comunista (1918)',
      },
      { id: 'lev4_2', x: 3195, y: 295, w: 42, h: 50, kind: 'lever', label: 'Abrir recovas hacia Plaza de Mayo', targetGateId: 'gate4_2' },

      { id: 'sp4_3', x: 3670, y: 395, w: 34, h: 35, kind: 'stone_pile', label: 'Recoger fajos de volantes (+4)' },
      { id: 'med4_2', x: 4360, y: 405, w: 34, h: 30, kind: 'medkit', label: 'Botiquín solidario (+2 Vitalidad)' },
      { id: 'sp4_4', x: 4580, y: 480, w: 34, h: 35, kind: 'stone_pile', label: 'Recoger fajos de volantes (+4)' },
      {
        id: 'exit4_plaza',
        x: 4845,
        y: 495,
        w: 90,
        h: 105,
        kind: 'exit_door',
        label: 'Sumar pliegos al mitin en Plaza de Mayo',
      },
    ],
    gates: [
      { id: 'gate4_1', x: 1490, y: 140, w: 28, h: 460, open: false },
      { id: 'gate4_2', x: 3350, y: 140, w: 28, h: 460, open: false },
    ],
    checkpoints: [
      { id: 'cp4_1', x: 100, y: 600, sceneName: 'Imprenta Clandestina · Boedo' },
      { id: 'cp4_2', x: 1580, y: 600, sceneName: 'Av. de Mayo y Locales Obreros' },
      { id: 'cp4_3', x: 3440, y: 600, sceneName: 'Recovas hacia Plaza de Mayo' },
    ],
    dialogueTriggers: [
      {
        id: 'dt4_liga',
        x: 430,
        lines: [
          {
            speaker: 'narrator',
            name: 'Boedo · Años 1920',
            role: 'Patrullas de la Liga Patriótica',
            text: 'Hombres de bombín y brazalete celeste y blanco rondan la imprenta. Arroja volantes con Q sobre el empedrado para desviar su atención sin delatar tu paso.',
          },
        ],
      },
    ],
    dilemmas: [
      {
        id: 'dil4_imprenta',
        triggerX: 2560,
        actLabel: 'Acto Extra · Década de 1920 · Av. de Mayo',
        title: 'Asalto de la Liga a la imprenta',
        context:
          'Llega un enlace avisando que una brigada patronal intenta destrozar la imprenta de Boedo mientras otro piquete patrulla los alrededores del local comunista.',
        choices: [
          {
            id: 'resguardar_listas',
            label: 'Resguardar las listas de firmas hacia el centro',
            summary:
              'Aseguras los pliegos con miles de firmas y repartes nuevos fajos de volantes para burlar el cerco policial rumbo al mitin en Plaza de Mayo.',
            consequenceHint: '+4 volantes · Estamina plena · Brigadas en alerta',
          },
          {
            id: 'frenar_brigada',
            label: 'Organizar piquetes para demorar a la Liga Patriótica',
            summary:
              'Desvías el hostigamiento en la calle principal y logras aturdir a las patrullas cercanas al local obrero.',
            consequenceHint: 'Brigadas cercanas aturdidas · Paso ágil · +15% alerta',
          },
        ],
      },
    ],
    pamphlets: getPamphletsForAct(4),
  },
};
