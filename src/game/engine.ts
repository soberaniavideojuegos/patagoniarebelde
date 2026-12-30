import { chiptune, SfxType } from '../audio/chiptuneEngine';
import {
  ActCompletionStats,
  ActDefinition,
  DialogueLine,
  DIFFICULTY_CONFIGS,
  DifficultyConfig,
  DifficultyId,
  DilemmaDef,
  GateObstacle,
  HudSnapshot,
  Interactable,
  PamphletDef,
  Platform,
} from './types';

interface RuntimeGuard {
  id: string;
  x: number;
  y: number;
  minX: number;
  maxX: number;
  speed: number;
  visionRange: number;
  dir: 1 | -1;
  kind: 'police' | 'warden' | 'liga' | 'soldier';
  hp: number;
  maxHp: number;
  hasShield: boolean;
  isShooter: boolean;
  isMgGunner: boolean;
  isEscort: boolean;
  keyGateId?: string;
  keyStolen: boolean;
  alerted: boolean;
  chasing: boolean;
  stunTimer: number;
  hurtFlash: number;
  attackWindup: number;
  attackCooldown: number;
  aimTimer: number;
  aimTargetX: number;
  aimTargetY: number;
  shootCooldown: number;
  pauseTimer: number;
  glancedBack: boolean;
  investigateX: number | null;
  investigateTimer: number;
  whistleCooldown: number;
  defeated: boolean;
  walkPhase: number;
  moving: boolean;
  moveSpeed: number;
  offDuty: boolean;
  fleeing: boolean;
  fledOffscreen: boolean;
}

interface RuntimeBullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  active: boolean;
  highShot?: boolean;
  dodgedByCrouch?: boolean;
  fromPlayer?: boolean;
  fromTrain?: boolean;
}

interface RuntimeMountedPatrol {
  id: string;
  triggerX: number;
  endX: number;
  coatStyle: 'dark' | 'tordillo';
  state: 'idle' | 'chasing' | 'retreating' | 'cleared';
  x: number;
  y: number;
  vx: number;
  dir: 1 | -1;
  animPhase: number;
  idlePhase: number;
  tailPhase: number;
  pitch: number;
  hoofStep: number;
  jumpOffsetY: number;
  jumpVy: number;
  jumpedObstacles: Record<string, number>;
  shotCooldown: number;
  aimTimer: number;
  aimTotal: number;
  shotFlashTimer: number;
  hiddenBreakTimer: number;
}

interface KeyDropPickup {
  id: string;
  gateId: string;
  x: number;
  y: number;
  collected: boolean;
  bobOffset: number;
}

interface RuntimeAlly {
  id: string;
  x: number;
  y: number;
  minX: number;
  maxX: number;
  kind: 'fighter' | 'banner' | 'lookout' | 'prisoner';
  rallied: boolean;
  hasFlag: boolean;
  dir: 1 | -1;
  throwCooldown: number;
  throwAnim: number;
  walkPhase: number;
  ducking: boolean;
  moving: boolean;
  moveSpeed: number;
  meleeAnim: number;
  meleeCooldown: number;
  overwhelmedTimer: number;
  dispersing?: boolean;
  displayName?: string;
}

interface RuntimeCivilian {
  x: number;
  y: number;
  minX: number;
  maxX: number;
  speed: number;
  dir: 1 | -1;
  kind: 'gentleman' | 'lady' | 'newsboy' | 'coachman';
  walkPhase: number;
  pauseTimer: number;
  moving: boolean;
  moveSpeed: number;
  crouching: boolean;
  safeX: number;
}

interface RuntimeCavalry {
  id: string;
  x: number;
  laneY: number;
  triggerX: number;
  startX: number;
  endX: number;
  dir: 1 | -1;
  speed: number;
  cooldown: number;
  state: 'idle' | 'telegraph' | 'charge' | 'cooldown';
  timer: number;
  staggerTimer: number;
  gallopPhase: number;
}

interface RuntimeCarriage {
  x: number;
  y: number;
  startX: number;
  endX: number;
  dir: 1 | -1;
  speed: number;
  hit: boolean;
  smokeTimer: number;
}

interface RuntimeBomb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  active: boolean;
}

interface RuntimeStone {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  fromAlly: boolean;
  active: boolean;
}

interface LooseStonePickup {
  id: string;
  x: number;
  y: number;
  amount: number;
  collected: boolean;
  bobOffset: number;
}

interface FloatingCallout {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
  kind?: 'circle' | 'spark' | 'chip';
  drag?: number;
  bounce?: boolean;
  glowColor?: string;
}

interface WeatherParticle {
  kind: 'leaf' | 'ember_dust' | 'wind_streak' | 'snow' | 'mist' | 'dust_mote' | 'frost_dust';
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  size: number;
  length: number;
  alpha: number;
  phase: number;
}

interface SkeletalPose {
  hipDrop: number;
  torsoLean: number;
  frontHip: number;
  frontKnee: number;
  backHip: number;
  backKnee: number;
  frontShoulder: number;
  frontElbow: number;
  backShoulder: number;
  backElbow: number;
  headTilt: number;
}

export interface EngineCallbacks {
  initialCollectedPamphlets?: string[];
  onCollectPamphlet?: (pamphlet: PamphletDef) => void;
  onHudUpdate: (hud: HudSnapshot) => void;
  onTriggerDialogue: (lines: DialogueLine[]) => void;
  onTriggerDilemma?: (dilemma: DilemmaDef) => void;
  onActComplete: (stats: ActCompletionStats) => void;
  onGameOver: () => void;
}

export interface ShowcaseSceneOptions {
  px: number;
  py?: number;
  camX?: number;
  facing?: 1 | -1;
  crouching?: boolean;
  moveState?: 'idle' | 'walk' | 'run' | 'jump' | 'crouch';
  paceMode?: 'walk' | 'run';
  throwPose?: boolean;
  hasBomb?: boolean;
  searchlightTime?: number;
  carriageX?: number;
  carriageDir?: 1 | -1;
  rallyNearbyAllies?: boolean;
  warmth?: number;
  mounted?: boolean;
}

const LOGICAL_HEIGHT = 720;
const GRAVITY = 1480;
const WALK_SPEED = 132;
const RUN_SPEED = 252;
const CROUCH_SPEED = 118;
const JUMP_VELOCITY = -605;
const PLAYER_W = 24;
const STAND_H = 62;
const CROUCH_H = 36;

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private act: ActDefinition;
  private difficulty: DifficultyConfig;
  private callbacks: EngineCallbacks;

  private rafId: number | null = null;
  private lastTimestamp = 0;
  private paused = false;
  private ended = false;

  private backdropImg: HTMLImageElement | null = null;
  private backdropLoaded = false;

  // Input state
  private held = { left: false, right: false, down: false, up: false, crouchAlt: false };
  private jumpBuffer = 0;
  private interactBuffer = 0;
  private throwBuffer = 0;
  private meleeBuffer = 0;
  private pointerAim: { active: boolean; worldX: number; worldY: number } = {
    active: false,
    worldX: 0,
    worldY: 0,
  };

  // Player state
  private px = 100;
  private py = 538;
  private vx = 0;
  private vy = 0;
  private facing: 1 | -1 = 1;
  private grounded = false;
  private crouching = false;
  private paceMode: 'walk' | 'run' = 'walk';
  private coyoteTimer = 0;
  private moveState: 'idle' | 'walk' | 'run' | 'jump' | 'fall' | 'hang' | 'climb' | 'crouch' | 'hurt' = 'idle';
  private hangTarget: { x: number; y: number; side: 'left' | 'right'; plat: Platform } | null = null;
  private climbTimer = 0;
  private animTime = 0;
  private squashX = 1;
  private squashY = 1;
  private hurtFlash = 0;
  private invulnTimer = 0;
  private dropThroughTimer = 0;
  private throwAnimTimer = 0;
  private meleeAnimTimer = 0;
  private meleeHitIssued = false;
  private meleeCooldown = 0;
  private throwCooldown = 0;
  private currentSurface: Platform['kind'] = 'ground';
  private lastFootstepStep = 0;
  private alertSfxCooldown = 0;
  private detectedSfxCooldown = 0;
  private hideSfxCooldown = 0;
  private obstacleBumpCooldown = 0;
  private dodgeBuffer = 0;
  private dodgeTimer = 0;
  private dodgeCooldown = 0;
  private dodgeDir: 1 | -1 = 1;
  private dodgeOverrideDir: 1 | -1 | 0 = 0;
  private staminaWarnCooldown = 0;
  private shiftHeld = false;
  private shiftHoldTime = 0;
  private mountedCombatWarnCooldown = 0;
  private horseCrouching = false;
  private horseDuckTimer = 0;
  private horseDuckHoldTime = 0;
  private patrolFirstAimHintShown = false;
  private horse: {
    x: number;
    y: number;
    vx: number;
    dir: 1 | -1;
    mounted: boolean;
    calling: boolean;
    animPhase: number;
    idlePhase: number;
    hoofStep: number;
    trampleCooldown: number;
    troughCooldowns: Record<string, number>;
    stumbledBarricadeCooldowns: Record<string, number>;
    stumbleTimer: number;
    crouchBlend: number;
    tailPhase: number;
    pitch: number;
  } | null = null;

  // Stats & progression
  private health = 5;
  private maxHealth = 5;
  private stones = 4;
  private maxStones = 10;
  private bulletsLeft = 0;
  private maxBullets = 0;
  private playerShotAnimTimer = 0;
  private defeatedGuards = 0;
  private warmth = 100;
  private freezeDamageTimer = 0;
  private stamina = 100;
  private maxStamina = 100;
  private staminaExhausted = false;
  private horseStamina = 100;
  private horseMaxStamina = 100;
  private horseExhausted = false;
  private alertLevel = 0;
  private stealthState: 'visible' | 'hidden' | 'alert' | 'detected' = 'visible';
  private hasBomb = false;
  private carriageHit = false;
  private manhuntActive = false;
  private prisonAlertActive = false;
  private rescuedIds = new Set<string>();
  private activatedIds = new Set<string>();
  private usedStonePiles = new Set<string>();
  private collectedPamphlets = new Set<string>();
  private collectedKeys = new Set<string>();
  private activeMedkitIds = new Set<string>();
  private activeTroughIds = new Set<string>();
  private triggeredDialogueIds = new Set<string>();
  private triggeredDilemmaIds = new Set<string>();
  private chosenDilemmaOutcome: string | undefined;
  private allyFireRateScale = 1;
  private speedBoostScale = 1;
  private hasEscapeMap = false;
  private hasWardenCoat = false;
  private disabledSearchlightIds = new Set<string>();
  private searchlightAlertMult = 1;
  private activeCheckpointIdx = 0;
  private checkpointsUsed = 0;
  private wasDetected = false;
  private damageTaken = 0;
  private elapsedSeconds = 0;
  private hudEmitTimer = 0;

  // Viento patagónico (Acto I): calma -> aviso 1.5s -> ráfaga ~5–6s
  private windPhase: 'calm' | 'warning' | 'gust' = 'calm';
  private windTimer = 9.5;
  private windDir: 1 | -1 = -1;
  private windStrength = 0;
  private windGustCount = 0;

  // Amenaza móvil Zona 4 (Acto I): automóvil Ford T 1920 de la Liga Patriótica
  private ligaCar: {
    state: 'cooldown' | 'telegraph' | 'drive';
    x: number;
    timer: number;
    wheelAngle: number;
    hitPlayerThisPass: boolean;
  } = {
    state: 'cooldown',
    x: 6045,
    timer: 2.8,
    wheelAngle: 0,
    hitPlayerThisPass: false,
  };

  // Combate de Estación Tehuelches (Acto III Zona 2): revólver contado, ametralladora Maxim/Vickers del 10° y señal de repliegue
  private act3RevolverPickedUp = false;
  private pendingAct3RevolverGrant = false;
  private act3MgCleared = false;
  private act3RetreatSignaled = false;
  private act3RetreatRunners: Array<{
    x: number;
    y: number;
    coverX: number;
    dir: 1 | -1;
    phase: number;
    coat: string;
    crouchedInCover?: boolean;
  }> = [];
  private trainBurst: {
    state: 'cooldown' | 'telegraph' | 'firing';
    timer: number;
    dir: 1 | -1;
    gunX: number;
    gunY: number;
    shotsRemaining: number;
    shotTick: number;
  } = {
    state: 'cooldown',
    timer: 2.6,
    dir: -1,
    gunX: 4470,
    gunY: 552,
    shotsRemaining: 0,
    shotTick: 0,
  };

  // Camera & FX
  private camX = 0;
  private camY = 0;
  private camLookAhead = 0;
  private isPhoneMode = false;
  private hitstopTimer = 0;
  private shakeTimer = 0;
  private shakePower = 0;
  private worldTime = 0;
  private searchlightTime = 0;
  private coverCompromisedTimer = 0;
  private coverSpotCalloutCooldown = 0;
  private daylightSuspicionCalloutCooldown = 0;
  private hazardCooldown = 0;
  private carriageWindowState: 'passing' | 'waiting' = 'passing';
  private carriageWaitTimer = 0;

  // Entities
  private guards: RuntimeGuard[] = [];
  private allies: RuntimeAlly[] = [];
  private civilians: RuntimeCivilian[] = [];
  private cavalry: RuntimeCavalry[] = [];
  private mountedPatrols: RuntimeMountedPatrol[] = [];
  private gates: GateObstacle[] = [];
  private interactables: Interactable[] = [];
  private looseStones: LooseStonePickup[] = [];
  private keyDrops: KeyDropPickup[] = [];
  private bullets: RuntimeBullet[] = [];
  private callouts: FloatingCallout[] = [];
  private carriage: RuntimeCarriage | null = null;
  private bombProjectile: RuntimeBomb | null = null;
  private thrownStones: RuntimeStone[] = [];
  private particles: Particle[] = [];
  private weatherParticles: WeatherParticle[] = [];
  private lastWeatherCamX = 0;
  private act4EscortOrderTriggered = false;
  private act4EscortOrderTimer = 0;
  private act4FordWarningShown = false;
  private act4FordStumbleCooldown = 0;
  private act4RetenHintShown = false;
  private act5PatioWarnCooldown = 0;
  private act5BriefingDone = false;
  private act5PendingRallies = false;
  private act5PendingDilemma = false;
  private act5Wave = 0;
  private act5WaveDelayTimer = 0;
  private act5Breaches = 0;
  private act5CommissionProgress = 0;
  private act5CommissionHoldTimer = 0;
  private act5DefenseMode: 'barricade' | 'frontline' = 'barricade';
  private act5BarricadeHp = 0;
  private act5BarricadeFlash = 0;
  private act6Phase: 'approach' | 'after_blast' | 'arrest' = 'approach';
  private act6VarelaX = 2705;
  private act6VarelaWalking = false;
  private act6TreeTargetX = 2775;
  private act6VarelaStaggerStartX = 2705;
  private act6VarelaStaggerTimer = 0;
  private act6BlastSmokeTimer = 0;
  private act6BlastCenterX = 2705;
  private act6GirlX = 2620;
  private act6GirlDir: 1 | -1 = 1;
  private act6GirlPauseTimer = 1.1;
  private act6VarelaHp = 3;
  private act6VarelaHurtFlash = 0;
  private act6SprintTimer = 0;
  private act6SprintMax = 6.2;
  private act6ArrestTimer = 0;
  private act6ExtraTime = 0;
  private act6GirlWarnCooldown = 0;

  constructor(
    canvas: HTMLCanvasElement,
    act: ActDefinition,
    difficultyId: DifficultyId,
    callbacks: EngineCallbacks
  ) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('No se pudo inicializar el contexto 2D');
    }
    this.ctx = context;
    this.act = act;
    this.difficulty = DIFFICULTY_CONFIGS[difficultyId];
    this.maxHealth = this.difficulty.maxHealth;
    this.health = this.maxHealth;
    this.maxStones = this.difficulty.maxStones;
    this.stones = this.difficulty.startStones;
    this.maxBullets = 0;
    this.bulletsLeft = 0;
    this.callbacks = callbacks;
    if (callbacks.initialCollectedPamphlets) {
      for (const id of callbacks.initialCollectedPamphlets) {
        this.collectedPamphlets.add(id);
      }
    }

    this.isPhoneMode =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(pointer: coarse)')?.matches || 'ontouchstart' in window) &&
      Math.min(window.innerWidth || 1280, window.innerHeight || 720) < 600;
    this.loadBackdrop(act.backdropUrl);
    this.resetActState(true);
    this.initAmbientParticles();
    this.bindEvents();
  }

  public setPhoneMode(isPhone: boolean): void {
    this.isPhoneMode = isPhone;
  }

  private get isFaconGrande(): boolean {
    return this.act.playerVariant === 'facon_grande';
  }

  private get isMaudFoster(): boolean {
    return this.act.playerVariant === 'maud_foster';
  }

  private get isKurtWilckens(): boolean {
    return this.act.playerVariant === 'kurt_wilckens';
  }

  private getAct5RalliedCount(): number {
    return this.allies.filter((a) => a.rallied).length;
  }

  private getAct5WaveRemaining(): number {
    return this.guards.filter((g) => !g.defeated && g.offDuty).length;
  }

  private getAct5BarricadeMaxHp(): number {
    if (this.difficulty.id === 'easy') return 12;
    if (this.difficulty.id === 'moderate') return 9;
    return 7;
  }

  private getAct5Part2Remaining(): number {
    if (!this.act5BriefingDone) return 1;
    if (this.act5Wave < 4) {
      return Math.max(1, this.getAct5WaveRemaining());
    }
    return 0;
  }

  private loadBackdrop(url: string): void {
    const img = new Image();
    this.backdropImg = img;
    this.backdropLoaded = false;
    img.onload = () => {
      this.backdropLoaded = true;
    };
    img.onerror = () => {
      this.backdropLoaded = false;
    };
    img.src = url;
  }

  private initAmbientParticles(): void {
    this.weatherParticles = [];
    this.lastWeatherCamX = this.camX;

    if (
      this.act.id === 1 ||
      this.act.id === 2 ||
      this.act.id === 3 ||
      this.act.id === 4 ||
      this.act.id === 5
    ) {
      // Actos I–IV (Santa Cruz y Cordillera, 1920–1921): polvo seco patagónico y briznas finas de coirón volando en horizontal
      for (let i = 0; i < 34; i++) {
        const depth = 0.45 + Math.random() * 0.7;
        this.weatherParticles.push({
          kind: 'leaf',
          x: Math.random() * 1900,
          y: Math.random() * LOGICAL_HEIGHT,
          vx: -115 - depth * 95 - Math.random() * 45,
          vy: -4 + Math.random() * 14,
          depth,
          size: 1.0 + depth * 0.8,
          length: 7 + depth * 10,
          alpha: 0.24 + depth * 0.26,
          phase: Math.random() * Math.PI * 2,
        });
      }
      for (let i = 0; i < 62; i++) {
        const depth = 0.4 + Math.random() * 0.75;
        this.weatherParticles.push({
          kind: 'ember_dust',
          x: Math.random() * 1900,
          y: Math.random() * LOGICAL_HEIGHT,
          vx: -78 - depth * 72 - Math.random() * 30,
          vy: -3 + Math.random() * 10,
          depth,
          size: 1.0 + Math.random() * 1.5,
          length: 0,
          alpha: 0.16 + Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2,
        });
      }
    } else {
      for (let i = 0; i < 36; i++) {
        const depth = 0.4 + Math.random() * 0.7;
        this.weatherParticles.push({
          kind: 'mist',
          x: Math.random() * 1900,
          y: Math.random() * LOGICAL_HEIGHT,
          vx: -14 + Math.random() * 28,
          vy: -6 + Math.random() * 16,
          depth,
          size: 1.3 + Math.random() * 1.9,
          length: 0,
          alpha: 0.16 + Math.random() * 0.2,
          phase: Math.random() * Math.PI * 2,
        });
      }
      for (let i = 0; i < 62; i++) {
        const depth = 0.45 + Math.random() * 0.8;
        const streetLevel = i < 26;
        this.weatherParticles.push({
          kind: 'dust_mote',
          x: Math.random() * 1900,
          y: streetLevel ? 485 + Math.random() * 165 : Math.random() * LOGICAL_HEIGHT,
          vx: (streetLevel ? -24 : -10) + (Math.random() - 0.5) * 26,
          vy: -8 + Math.random() * 18,
          depth,
          size: 0.85 + Math.random() * 1.3,
          length: 0,
          alpha: 0.22 + Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  private seedLooseGroundStones(): void {
    this.looseStones = [];
    // Scarce tactical stones
    const spots = [520, 1980, 3920, 5240];
    for (const x of spots) {
      if (x >= this.act.worldWidth - 320) continue;
      this.looseStones.push({
        id: `ls_${x}`,
        x,
        y: 600,
        amount: 2,
        collected: false,
        bobOffset: Math.random() * Math.PI * 2,
      });
    }
  }

  public resetActState(fullReset: boolean): void {
    if (fullReset) {
      this.activeCheckpointIdx = 0;
      this.checkpointsUsed = 0;
      this.wasDetected = false;
      this.damageTaken = 0;
      this.elapsedSeconds = 0;
      this.defeatedGuards = 0;
      this.maxHealth = this.difficulty.maxHealth;
      this.maxStones = this.difficulty.maxStones;
      this.stones = this.difficulty.startStones;
      this.maxBullets = 0;
      this.bulletsLeft = 0;
      this.rescuedIds.clear();
      this.act3RevolverPickedUp = false;
      this.pendingAct3RevolverGrant = false;
      this.act3MgCleared = false;
      this.act3RetreatSignaled = false;
      this.act3RetreatRunners = [];
      this.act4EscortOrderTriggered = false;
      this.act4EscortOrderTimer = 0;
      this.act4FordWarningShown = false;
      this.act4FordStumbleCooldown = 0;
      this.act4RetenHintShown = false;
      this.act5PatioWarnCooldown = 0;
      this.act5BriefingDone = false;
      this.act5PendingRallies = false;
      this.act5PendingDilemma = false;
      this.act5Wave = 0;
      this.act5WaveDelayTimer = 0;
      this.act5Breaches = 0;
      this.act5CommissionProgress = 0;
      this.act5CommissionHoldTimer = 0;
      this.act5DefenseMode = 'barricade';
      this.act5BarricadeHp = 0;
      this.act5BarricadeFlash = 0;
      this.act6Phase = 'approach';
      this.act6VarelaX = 2705;
      this.act6VarelaWalking = false;
      this.act6TreeTargetX = 2775;
      this.act6VarelaStaggerStartX = 2705;
      this.act6VarelaStaggerTimer = 0;
      this.act6BlastSmokeTimer = 0;
      this.act6BlastCenterX = 2705;
      this.act6GirlX = 2620;
      this.act6GirlDir = 1;
      this.act6GirlPauseTimer = 1.1;
      this.act6VarelaHp = this.difficulty.id === 'easy' ? 2 : 3;
      this.act6VarelaHurtFlash = 0;
      this.act6SprintTimer = 0;
      this.act6SprintMax =
        this.difficulty.id === 'easy' ? 7.5 : this.difficulty.id === 'moderate' ? 6.2 : 5.2;
      this.act6ArrestTimer = 0;
      this.act6ExtraTime = 0;
      this.act6GirlWarnCooldown = 0;
      this.activatedIds.clear();
      this.usedStonePiles.clear();
      this.collectedKeys.clear();
      this.activeMedkitIds.clear();
      this.activeTroughIds.clear();
      this.triggeredDialogueIds.clear();
      this.triggeredDilemmaIds.clear();
      this.chosenDilemmaOutcome = undefined;
      this.allyFireRateScale = 1;
      this.speedBoostScale = 1;
      this.hasEscapeMap = false;
      this.hasWardenCoat = false;
      this.disabledSearchlightIds.clear();
      this.searchlightAlertMult = 1;
      this.paceMode = 'walk';
      this.hasBomb = false;
      this.carriageHit = false;
      this.manhuntActive = false;
      this.prisonAlertActive = false;
      this.searchlightTime = 0;
      this.coverCompromisedTimer = 0;
      this.coverSpotCalloutCooldown = 0;
      this.daylightSuspicionCalloutCooldown = 0;
      this.hazardCooldown = 0;
      this.carriageWindowState = 'passing';
      this.carriageWaitTimer = 0;
      this.keyDrops = [];
      this.bullets = [];
      this.gates = this.act.gates.map((g) => ({ ...g }));
      this.interactables = this.act.interactables.map((i) => ({ ...i }));
      const medkits = this.interactables
        .filter((i) => i.kind === 'medkit')
        .slice(0, this.difficulty.medkitsPerAct);
      for (const mk of medkits) {
        this.activeMedkitIds.add(mk.id);
      }
      const troughs = this.interactables.filter((i) => i.kind === 'horse_trough');
      if (this.difficulty.id === 'easy') {
        for (const tr of troughs) this.activeTroughIds.add(tr.id);
      } else if (this.difficulty.id === 'moderate') {
        // 2 aguadas activas: una por cada tramo largo principal entre estancias
        const selected = troughs.length >= 3 ? [troughs[1], troughs[2]] : troughs.slice(0, 2);
        for (const tr of selected) this.activeTroughIds.add(tr.id);
      } else {
        // Difícil: 1 sola aguada activa en el centro del recorrido
        if (troughs.length > 0) {
          this.activeTroughIds.add(troughs[Math.floor(troughs.length / 2)].id);
        }
      }
      this.seedLooseGroundStones();
      this.carriage = this.act.carriage
        ? {
            x: this.act.carriage.startX,
            y: this.act.carriage.y,
            startX: this.act.carriage.startX,
            endX: this.act.carriage.endX,
            dir: 1,
            speed: this.act.carriage.speed,
            hit: false,
            smokeTimer: 0,
          }
        : null;
      this.allies = this.act.allies.map((a) => ({
        id: a.id,
        x: a.x,
        y: a.y,
        minX: a.minX,
        maxX: a.maxX,
        kind: a.kind,
        rallied: Boolean(a.rallied),
        hasFlag: Boolean(a.hasFlag),
        dir: 1,
        throwCooldown: 1.4 + Math.random() * 1.1,
        throwAnim: 0,
        walkPhase: Math.random() * Math.PI * 2,
        ducking: false,
        moving: false,
        moveSpeed: 0,
        meleeAnim: 0,
        meleeCooldown: 0.4 + Math.random() * 0.4,
        overwhelmedTimer: 0,
        dispersing: false,
        displayName: a.displayName,
      }));
      this.guards = this.act.guards.map((g) => {
        const baseHp = g.hp ?? 2;
        const hp = baseHp + (baseHp >= 3 ? this.difficulty.guardExtraHp : 0);
        return {
          ...g,
          speed: g.speed * this.difficulty.guardSpeedScale,
          visionRange: Math.round(g.visionRange * this.difficulty.guardVisionScale),
          hp,
          maxHp: hp,
          hasShield: Boolean(g.hasShield),
          isShooter: Boolean(g.isShooter),
          isMgGunner: Boolean(g.isMgGunner),
          isEscort: Boolean(g.isEscort),
          keyGateId: g.keyGateId,
          keyStolen: false,
          alerted: false,
          chasing: false,
          stunTimer: 0,
          hurtFlash: 0,
          attackWindup: 0,
          attackCooldown: 0,
          aimTimer: 0,
          aimTargetX: g.x + g.dir * 180,
          aimTargetY: g.y - 46,
          shootCooldown: 0.9,
          pauseTimer: 0,
          glancedBack: false,
          investigateX: null,
          investigateTimer: 0,
          whistleCooldown: 0,
          defeated: false,
          walkPhase: Math.random() * Math.PI * 2,
          moving: false,
          moveSpeed: 0,
          offDuty: Boolean(g.offDuty),
          fleeing: false,
          fledOffscreen: false,
        };
      });
      this.civilians = [];
    } else {
      this.manhuntActive = false;
      this.prisonAlertActive = false;
      this.coverCompromisedTimer = 0;
      this.daylightSuspicionCalloutCooldown = 0;
      this.hazardCooldown = 0;
      this.bullets = [];
      for (const c of this.civilians) {
        c.crouching = this.manhuntActive;
        c.moving = false;
        c.moveSpeed = 0;
        if (this.manhuntActive) {
          c.x = c.safeX;
        }
      }
      for (const a of this.allies) {
        a.moving = false;
        a.moveSpeed = 0;
        a.ducking = false;
        a.throwAnim = 0;
        if (!a.rallied && !a.dispersing) {
          const origAlly = this.act.allies.find((oa) => oa.id === a.id);
          if (origAlly) {
            a.x = origAlly.x;
            a.y = origAlly.y;
            a.dir = 1;
          }
        }
      }
      for (const g of this.guards) {
        if (!g.defeated) {
          if (!this.manhuntActive) {
            const origGuard = this.act.guards.find((og) => og.id === g.id);
            if (origGuard) {
              g.x = origGuard.x;
              g.y = origGuard.y;
              g.dir = origGuard.dir;
            }
          }
          g.moving = false;
          g.moveSpeed = 0;
          g.alerted = this.manhuntActive;
          g.chasing = this.manhuntActive;
          g.stunTimer = 0;
          g.attackWindup = 0;
          g.aimTimer = 0;
          g.shootCooldown = 0.9;
          g.investigateX = null;
          g.investigateTimer = 0;
          g.pauseTimer = 0;
          g.glancedBack = false;
        } else if (g.fleeing) {
          g.fledOffscreen = true;
        }
      }
      if (this.act.id === 5 && this.act5BriefingDone) {
        this.guards = this.guards.filter((g) => !g.offDuty);
        this.act5Breaches = 0;
        this.act5CommissionProgress = 0;
        this.act5CommissionHoldTimer = 0;
        this.act5BarricadeHp =
          this.act5DefenseMode === 'barricade' ? this.getAct5BarricadeMaxHp() : 0;
        this.act5BarricadeFlash = 0;
        this.act5Wave = 1;
        this.act5WaveDelayTimer = 0.7;
        const patioSlots =
          this.act5DefenseMode === 'frontline'
            ? [1845, 1925, 2005, 2085]
            : [1730, 1825, 1920, 2015];
        this.allies.forEach((a, idx) => {
          a.rallied = true;
          a.x = patioSlots[idx] ?? 1860;
          a.y = 600;
          a.dir = 1;
          a.moving = false;
          a.meleeAnim = 0;
          a.meleeCooldown = 0.6 + idx * 0.2;
          a.throwCooldown = 1.0 + idx * 0.25;
          a.overwhelmedTimer = 0;
        });
        this.usedStonePiles.delete('sp5_2');
        this.usedStonePiles.delete('sp5_3');
        this.stones = Math.max(this.stones, Math.min(this.maxStones, 4));
      } else if (this.act.id === 6 && this.activeCheckpointIdx >= 1) {
        this.act6Phase = 'approach';
        this.act6VarelaX = 2705;
        this.act6VarelaWalking = true;
        this.act6TreeTargetX = 2775;
        this.act6VarelaStaggerStartX = 2705;
        this.act6VarelaStaggerTimer = 0;
        this.act6BlastSmokeTimer = 0;
        this.act6BlastCenterX = 2705;
        this.act6GirlX = 2620;
        this.act6GirlDir = 1;
        this.act6GirlPauseTimer = 1.1;
        this.act6VarelaHp = this.difficulty.id === 'easy' ? 2 : 3;
        this.act6VarelaHurtFlash = 0;
        this.act6SprintTimer = 0;
        this.act6ArrestTimer = 0;
        this.act6GirlWarnCooldown = 0;
        this.maxBullets = 0;
        this.bulletsLeft = 0;
        this.bombProjectile = null;
        this.stones = Math.max(this.stones, Math.min(this.difficulty.startStones, 3));
      } else {
        this.stones = Math.max(this.stones, Math.min(this.difficulty.startStones, 3));
      }
    }

    const cp = this.act.checkpoints[this.activeCheckpointIdx] || {
      x: this.act.spawn.x,
      y: 600,
      sceneName: this.act.title,
    };

    this.px = cp.x;
    this.py = cp.y - STAND_H;
    if (!fullReset && this.manhuntActive) {
      this.surgePursuersBehindPlayer();
    }
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.grounded = false;
    this.crouching = false;
    this.moveState = 'idle';
    this.hangTarget = null;
    this.climbTimer = 0;
    this.shiftHeld = false;
    this.shiftHoldTime = 0;
    this.mountedCombatWarnCooldown = 0;
    this.act5PatioWarnCooldown = 0;
    this.horseCrouching = false;
    this.horseDuckTimer = 0;
    this.horseDuckHoldTime = 0;
    if (fullReset) {
      this.patrolFirstAimHintShown = false;
    }

    if (this.act.id === 2 || this.act.id === 4) {
      const convenio = this.act.interactables.find((i) => i.id === 'hist2_convenio');
      const horseSpawnX =
        this.act.id === 4
          ? cp.x >= 4350
            ? Math.min(this.act.worldWidth - 90, cp.x + 86)
            : 4360
          : this.activeCheckpointIdx === 0 && convenio
            ? Math.min(this.act.worldWidth - 90, Math.round(convenio.x + convenio.w / 2 + 220))
            : Math.min(this.act.worldWidth - 90, cp.x + 86);
      this.horse = {
        x: horseSpawnX,
        y: cp.y,
        vx: 0,
        dir: 1,
        mounted: false,
        calling: false,
        animPhase: 0,
        idlePhase: 0.4,
        hoofStep: 0,
        trampleCooldown: 0,
        troughCooldowns: {},
        stumbledBarricadeCooldowns: {},
        stumbleTimer: 0,
        crouchBlend: 0,
        tailPhase: 0.2,
        pitch: 0,
      };
    } else {
      this.horse = null;
    }
    this.health = this.maxHealth;
    this.warmth = 100;
    this.freezeDamageTimer = 0;
    this.maxStamina = 100;
    this.stamina = 100;
    this.staminaExhausted = false;
    this.horseMaxStamina = 100;
    this.horseStamina = 100;
    this.horseExhausted = false;
    this.alertLevel = 0;
    this.stealthState = 'visible';
    this.invulnTimer = 0.85;
    this.hurtFlash = 0;
    this.throwAnimTimer = 0;
    this.meleeAnimTimer = 0;
    this.meleeHitIssued = false;
    this.dodgeBuffer = 0;
    this.dodgeTimer = 0;
    this.dodgeCooldown = 0;
    this.dodgeOverrideDir = 0;
    this.staminaWarnCooldown = 0;
    this.currentSurface = 'ground';
    this.lastFootstepStep = 0;
    this.alertSfxCooldown = 0;
    this.detectedSfxCooldown = 0;
    this.hideSfxCooldown = 0;
    this.obstacleBumpCooldown = 0;
    this.shakeTimer = 0;
    this.shakePower = 0;
    this.hitstopTimer = 0;
    this.ended = false;
    this.bombProjectile = null;
    this.thrownStones = [];
    this.particles = [];
    this.callouts = [];
    this.windPhase = 'calm';
    this.windTimer = 8.5 + Math.random() * 2.5;
    this.windDir = -1;
    this.windStrength = 0;
    if (fullReset) {
      this.windGustCount = 0;
    }
    chiptune.stopWindGust();
    this.ligaCar = {
      state: 'cooldown',
      x: 6045,
      timer: this.isAct1TelegraphCut() ? 4.4 : 2.8,
      wheelAngle: 0,
      hitPlayerThisPass: false,
    };
    this.playerShotAnimTimer = 0;
    this.act3RetreatRunners = [];
    this.trainBurst = {
      state: 'cooldown',
      timer: this.difficulty.id === 'easy' ? 3.2 : this.difficulty.id === 'moderate' ? 2.5 : 2.0,
      dir: -1,
      gunX: 4470,
      gunY: 552,
      shotsRemaining: 0,
      shotTick: 0,
    };
    if (!fullReset && this.act.id === 3) {
      if (cp.x >= 5560) {
        this.act3RevolverPickedUp = true;
        this.pendingAct3RevolverGrant = false;
        this.act3MgCleared = true;
        this.act3RetreatSignaled = true;
        for (const g of this.guards) {
          if (g.isMgGunner) g.defeated = true;
        }
      } else if (
        cp.x >= 2500 &&
        !this.act3MgCleared &&
        (this.act3RevolverPickedUp || this.triggeredDialogueIds.has('dt3_tehuelches'))
      ) {
        this.act3RevolverPickedUp = true;
        this.pendingAct3RevolverGrant = false;
        this.maxBullets = this.difficulty.id === 'easy' ? 4 : 3;
        this.bulletsLeft = this.maxBullets;
      }
    }
    if (!fullReset && this.act.id === 4) {
      if (cp.x >= 4400) {
        this.act4EscortOrderTriggered = true;
        this.act4EscortOrderTimer = 0;
      } else {
        this.act4EscortOrderTriggered = false;
        this.act4EscortOrderTimer = 0;
      }
    }

    this.cavalry = this.act.cavalry.map((c) => ({
      ...c,
      speed: c.speed * this.difficulty.cavalrySpeedScale,
      x: c.startX,
      state: 'idle',
      timer: 0,
      staggerTimer: 0,
      gallopPhase: 0,
    }));

    this.mountedPatrols =
      (this.act.id === 2 || this.act.id === 4) && this.act.mountedPatrolZones
        ? this.act.mountedPatrolZones.map((z) => ({
            id: z.id,
            triggerX: z.triggerX,
            endX: z.endX,
            coatStyle: z.coatStyle ?? 'dark',
            state: z.endX <= cp.x + 80 ? 'cleared' : 'idle',
            x: z.triggerX - 240,
            y: 600,
            vx: 0,
            dir: 1,
            animPhase: 0,
            idlePhase: 0.3,
            tailPhase: 0.5,
            pitch: 0,
            hoofStep: 0,
            jumpOffsetY: 0,
            jumpVy: 0,
            jumpedObstacles: {},
            shotCooldown: 2.2,
            aimTimer: 0,
            aimTotal: 1.35,
            shotFlashTimer: 0,
            hiddenBreakTimer: 0,
          }))
        : [];

    this.snapCamera();
    this.emitHud();
  }

  public respawnAtCheckpoint(): void {
    this.checkpointsUsed += 1;
    this.resetActState(false);
    this.paused = false;
  }

  public onDialogueClosed(): void {
    if (this.pendingAct3RevolverGrant) {
      this.pendingAct3RevolverGrant = false;
      if (!this.act3RevolverPickedUp) {
        this.act3RevolverPickedUp = true;
        this.maxBullets = this.difficulty.id === 'easy' ? 4 : 3;
        this.bulletsLeft = this.maxBullets;
        chiptune.playSfx('empty_click', 0.95);
        this.spawnSparkles(this.px + PLAYER_W / 2, this.py + 18, '#f2ca68');
        this.addCallout(
          this.px + PLAYER_W / 2,
          this.py - 24,
          'Revólver cargado · Q / Clic: Disparar',
          '#f2ca68',
          2.8
        );
        this.emitHud();
      }
    }
    if (this.act.id === 5 && this.act5PendingRallies) {
      this.act5PendingRallies = false;
      this.activeCheckpointIdx = Math.max(this.activeCheckpointIdx, 1);
      for (const a of this.allies) {
        if (!a.rallied) {
          a.rallied = true;
          a.dir = 1;
          this.spawnSparkles(a.x, a.y - 45, '#c82828');
        }
      }
      chiptune.playSfx('rally');
      this.addCallout(1790, 520, '¡Las 5 de La Catalana cierran filas!', '#e09f3e', 2.2);
      this.emitHud();
    }
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
    if (paused) {
      this.clearHeldInputs();
      chiptune.stopWindGust();
    } else if (this.pendingAct3RevolverGrant || this.act5PendingRallies) {
      this.onDialogueClosed();
    }
  }

  public start(): void {
    if (this.rafId !== null) return;
    this.lastTimestamp = performance.now();
    const loop = (now: number) => {
      const rawDt = (now - this.lastTimestamp) / 1000;
      this.lastTimestamp = now;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);

      this.resizeCanvasIfNeeded();
      if (!this.paused && !this.ended) {
        this.update(dt);
      }
      this.render();

      this.rafId = window.requestAnimationFrame(loop);
    };
    this.rafId = window.requestAnimationFrame(loop);
  }

  public destroy(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    chiptune.stopWindGust();
    this.unbindEvents();
  }

  private resizeCanvasIfNeeded(): void {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(parent.clientWidth));
    const h = Math.max(240, Math.floor(parent.clientHeight));
    if (this.canvas.width !== Math.floor(w * dpr) || this.canvas.height !== Math.floor(h * dpr)) {
      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
    }
  }

  private clearHeldInputs(): void {
    this.held.left = false;
    this.held.right = false;
    this.held.down = false;
    this.held.up = false;
    this.held.crouchAlt = false;
  }

  private handleKeyDown = (e: KeyboardEvent) => {
    if (this.paused || this.ended) return;
    const code = e.code;

    if (code === 'ArrowLeft' || code === 'KeyA') {
      this.held.left = true;
    } else if (code === 'ArrowRight' || code === 'KeyD') {
      this.held.right = true;
    } else if (code === 'ArrowDown' || code === 'KeyS') {
      if (this.horse?.mounted && !e.repeat) {
        this.horseDuckTimer = 0.78;
        this.horseDuckHoldTime = 0;
      }
      this.held.down = true;
    } else if (code === 'ArrowUp' || code === 'KeyW') {
      if (!this.held.up) {
        this.jumpBuffer = 0.14;
      }
      this.held.up = true;
    } else if (code === 'Space') {
      e.preventDefault();
      this.jumpBuffer = 0.14;
    } else if (code === 'KeyE') {
      this.interactBuffer = 0.15;
    } else if (code === 'KeyQ' || code === 'KeyX') {
      this.throwBuffer = 0.14;
    } else if (code === 'KeyF') {
      this.meleeBuffer = 0.14;
    } else if (code === 'KeyH' && !e.repeat) {
      this.whistleHorse();
    } else if ((code === 'ShiftLeft' || code === 'ShiftRight') && !e.repeat) {
      this.shiftHeld = true;
      this.shiftHoldTime = 0;
      this.togglePaceMode();
    } else if (code === 'KeyC' || code === 'ControlLeft') {
      if (this.horse?.mounted) {
        if (!e.repeat) {
          this.horseDuckTimer = 0.78;
          this.horseDuckHoldTime = 0;
        }
        this.held.crouchAlt = true;
      } else {
        this.dodgeBuffer = 0.14;
      }
    }
  };

  private handleKeyUp = (e: KeyboardEvent) => {
    const code = e.code;
    if (code === 'ArrowLeft' || code === 'KeyA') this.held.left = false;
    else if (code === 'ArrowRight' || code === 'KeyD') this.held.right = false;
    else if (code === 'ArrowDown' || code === 'KeyS') {
      this.held.down = false;
      if (this.horse?.mounted && !this.held.crouchAlt && this.horseDuckHoldTime > 0.24) {
        this.horseDuckTimer = 0;
      }
    } else if (code === 'KeyC' || code === 'ControlLeft') {
      this.held.crouchAlt = false;
      if (this.horse?.mounted && !this.held.down && this.horseDuckHoldTime > 0.24) {
        this.horseDuckTimer = 0;
      }
    } else if (code === 'ArrowUp' || code === 'KeyW') this.held.up = false;
    else if (code === 'ShiftLeft' || code === 'ShiftRight') {
      // Si mantuvo Shift apretado montado (>0.45s), al soltar vuelve suavemente a trote
      if (this.horse?.mounted && this.shiftHoldTime > 0.45 && this.paceMode === 'run') {
        this.paceMode = 'walk';
        this.emitHud();
      }
      this.shiftHeld = false;
      this.shiftHoldTime = 0;
    }
  };

  private clientToWorld(clientX: number, clientY: number): { x: number; y: number } {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return { x: this.px, y: this.py };
    const { scale, offsetY } = this.getRenderTransform();
    const dpr = this.canvas.width / rect.width;
    return {
      x: ((clientX - rect.left) * dpr) / scale + this.camX,
      y: ((clientY - rect.top) * dpr) / scale - offsetY,
    };
  }

  private handlePointerMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const world = this.clientToWorld(e.clientX, e.clientY);
    this.pointerAim = { active: true, worldX: world.x, worldY: world.y };
  };

  private handlePointerLeave = () => {
    this.pointerAim.active = false;
  };

  private handlePointerDown = (e: PointerEvent) => {
    if (this.paused || this.ended) return;
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const world = this.clientToWorld(e.clientX, e.clientY);
    this.launchPlayerStone(world.x, world.y);
  };

  private handleBlur = () => {
    this.clearHeldInputs();
  };

  public triggerVirtualJump(): void {
    if (!this.paused && !this.ended) this.jumpBuffer = this.isPhoneMode ? 0.18 : 0.14;
  }
  public triggerVirtualInteract(): void {
    if (!this.paused && !this.ended) this.interactBuffer = 0.15;
  }
  public triggerVirtualThrow(): void {
    if (!this.paused && !this.ended) this.throwBuffer = 0.14;
  }
  public triggerSmartAttack(): 'melee' | 'throw' {
    if (this.paused || this.ended) return 'throw';
    const cx = this.px + PLAYER_W / 2;
    const cy = this.py + this.currentHeight() / 2;
    const nearGuard = this.guards.some(
      (g) => !g.defeated && Math.abs(g.x - cx) < 90 && Math.abs(g.y - 30 - cy) < 62
    );
    if (nearGuard) {
      this.triggerVirtualMelee();
      return 'melee';
    }
    this.triggerVirtualThrow();
    return 'throw';
  }
  public triggerVirtualMelee(): void {
    if (this.paused || this.ended) return;
    const cx = this.px + PLAYER_W / 2;
    const cy = this.py + this.currentHeight() / 2;
    const maxReach = 74;
    const hasFrontGuard = this.guards.some(
      (g) => !g.defeated && (g.x - cx) * this.facing > -12 && Math.abs(g.x - cx) < maxReach && Math.abs(g.y - 30 - cy) < 56
    );
    if (!hasFrontGuard) {
      let closest: RuntimeGuard | null = null;
      let bestDist = 92;
      for (const g of this.guards) {
        if (g.defeated) continue;
        const dx = Math.abs(g.x - cx);
        if (dx < bestDist && Math.abs(g.y - 30 - cy) < 62) {
          bestDist = dx;
          closest = g;
        }
      }
      if (closest) {
        this.facing = closest.x >= cx ? 1 : -1;
      }
    }
    this.meleeBuffer = 0.14;
  }
  public triggerVirtualDodge(dir?: 1 | -1): void {
    if (!this.paused && !this.ended) {
      this.dodgeOverrideDir = dir ?? 0;
      this.dodgeBuffer = 0.14;
    }
  }
  public tryDropThroughPlatform(): boolean {
    if (this.paused || this.ended || !this.grounded) return false;
    const standingOneWay = this.findSupportingOneWay();
    if (!standingOneWay) return false;
    this.dropThroughTimer = 0.22;
    this.grounded = false;
    this.crouching = false;
    this.py += 6;
    return true;
  }
  public handleGestureTap(
    clientX: number,
    clientY: number,
    allowGuardSnap: boolean,
    allowSceneThrow: boolean
  ): 'throw' | 'jump' {
    if (this.paused || this.ended) return 'jump';
    const world = this.clientToWorld(clientX, clientY);
    const act6VarelaNowX = this.getAct6VarelaCurrentX();
    if ((this.stones > 0 || ((this.act.id === 3 || this.act.id === 6) && (this.bulletsLeft > 0 || (this.act.id === 6 && this.act6Phase === 'approach' && Math.abs(this.px + PLAYER_W / 2 - act6VarelaNowX) <= 275)))) && (allowGuardSnap || allowSceneThrow)) {
      if (this.act.id === 6 && this.act6Phase === 'after_blast' && this.bulletsLeft > 0) {
        if (Math.hypot(world.x - act6VarelaNowX, world.y - 570) < 120) {
          this.launchPlayerStone(act6VarelaNowX, 572);
        } else {
          this.launchPlayerStone(world.x, world.y);
        }
        return 'throw';
      }
      if (allowGuardSnap) {
        let nearestGuard: RuntimeGuard | null = null;
        let bestDist = 74;
        for (const g of this.guards) {
          if (g.defeated) continue;
          const d = Math.hypot(g.x - world.x, g.y - 32 - world.y);
          if (d < bestDist) {
            bestDist = d;
            nearestGuard = g;
          }
        }
        if (nearestGuard) {
          this.launchPlayerStone(nearestGuard.x, nearestGuard.y - 34);
          return 'throw';
        }
      }
      if (allowSceneThrow) {
        this.launchPlayerStone(world.x, world.y);
        return 'throw';
      }
    }
    this.triggerVirtualJump();
    return 'jump';
  }
  public setPaceMode(mode: 'walk' | 'run'): void {
    if (this.paused || this.ended || this.paceMode === mode) return;
    this.paceMode = mode;
    this.emitHud();
  }
  public togglePaceMode(): void {
    if (this.paused || this.ended) return;
    const mounted = Boolean(this.horse?.mounted);
    if (mounted && this.paceMode === 'walk' && this.horseExhausted) {
      if (this.staminaWarnCooldown <= 0) {
        this.staminaWarnCooldown = 1.1;
        this.addCallout(this.px + PLAYER_W / 2, this.py - 44, '¡Caballo agotado!', '#e09f3e');
      }
      return;
    }
    this.paceMode = this.paceMode === 'walk' ? 'run' : 'walk';
    this.addCallout(
      this.px + PLAYER_W / 2,
      this.py - (mounted ? 44 : 14),
      mounted
        ? this.paceMode === 'run'
          ? 'Ritmo: Galope tendido'
          : 'Ritmo: Trote'
        : this.paceMode === 'run'
          ? 'Modo: Correr'
          : 'Modo: Caminar',
      this.paceMode === 'run' ? '#e09f3e' : '#d4c8b6'
    );
    this.emitHud();
  }
  public whistleHorse(): void {
    if (this.paused || this.ended || (this.act.id !== 2 && this.act.id !== 4) || !this.horse) return;
    if (this.horse.mounted) return;
    const cx = this.px + PLAYER_W / 2;
    if (this.act.id === 4 && cx < 4250 && this.horse.x >= 4300) {
      this.addCallout(
        cx,
        this.py - 22,
        this.rescuedIds.has('hist4_sobreviviente')
          ? 'Los caballos aguardan tras el corral exterior'
          : 'Mantén el perfil bajo en este sector',
        '#d5c8b6'
      );
      return;
    }
    chiptune.playSfx('horse_whistle');
    if (Math.abs(cx - this.horse.x) <= 92) {
      this.addCallout(this.horse.x, this.horse.y - 78, 'El caballo ya está junto a ti', '#d5c8b6');
      return;
    }
    this.horse.calling = true;
    this.addCallout(cx, this.py - 22, '♪ ¡Silbido! Llamando al caballo', '#e09f3e');
    this.emitHud();
  }
  public setVirtualMove(dir: 'left' | 'right' | 'down', active: boolean): void {
    this.held[dir] = active;
  }

  private bindEvents(): void {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.handleBlur);
    this.canvas.addEventListener('pointerdown', this.handlePointerDown);
    this.canvas.addEventListener('pointermove', this.handlePointerMove);
    this.canvas.addEventListener('pointerleave', this.handlePointerLeave);
  }

  private unbindEvents(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('blur', this.handleBlur);
    this.canvas.removeEventListener('pointerdown', this.handlePointerDown);
    this.canvas.removeEventListener('pointermove', this.handlePointerMove);
    this.canvas.removeEventListener('pointerleave', this.handlePointerLeave);
  }

  private currentHeight(): number {
    return this.crouching ? CROUCH_H : STAND_H;
  }

  private addCallout(
    x: number,
    y: number,
    text: string,
    color: string,
    duration = 0.95
  ): void {
    this.callouts.push({
      x,
      y,
      vy: -38,
      text,
      color,
      life: duration,
      maxLife: duration,
    });
  }

  private update(dt: number): void {
    this.worldTime += dt;
    this.searchlightTime += dt * this.searchlightAlertMult;
    this.elapsedSeconds += dt;

    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= dt;
      this.updateCamera(dt);
      this.updateParticles(dt);
      this.updateCallouts(dt);
      return;
    }

    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.hurtFlash > 0) this.hurtFlash = Math.max(0, this.hurtFlash - dt * 4);
    if (this.jumpBuffer > 0) this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    if (this.interactBuffer > 0) this.interactBuffer = Math.max(0, this.interactBuffer - dt);
    if (this.throwBuffer > 0) this.throwBuffer = Math.max(0, this.throwBuffer - dt);
    if (this.meleeBuffer > 0) this.meleeBuffer = Math.max(0, this.meleeBuffer - dt);
    if (this.dodgeBuffer > 0) {
      this.dodgeBuffer = Math.max(0, this.dodgeBuffer - dt);
      if (this.dodgeBuffer <= 0) this.dodgeOverrideDir = 0;
    }
    if (this.dodgeTimer > 0) this.dodgeTimer = Math.max(0, this.dodgeTimer - dt);
    if (this.dodgeCooldown > 0) this.dodgeCooldown = Math.max(0, this.dodgeCooldown - dt);
    if (this.throwAnimTimer > 0) this.throwAnimTimer = Math.max(0, this.throwAnimTimer - dt);
    if (this.playerShotAnimTimer > 0) this.playerShotAnimTimer = Math.max(0, this.playerShotAnimTimer - dt);
    if (this.meleeAnimTimer > 0) this.meleeAnimTimer = Math.max(0, this.meleeAnimTimer - dt);
    if (this.meleeCooldown > 0) this.meleeCooldown = Math.max(0, this.meleeCooldown - dt);
    if (this.throwCooldown > 0) this.throwCooldown = Math.max(0, this.throwCooldown - dt);
    if (this.dropThroughTimer > 0) this.dropThroughTimer = Math.max(0, this.dropThroughTimer - dt);
    if (this.alertSfxCooldown > 0) this.alertSfxCooldown = Math.max(0, this.alertSfxCooldown - dt);
    if (this.detectedSfxCooldown > 0) this.detectedSfxCooldown = Math.max(0, this.detectedSfxCooldown - dt);
    if (this.hideSfxCooldown > 0) this.hideSfxCooldown = Math.max(0, this.hideSfxCooldown - dt);
    if (this.obstacleBumpCooldown > 0) this.obstacleBumpCooldown = Math.max(0, this.obstacleBumpCooldown - dt);
    if (this.staminaWarnCooldown > 0) this.staminaWarnCooldown = Math.max(0, this.staminaWarnCooldown - dt);
    if (this.coverCompromisedTimer > 0) this.coverCompromisedTimer = Math.max(0, this.coverCompromisedTimer - dt);
    if (this.coverSpotCalloutCooldown > 0)
      this.coverSpotCalloutCooldown = Math.max(0, this.coverSpotCalloutCooldown - dt);
    if (this.daylightSuspicionCalloutCooldown > 0)
      this.daylightSuspicionCalloutCooldown = Math.max(0, this.daylightSuspicionCalloutCooldown - dt);
    if (this.hazardCooldown > 0) this.hazardCooldown = Math.max(0, this.hazardCooldown - dt);
    if (this.act5PatioWarnCooldown > 0) {
      this.act5PatioWarnCooldown = Math.max(0, this.act5PatioWarnCooldown - dt);
    }
    if (this.act5BarricadeFlash > 0) {
      this.act5BarricadeFlash = Math.max(0, this.act5BarricadeFlash - dt * 4);
    }

    if (this.act6GirlWarnCooldown > 0) {
      this.act6GirlWarnCooldown = Math.max(0, this.act6GirlWarnCooldown - dt);
    }

    this.squashX += (1 - this.squashX) * Math.min(1, dt * 14);
    this.squashY += (1 - this.squashY) * Math.min(1, dt * 14);

    this.updatePatagoniaWind(dt);
    this.updatePlayer(dt);
    this.updateHorse(dt);
    this.updateCombatActions();
    this.updateStamina(dt);
    this.updateLooseStonePickups();
    this.updateKeyDropPickups();
    this.updatePamphlets();
    this.updateThrownStones(dt);
    this.updateBullets(dt);
    this.updateCivilians(dt);
    this.updateAllies(dt);
    this.updateGuards(dt);
    this.updateCavalry(dt);
    this.updateMountedPatrols(dt);
    this.updateLigaCar(dt);
    this.updateTrainBursts(dt);
    this.updateAct3RetreatRunners(dt);
    this.updateAct5Defense(dt);
    this.updateAct6Scene(dt);
    if (this.act.id === 4) {
      const pCenterX = this.px + PLAYER_W / 2;
      const ditchGuard = this.guards.find((g) => g.id === 's4_3');
      const guardCanSpeak = Boolean(ditchGuard && !ditchGuard.defeated && ditchGuard.stunTimer <= 0);
      if (
        !this.act4EscortOrderTriggered &&
        guardCanSpeak &&
        Math.abs(pCenterX - 3140) <= 300
      ) {
        this.act4EscortOrderTriggered = true;
        this.act4EscortOrderTimer = 4.6;
      }
      if (!guardCanSpeak && this.act4EscortOrderTimer > 0) {
        this.act4EscortOrderTimer = 0;
      }
      if (this.act4EscortOrderTimer > 0) {
        this.act4EscortOrderTimer = Math.max(0, this.act4EscortOrderTimer - dt);
      }
      if (this.act4FordStumbleCooldown > 0) {
        this.act4FordStumbleCooldown = Math.max(0, this.act4FordStumbleCooldown - dt);
      }
      if (!this.act4RetenHintShown && this.horse?.mounted && pCenterX >= 12720) {
        this.act4RetenHintShown = true;
        this.addCallout(
          pCenterX,
          this.py - 56,
          'Retén fronterizo · Desmontá [E] para cruzar a pie',
          '#e09f3e',
          3.2
        );
      }
    }
    this.updateCarriage(dt);
    this.updateBombProjectile(dt);
    this.updateSearchlightsAndStealth(dt);
    this.updateWarmth(dt);
    this.updateHazards();
    this.updateCheckpointsAndTriggers();
    this.updateInteractions();
    this.updateParticles(dt);
    this.updateCallouts(dt);
    this.updateCamera(dt);
    this.updateAmbient(dt);

    this.hudEmitTimer += dt;
    if (this.hudEmitTimer >= 0.08) {
      this.hudEmitTimer = 0;
      this.emitHud();
    }
  }

  private updatePlayer(dt: number): void {
    if (this.moveState === 'climb' && this.hangTarget) {
      this.climbTimer -= dt;
      const progress = 1 - Math.max(0, this.climbTimer) / 0.28;
      const targetX =
        this.hangTarget.side === 'left'
          ? this.hangTarget.plat.x + 8
          : this.hangTarget.plat.x + this.hangTarget.plat.w - PLAYER_W - 8;
      const targetY = this.hangTarget.plat.y - STAND_H;
      this.px += (targetX - this.px) * Math.min(1, dt * 13);
      this.py += (targetY - this.py) * Math.min(1, dt * 13);
      if (this.climbTimer <= 0 || progress >= 1) {
        this.px = targetX;
        this.py = targetY;
        this.vx = 0;
        this.vy = 0;
        this.grounded = true;
        this.hangTarget = null;
        this.moveState = 'idle';
        this.spawnDust(this.px + PLAYER_W / 2, this.py + STAND_H, 5);
      }
      return;
    }

    if (this.moveState === 'hang' && this.hangTarget) {
      this.vx = 0;
      this.vy = 0;
      const wantClimb =
        this.jumpBuffer > 0 ||
        this.held.up ||
        (this.hangTarget.side === 'left' && this.held.right) ||
        (this.hangTarget.side === 'right' && this.held.left);
      if (wantClimb) {
        this.jumpBuffer = 0;
        this.moveState = 'climb';
        this.climbTimer = 0.28;
        this.consumeStamina(6);
        chiptune.playSfx('ledge');
        return;
      }
      if (this.held.down) {
        this.hangTarget = null;
        this.moveState = 'fall';
        this.py += 8;
        return;
      }
      return;
    }

    const moveDir = (this.held.right ? 1 : 0) - (this.held.left ? 1 : 0);

    const isMounted = Boolean(this.horse?.mounted);
    if (this.shiftHeld) {
      this.shiftHoldTime += dt;
    }
    if (this.mountedCombatWarnCooldown > 0) {
      this.mountedCombatWarnCooldown = Math.max(0, this.mountedCombatWarnCooldown - dt);
    }

    // Trigger quick evasive dodge dash (C / Ctrl / Esquivar) — disabled while mounted
    const baseDodgeCost = 24;
    const baseDodgeDuration = 0.24;
    const baseDodgeCooldown = 0.54;
    const baseDodgeSpeed = 405;
    if (this.dodgeBuffer > 0 && isMounted) {
      this.dodgeBuffer = 0;
    }
    if (this.dodgeBuffer > 0 && !isMounted && this.dodgeCooldown <= 0 && this.dodgeTimer <= 0) {
      this.dodgeBuffer = 0;
      const dodgeCost = baseDodgeCost * this.difficulty.staminaDrainScale;
      if (this.staminaExhausted || this.stamina < Math.max(12, dodgeCost * 0.85)) {
        if (this.staminaWarnCooldown <= 0) {
          this.staminaWarnCooldown = 0.85;
          this.addCallout(this.px + PLAYER_W / 2, this.py - 12, 'Sin estamina', '#e09f3e');
        }
      } else {
        this.consumeStamina(baseDodgeCost);
        this.dodgeDir = (
          this.dodgeOverrideDir !== 0
            ? this.dodgeOverrideDir
            : moveDir !== 0
              ? moveDir
              : this.facing
        ) as 1 | -1;
        this.dodgeOverrideDir = 0;
        this.facing = this.dodgeDir;
        this.dodgeTimer = baseDodgeDuration;
        this.dodgeCooldown = baseDodgeCooldown;
        this.invulnTimer = Math.max(this.invulnTimer, baseDodgeDuration);
        this.vx = this.dodgeDir * baseDodgeSpeed;
        this.squashX = 1.18;
        this.squashY = 0.82;
        if (this.grounded && !this.crouching) {
          this.py += STAND_H - CROUCH_H;
          this.crouching = true;
        }
        this.spawnDust(this.px + PLAYER_W / 2, this.py + this.currentHeight(), 6);
        this.emitNoise(this.px + PLAYER_W / 2, this.py + this.currentHeight(), 140, false);
        chiptune.playSfx('ledge');
      }
    }

    // Agacharse sobre la montura (mantener o pulsar S / Flecha Abajo / C / Ctrl / botón móvil Agachar)
    if (isMounted) {
      const mountCrouchHeld = this.held.down || this.held.crouchAlt;
      if (mountCrouchHeld) {
        this.horseDuckHoldTime += dt;
      } else {
        this.horseDuckHoldTime = 0;
      }
      if (this.horseDuckTimer > 0) {
        this.horseDuckTimer = Math.max(0, this.horseDuckTimer - dt);
      }
      this.horseCrouching = mountCrouchHeld || this.horseDuckTimer > 0;
    } else {
      this.horseCrouching = false;
      this.horseDuckTimer = 0;
      this.horseDuckHoldTime = 0;
    }

    const wasCrouching = this.crouching;
    const wantsCrouch = !isMounted && (this.dodgeTimer > 0 || (this.grounded && this.held.down));
    if (wantsCrouch && !wasCrouching) {
      this.py += STAND_H - CROUCH_H;
      this.crouching = true;
    } else if (!wantsCrouch && wasCrouching) {
      this.py -= STAND_H - CROUCH_H;
      this.crouching = false;
    }

    if (this.grounded && this.held.down && this.jumpBuffer > 0) {
      const standingOneWay = this.findSupportingOneWay();
      if (standingOneWay) {
        this.jumpBuffer = 0;
        this.dropThroughTimer = 0.22;
        this.grounded = false;
        this.crouching = false;
        this.py += 6;
        return;
      }
    }

    if (this.dodgeTimer > 0) {
      const ratio = 0.65 + 0.35 * (this.dodgeTimer / baseDodgeDuration);
      this.vx = this.dodgeDir * baseDodgeSpeed * ratio;
      if (Math.random() < 0.45) {
        this.spawnDust(this.px + PLAYER_W / 2 - this.dodgeDir * 6, this.py + this.currentHeight(), 1);
      }
    } else {
      if (moveDir !== 0 && this.meleeAnimTimer <= 0) {
        this.facing = moveDir as 1 | -1;
      }
      const runCap = (this.staminaExhausted ? RUN_SPEED * 0.58 : RUN_SPEED) * this.speedBoostScale;
      const walkCap = WALK_SPEED * Math.min(1.06, this.speedBoostScale);
      const stumbling = Boolean(isMounted && this.horse && this.horse.stumbleTimer > 0);
      const wantGallop =
        isMounted && !stumbling && (this.paceMode === 'run' || this.shiftHeld) && !this.horseExhausted;
      const horseTrotSpeed = (this.horseExhausted ? 215 : 305) * Math.min(1.08, this.speedBoostScale);
      const horseGallopSpeed = 468 * Math.min(1.1, this.speedBoostScale);
      const mountedCap = stumbling ? 185 : wantGallop ? horseGallopSpeed : horseTrotSpeed;
      const maxSpeed = isMounted
        ? mountedCap
        : this.crouching
          ? CROUCH_SPEED
          : this.paceMode === 'walk'
            ? walkCap
            : runCap;
      // Viento patagónico (Actos I y II): solo altera la velocidad si el jugador se mueve activamente; quieto JAMÁS empuja ni desliza
      let windSpeedScale = 1;
      if ((this.act.id === 1 || this.act.id === 2) && this.windPhase === 'gust' && moveDir !== 0) {
        if (isMounted) {
          windSpeedScale = moveDir === this.windDir ? 1.12 : 0.94;
        } else {
          windSpeedScale = moveDir === this.windDir ? 1.2 : 0.76;
        }
      }
      const targetVx = moveDir * maxSpeed * windSpeedScale;
      // Polvo al frenar fuerte montado
      if (
        isMounted &&
        this.grounded &&
        Math.abs(this.vx) > 250 &&
        (moveDir === 0 || moveDir !== Math.sign(this.vx)) &&
        Math.random() < 0.45
      ) {
        this.spawnDust(this.px + PLAYER_W / 2 + Math.sign(this.vx) * 18, this.py + STAND_H, 1);
      }
      const accel = isMounted
        ? this.grounded
          ? moveDir === 0
            ? 8.5
            : wantGallop
              ? 7.8
              : 10.5
          : 5.5
        : this.grounded
          ? this.currentSurface === 'ice'
            ? 7.2
            : 18
          : 11;
      if (this.meleeAnimTimer <= 0.1) {
        this.vx += (targetVx - this.vx) * Math.min(1, dt * accel);
        if (Math.abs(this.vx) < 3 && moveDir === 0) this.vx = 0;
      }
    }

    if (this.grounded) {
      this.coyoteTimer = this.isPhoneMode ? 0.17 : 0.12;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    if (this.jumpBuffer > 0 && this.coyoteTimer > 0) {
      if (this.crouching) {
        this.py -= STAND_H - CROUCH_H;
        this.crouching = false;
      }
      this.dodgeTimer = 0;
      if (isMounted) {
        this.horseDuckTimer = 0;
        this.horseCrouching = false;
        const atGallop = Math.abs(this.vx) > 335;
        this.vy = atGallop ? JUMP_VELOCITY * 1.16 : JUMP_VELOCITY * 1.07;
        if (atGallop && moveDir !== 0) {
          this.vx = moveDir * Math.min(540, Math.max(Math.abs(this.vx), 445) + 45);
        }
        this.consumeHorseStamina(atGallop ? 12 : 9);
        this.spawnDust(this.px + PLAYER_W / 2 - this.facing * 16, this.py + STAND_H, 9);
        chiptune.playSfx('hoof_gallop', 0.9);
      } else {
        this.vy = JUMP_VELOCITY;
        this.consumeStamina(10);
        this.spawnDust(this.px + PLAYER_W / 2, this.py + STAND_H, 6);
        chiptune.playSfx('jump');
      }
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpBuffer = 0;
      this.squashX = isMounted ? 0.94 : 0.88;
      this.squashY = isMounted ? 1.06 : 1.12;
    }

    this.vy = Math.min(920, this.vy + GRAVITY * dt);

    const prevX = this.px;
    this.px += this.vx * dt;
    const minWorldX = 18;
    const maxWorldX = this.act.worldWidth - PLAYER_W - 18;
    if (this.px <= minWorldX) {
      this.px = minWorldX;
      if (this.vx < 0) this.vx = 0;
    } else if (this.px >= maxWorldX) {
      this.px = maxWorldX;
      if (this.vx > 0) this.vx = 0;
    }
    if (this.act.id === 5 && !this.act5BriefingDone && this.px + PLAYER_W > 2095) {
      this.px = 2095 - PLAYER_W;
      if (this.vx > 0) this.vx = 0;
      if (this.act5PatioWarnCooldown <= 0) {
        this.act5PatioWarnCooldown = 2.0;
        this.addCallout(
          2040,
          this.py - 20,
          'Reúnete primero con Paulina en el zaguán',
          '#e09f3e',
          2.0
        );
      }
    }
    this.resolveHorizontalCollisions(prevX);

    const prevY = this.py;
    const landingVy = this.vy;
    const wasGrounded = this.grounded;
    this.py += this.vy * dt;
    this.grounded = false;
    this.resolveVerticalCollisions(prevY);

    if (!wasGrounded && this.grounded) {
      this.squashX = isMounted ? 1.07 : 1.14;
      this.squashY = isMounted ? 0.93 : 0.86;
      this.spawnDust(this.px + PLAYER_W / 2, this.py + this.currentHeight(), isMounted ? 10 : 5);
      if (isMounted) {
        chiptune.playSfx('hoof_gallop', 0.95);
        this.emitNoise(this.px + PLAYER_W / 2, this.py + this.currentHeight(), 265, false);
      } else {
        chiptune.playSfx(this.getLandSfxForSurface(this.currentSurface));
        if (landingVy > 510) {
          this.emitNoise(
            this.px + PLAYER_W / 2,
            this.py + this.currentHeight(),
            this.crouching ? 85 : 225,
            false
          );
        }
      }
      this.lastFootstepStep = Math.floor(this.animTime / Math.PI);
    }

    if (!isMounted && !this.grounded && this.vy > -120 && !this.held.down) {
      this.tryGrabLedge();
    }

    if (this.moveState !== 'hang' && this.moveState !== 'climb') {
      if (!this.grounded) {
        this.moveState = this.vy < 0 ? 'jump' : 'fall';
      } else if (isMounted) {
        const spd = Math.abs(this.vx);
        if (spd > 20) {
          const galloping = spd > 335;
          this.moveState = galloping ? 'run' : 'walk';
          this.animTime += dt * (galloping ? spd / 34 : spd / 30);
          const stepIdx = Math.floor(this.animTime / Math.PI);
          if (stepIdx !== this.lastFootstepStep) {
            this.lastFootstepStep = stepIdx;
            chiptune.playSfx(galloping ? 'hoof_gallop' : 'hoof_trot', galloping ? 0.82 : 0.65);
            this.spawnDust(
              this.px + PLAYER_W / 2 - this.facing * (galloping ? 24 : 14),
              this.py + STAND_H,
              galloping ? 4 : 2
            );
            this.emitNoise(
              this.px + PLAYER_W / 2,
              this.py + STAND_H,
              galloping ? 260 : 175,
              false
            );
          }
        } else {
          this.moveState = 'idle';
          this.animTime += dt * 2.1;
          this.lastFootstepStep = Math.floor(this.animTime / Math.PI);
        }
      } else if (this.crouching) {
        this.moveState = 'crouch';
        if (Math.abs(this.vx) > 15) {
          this.animTime += dt * 7;
          const stepIdx = Math.floor(this.animTime / Math.PI);
          if (stepIdx !== this.lastFootstepStep) {
            this.lastFootstepStep = stepIdx;
            chiptune.playSfx(this.getStepSfxForSurface(this.currentSurface), 0.52);
          }
        } else {
          this.lastFootstepStep = Math.floor(this.animTime / Math.PI);
        }
      } else if (Math.abs(this.vx) > 22) {
        const walkingCalmly = this.paceMode === 'walk' && !this.staminaExhausted && Math.abs(this.vx) <= WALK_SPEED * 1.15;
        this.moveState = walkingCalmly ? 'walk' : 'run';
        this.animTime += dt * (walkingCalmly ? Math.abs(this.vx) / 21 : Math.abs(this.vx) / 26);
        const stepIdx = Math.floor(this.animTime / Math.PI);
        if (stepIdx !== this.lastFootstepStep) {
          this.lastFootstepStep = stepIdx;
          chiptune.playSfx(
            this.getStepSfxForSurface(this.currentSurface),
            walkingCalmly ? 0.45 : 0.95
          );
          if (!walkingCalmly) {
            this.spawnDust(this.px + PLAYER_W / 2 - this.facing * 4, this.py + this.currentHeight(), 2);
            if (this.staminaExhausted) {
              this.emitNoise(this.px + PLAYER_W / 2, this.py + this.currentHeight(), 220, false);
            } else if (Math.abs(this.vx) > 195) {
              this.emitNoise(this.px + PLAYER_W / 2, this.py + this.currentHeight(), 125, false);
            }
          }
        }
      } else {
        this.moveState = 'idle';
        this.animTime += dt * 2.4;
        this.lastFootstepStep = Math.floor(this.animTime / Math.PI);
      }
    }
  }

  private getStepSfxForSurface(kind: Platform['kind']): SfxType {
    switch (kind) {
      case 'ice':
        return 'step_snow';
      case 'balcony':
      case 'barricade':
      case 'dock':
        return 'step_wood';
      case 'roof':
      case 'ledge':
        return 'step_metal';
      case 'ground':
      case 'stone':
      default:
        return 'step_stone';
    }
  }

  private getLandSfxForSurface(kind: Platform['kind']): SfxType {
    switch (kind) {
      case 'ice':
        return 'land_snow';
      case 'balcony':
      case 'barricade':
      case 'dock':
        return 'land_wood';
      case 'roof':
      case 'ledge':
        return 'land_metal';
      case 'ground':
      case 'stone':
      default:
        return 'land';
    }
  }

  private isThrowFatigued(): boolean {
    return this.staminaExhausted && this.difficulty.id !== 'easy';
  }

  private computeThrowVelocity(targetX?: number, targetY?: number): { svx: number; svy: number } {
    const originX = this.px + PLAYER_W / 2 + this.facing * 12;
    const originY = this.py + 18;
    const fatigued = this.isThrowFatigued();
    const isHard = this.difficulty.id === 'hard';
    let svx = this.facing * (fatigued ? (isHard ? 265 : 305) : 490);
    let svy = fatigued ? (isHard ? -150 : -165) : -210;

    if (targetX !== undefined && targetY !== undefined) {
      let dx = targetX - originX;
      let dy = targetY - originY;
      const maxReach = fatigued ? (isHard ? 180 : 225) : 540;
      const rawDist = Math.hypot(dx, dy);
      if (fatigued && rawDist > maxReach && rawDist > 1) {
        const scale = maxReach / rawDist;
        dx *= scale;
        dy *= scale;
      }
      const dist = Math.max(80, Math.min(maxReach, Math.hypot(dx, dy)));
      const flightT = dist / (fatigued ? 410 : 520);
      svx = dx / Math.max(0.18, flightT);
      svy = dy / Math.max(0.18, flightT) - 0.5 * (GRAVITY * 0.65) * flightT;
      const maxHoriz = fatigued ? 390 : 590;
      svx = Math.max(-maxHoriz, Math.min(maxHoriz, svx));
      svy = Math.max(-540, Math.min(220, svy));
    }
    return { svx, svy };
  }

  private launchPlayerStone(targetX?: number, targetY?: number): void {
    if (this.horse?.mounted) {
      this.throwBuffer = 0;
      if (this.mountedCombatWarnCooldown <= 0) {
        this.mountedCombatWarnCooldown = 1.4;
        this.addCallout(
          this.px + PLAYER_W / 2,
          this.py - 46,
          'Desmonta [E] para arrojar piedras',
          '#e09f3e'
        );
      }
      return;
    }
    if (this.throwCooldown > 0 || this.moveState === 'hang' || this.moveState === 'climb') {
      return;
    }

    const act6VarelaNowX = this.getAct6VarelaCurrentX();
    if (
      this.act.id === 6 &&
      this.act6Phase === 'approach' &&
      (Math.abs(this.px + PLAYER_W / 2 - act6VarelaNowX) <= 275 ||
        (targetX !== undefined && Math.abs(targetX - act6VarelaNowX) <= 220))
    ) {
      this.throwBuffer = 0;
      this.tryThrowAct6Bomb();
      return;
    }

    // Acto III y Acto Extra II: disparos contados con revólver antes de volver a las piedras
    if ((this.act.id === 3 || this.act.id === 6) && this.bulletsLeft > 0) {
      this.throwBuffer = 0;
      this.throwCooldown = 0.38;
      this.playerShotAnimTimer = 0.24;
      this.bulletsLeft -= 1;

      if (this.act.id === 6 && this.act6Phase === 'after_blast') {
        if (targetX === undefined || Math.hypot(targetX - act6VarelaNowX, (targetY ?? 572) - 572) < 115) {
          targetX = act6VarelaNowX;
          targetY = 572;
        }
        this.facing = targetX >= this.px + PLAYER_W / 2 ? 1 : -1;
      } else if (targetX !== undefined) {
        this.facing = targetX >= this.px + PLAYER_W / 2 ? 1 : -1;
      } else {
        const pCenterX = this.px + PLAYER_W / 2;
        const pFootY = this.py + this.currentHeight();
        let bestGuard: RuntimeGuard | null = null;
        let bestDist = this.isPhoneMode ? 520 : 460;
        for (const g of this.guards) {
          if (g.defeated) continue;
          const dx = (g.x - pCenterX) * this.facing;
          const dy = Math.abs(g.y - pFootY);
          if (dx > 10 && dx < bestDist && dy < 210) {
            bestDist = dx;
            bestGuard = g;
          }
        }
        if (bestGuard) {
          targetX = bestGuard.x;
          targetY = bestGuard.y - 34;
        }
      }

      const originX = this.px + PLAYER_W / 2 + this.facing * 14;
      const originY = this.py + (this.crouching ? 16 : 22);
      const tx = targetX ?? originX + this.facing * 320;
      const ty = targetY ?? originY;
      const dx = tx - originX;
      const dy = ty - originY;
      const dist = Math.hypot(dx, dy) || 1;
      const bulletSpeed = 880;
      this.bullets.push({
        x: originX,
        y: originY,
        vx: (dx / dist) * bulletSpeed,
        vy: (dy / dist) * bulletSpeed,
        active: true,
        fromPlayer: true,
      });

      this.spawnImpactSparks(originX, originY, this.facing, 6, 'parry');
      this.spawnDust(originX, originY, 3);
      chiptune.playSfx('gunshot');
      if (this.bulletsLeft === 0) {
        setTimeout(() => chiptune.playSfx('empty_click', 0.9), 190);
      }
      this.triggerShake(3.2, 0.14);
      this.emitNoise(originX, originY, 540, true);
      this.addCallout(
        originX,
        originY - 18,
        this.bulletsLeft === 0
          ? this.act.id === 6
            ? '¡Última bala del Colt!'
            : '¡Sin balas! Solo quedan piedras'
          : `-1 bala (${this.bulletsLeft} rest.)`,
        this.bulletsLeft === 0 ? '#e09f3e' : '#f2ca68',
        this.bulletsLeft === 0 ? 2.2 : 0.95
      );
      this.emitHud();
      return;
    }

    if (this.stones <= 0) {
      this.throwBuffer = 0;
      if (this.act.id === 3 && this.act3RevolverPickedUp && this.bulletsLeft === 0) {
        chiptune.playSfx('empty_click', 0.85);
      }
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 10,
        this.act.id === 5
          ? 'Sin cascotes ni palos (recoge del zaguán o la calle)'
          : this.act.id === 3 || this.act.id === 4
            ? 'Sin piedras (recoge del suelo)'
            : 'Sin adoquines (recoge del suelo)',
        '#e09f3e'
      );
      return;
    }
    this.throwBuffer = 0;
    this.throwCooldown = 0.34;
    this.throwAnimTimer = 0.26;
    this.stones -= 1;

    if (targetX !== undefined) {
      this.facing = targetX >= this.px + PLAYER_W / 2 ? 1 : -1;
    } else {
      // Smart forward auto-aim for cobblestone and flyer throws
      const pCenterX = this.px + PLAYER_W / 2;
      const pFootY = this.py + this.currentHeight();
      let bestGuard: RuntimeGuard | null = null;
      let bestDist = this.isPhoneMode ? 480 : 410;
      for (const g of this.guards) {
        if (g.defeated) continue;
        const dx = (g.x - pCenterX) * this.facing;
        const dy = Math.abs(g.y - pFootY);
        if (dx > 12 && dx < bestDist && dy < 210) {
          bestDist = dx;
          bestGuard = g;
        }
      }
      if (bestGuard) {
        targetX = bestGuard.x;
        targetY = bestGuard.y - 34;
      }
    }

    const originX = this.px + PLAYER_W / 2 + this.facing * 12;
    const originY = this.py + 18;
    const { svx, svy } = this.computeThrowVelocity(targetX, targetY);

    this.thrownStones.push({
      x: originX,
      y: originY,
      vx: svx,
      vy: svy,
      rot: 0,
      fromAlly: false,
      active: true,
    });
    const fatigued = this.isThrowFatigued();
    this.addCallout(
      originX,
      originY - 14,
      fatigued ? '-1 (tiro corto)' : '-1',
      fatigued ? '#e09f3e' : '#d5c8b6'
    );
    chiptune.playSfx('stone_throw');
    this.emitHud();
  }

  private updateCombatActions(): void {
    if (this.throwBuffer > 0) {
      this.launchPlayerStone();
    }

    // Start melee lunge — disabled while mounted
    if (this.meleeBuffer > 0 && this.horse?.mounted) {
      this.meleeBuffer = 0;
      if (this.mountedCombatWarnCooldown <= 0) {
        this.mountedCombatWarnCooldown = 1.4;
        this.addCallout(
          this.px + PLAYER_W / 2,
          this.py - 46,
          'Desmonta [E] para golpear (o abre paso al galope)',
          '#e09f3e'
        );
      }
      return;
    }
    if (this.meleeBuffer > 0 && this.meleeCooldown <= 0 && this.moveState !== 'hang' && this.moveState !== 'climb') {
      this.meleeBuffer = 0;
      this.meleeCooldown = 0.48;
      this.meleeAnimTimer = 0.32;
      this.meleeHitIssued = false;
      this.dodgeTimer = 0;
      if (this.crouching) {
        this.py -= STAND_H - CROUCH_H;
        this.crouching = false;
      }
      const hadEnergy = !this.staminaExhausted && this.stamina >= 10;
      this.consumeStamina(14);
      this.vx = this.facing * (hadEnergy ? 235 : 95);
      this.spawnDust(this.px + PLAYER_W / 2, this.py + this.currentHeight(), 5);
      chiptune.playSfx('melee');
    }

    // Active hit window during strike extension
    const activeMax = 0.24;
    if (
      this.meleeAnimTimer > 0.06 &&
      this.meleeAnimTimer <= activeMax &&
      !this.meleeHitIssued
    ) {
      const cx = this.px + PLAYER_W / 2;
      const cy = this.py + this.currentHeight() / 2;
      let landed = false;
      let countered = false;
      const maxReach = 68;

      for (const g of this.guards) {
        if (g.defeated) continue;
        const dx = g.x - cx;
        const dy = Math.abs(g.y - 30 - cy);
        if (dx * this.facing > -12 && Math.abs(dx) < maxReach && dy < 52) {
          const isParryCounter = g.attackWindup > 0 || g.aimTimer > 0;
          const dmg = isParryCounter ? 2 : 1;
          this.hitGuard(g, dmg, this.facing, true, isParryCounter ? 2.6 : 1.7, false, isParryCounter);
          landed = true;
          if (isParryCounter) countered = true;
        }
      }

      if (landed) {
        this.meleeHitIssued = true;
        this.hitstopTimer = countered ? 0.075 : 0.042;
        this.triggerShake(countered ? 8 : 4.5, 0.18);
        this.spawnImpactSparks(
          cx + this.facing * 24,
          cy - 6,
          this.facing,
          countered ? 12 : 6,
          'parry'
        );
        if (countered) {
          this.addCallout(cx + this.facing * 28, this.py - 12, '¡Contragolpe!', '#e09f3e');
        }
      }
    }
  }

  private consumeStamina(baseCost: number): void {
    const cost = baseCost * this.difficulty.staminaDrainScale;
    this.stamina = Math.max(0, this.stamina - cost);
    if (this.stamina <= 0.1) {
      this.stamina = 0;
      if (!this.staminaExhausted) {
        this.staminaExhausted = true;
        if (this.staminaWarnCooldown <= 0) {
          this.staminaWarnCooldown = 1.4;
          this.addCallout(this.px + PLAYER_W / 2, this.py - 16, '¡Fatigado!', '#e09f3e');
        }
      }
    }
  }

  private getHorseStaminaDrainScale(): number {
    if (this.difficulty.id === 'easy') return 0.8;
    if (this.difficulty.id === 'moderate') return 1.25;
    return 1.55;
  }

  private consumeHorseStamina(baseCost: number): void {
    const cost = baseCost * this.getHorseStaminaDrainScale();
    this.horseStamina = Math.max(0, this.horseStamina - cost);
    if (this.horseStamina <= 0.1) {
      this.horseStamina = 0;
      if (!this.horseExhausted) {
        this.horseExhausted = true;
        this.paceMode = 'walk';
        if (this.staminaWarnCooldown <= 0) {
          this.staminaWarnCooldown = 1.6;
          this.addCallout(
            this.px + PLAYER_W / 2,
            this.py - 44,
            '¡Caballo agotado!',
            '#e09f3e',
            1.7
          );
        }
        this.emitHud();
      }
    }
  }

  private updateStamina(dt: number): void {
    if (this.horse?.mounted) {
      const spd = Math.abs(this.vx);
      const galloping =
        this.grounded &&
        (this.paceMode === 'run' || this.shiftHeld) &&
        spd > 335 &&
        !this.horseExhausted;
      if (galloping) {
        this.consumeHorseStamina(22 * dt);
      } else if (this.grounded) {
        // Al trote recupera muy lento; frenando recupera rápido (o en una aguada)
        const regen = spd < 20 ? 28 : 4.2;
        this.horseStamina = Math.min(
          this.horseMaxStamina,
          this.horseStamina + regen * this.difficulty.staminaRegenScale * dt
        );
        if (this.horseExhausted && this.horseStamina >= 28) {
          this.horseExhausted = false;
        }
      }
      // Mientras cabalga, Soto descansa sus piernas y su estamina a pie se recupera lentamente
      if (this.stamina < this.maxStamina || this.staminaExhausted) {
        this.stamina = Math.min(
          this.maxStamina,
          this.stamina + 12 * this.difficulty.staminaRegenScale * dt
        );
        if (this.staminaExhausted && this.stamina >= 25) {
          this.staminaExhausted = false;
        }
      }
      return;
    }

    // Si el caballo quedó desmontado en la estepa, descansa y recupera de a poco su propia estamina
    if ((this.act.id === 2 || this.act.id === 4) && this.horse) {
      const restRegen = this.horse.calling ? 3.5 : 10.5;
      this.horseStamina = Math.min(
        this.horseMaxStamina,
        this.horseStamina + restRegen * this.difficulty.staminaRegenScale * dt
      );
      if (this.horseExhausted && this.horseStamina >= 28) {
        this.horseExhausted = false;
      }
    }

    const isStayingStill =
      this.dodgeTimer <= 0 &&
      this.meleeAnimTimer <= 0 &&
      ((this.grounded && Math.abs(this.vx) < 12) || this.moveState === 'hang');

    const isCalmWalking =
      this.dodgeTimer <= 0 &&
      this.meleeAnimTimer <= 0 &&
      this.grounded &&
      !this.crouching &&
      this.paceMode === 'walk' &&
      Math.abs(this.vx) <= WALK_SPEED * 1.15;

    if (isStayingStill) {
      const baseRegen = this.stealthState === 'hidden' ? 38 : 30;
      this.stamina = Math.min(
        this.maxStamina,
        this.stamina + baseRegen * this.difficulty.staminaRegenScale * dt
      );
      if (this.staminaExhausted && this.stamina >= 25) {
        this.staminaExhausted = false;
      }
    } else if (isCalmWalking) {
      this.stamina = Math.min(
        this.maxStamina,
        this.stamina + 14 * this.difficulty.staminaRegenScale * dt
      );
      if (this.staminaExhausted && this.stamina >= 25) {
        this.staminaExhausted = false;
      }
    } else if (
      this.dodgeTimer <= 0 &&
      this.meleeAnimTimer <= 0 &&
      this.grounded &&
      !this.crouching &&
      Math.abs(this.vx) > 145 &&
      !this.staminaExhausted
    ) {
      this.consumeStamina(13.5 * dt);
    }
  }

  private isSafeHorseGroundX(x: number): boolean {
    if (x < 36 || x > this.act.worldWidth - 36) return false;
    for (const p of this.act.platforms) {
      if (p.kind !== 'barricade') continue;
      if (x > p.x - 16 && x < p.x + p.w + 16) return false;
    }
    for (const h of this.act.hazards ?? []) {
      if (h.kind !== 'barbed_wire' && h.kind !== 'dry_gully') continue;
      if (x > h.x - 14 && x < h.x + h.w + 14) return false;
    }
    for (const g of this.gates) {
      if (!g.open && x > g.x - 18 && x < g.x + g.w + 18) return false;
    }
    return true;
  }

  private mountHorse(): void {
    if (!this.horse || this.horse.mounted) return;
    this.horse.mounted = true;
    this.horse.calling = false;
    this.horse.stumbleTimer = 0;
    this.horse.crouchBlend = 0;
    this.horseCrouching = false;
    this.horseDuckTimer = 0;
    this.horseDuckHoldTime = 0;
    if (this.crouching) {
      this.py -= STAND_H - CROUCH_H;
      this.crouching = false;
    }
    this.px = this.horse.x - PLAYER_W / 2;
    this.py = this.horse.y - STAND_H;
    this.vx = 0;
    this.vy = 0;
    this.facing = this.horse.dir;
    this.grounded = true;
    this.dodgeTimer = 0;
    this.meleeAnimTimer = 0;
    this.throwAnimTimer = 0;
    this.hangTarget = null;
    this.paceMode = 'walk';
    this.spawnDust(this.horse.x, this.horse.y, 6);
    chiptune.playSfx('hoof_trot', 0.9);
    this.addCallout(this.horse.x, this.horse.y - 96, 'Montado · Shift para galopar', '#e09f3e');
    this.emitHud();
  }

  private dismountHorse(): void {
    if (!this.horse || !this.horse.mounted) return;
    const baseX = this.horse.x;
    const candidates = [
      baseX - this.horse.dir * 20,
      baseX,
      baseX + this.horse.dir * 20,
      baseX - 42,
      baseX + 42,
    ];
    let safeX = Math.max(24, Math.min(this.act.worldWidth - PLAYER_W - 24, baseX));
    for (const cx of candidates) {
      if (this.isSafeHorseGroundX(cx)) {
        safeX = cx;
        break;
      }
    }
    this.horse.mounted = false;
    this.horse.calling = false;
    this.horse.vx = 0;
    this.horse.stumbleTimer = 0;
    this.horse.crouchBlend = 0;
    this.horseCrouching = false;
    this.horseDuckTimer = 0;
    this.horseDuckHoldTime = 0;
    this.horse.y = this.grounded ? this.py + STAND_H : 600;
    this.px = Math.max(18, Math.min(this.act.worldWidth - PLAYER_W - 18, safeX - PLAYER_W / 2));
    this.py = this.horse.y - STAND_H;
    this.vx = 0;
    this.vy = 0;
    this.grounded = true;
    this.shiftHeld = false;
    this.shiftHoldTime = 0;
    this.paceMode = 'walk';
    this.spawnDust(safeX, this.horse.y, 4);
    chiptune.playSfx('land', 0.7);
    this.emitHud();
  }

  private updateHorse(dt: number): void {
    const h = this.horse;
    if (!h || (this.act.id !== 2 && this.act.id !== 4)) return;

    h.idlePhase += dt * 2.1;
    h.tailPhase += dt * (2.6 + this.windStrength * 4.5 + Math.abs(h.vx) * 0.015);
    if (h.trampleCooldown > 0) h.trampleCooldown = Math.max(0, h.trampleCooldown - dt);
    if (h.stumbleTimer > 0) h.stumbleTimer = Math.max(0, h.stumbleTimer - dt);
    const targetCrouch = h.mounted && this.horseCrouching ? 1 : 0;
    h.crouchBlend += (targetCrouch - h.crouchBlend) * Math.min(1, dt * 13);
    for (const id of Object.keys(h.troughCooldowns)) {
      if (h.troughCooldowns[id] > 0) {
        h.troughCooldowns[id] = Math.max(0, h.troughCooldowns[id] - dt);
      }
    }
    for (const id of Object.keys(h.stumbledBarricadeCooldowns)) {
      if (h.stumbledBarricadeCooldowns[id] > 0) {
        h.stumbledBarricadeCooldowns[id] = Math.max(0, h.stumbledBarricadeCooldowns[id] - dt);
      }
    }

    if (h.mounted) {
      h.x = this.px + PLAYER_W / 2;
      h.y = this.py + STAND_H;
      h.vx = this.vx;
      h.dir = this.facing;

      const spd = Math.abs(h.vx);
      if (!this.grounded) {
        const targetPitch = this.vy < 0 ? Math.max(-0.26, this.vy * 0.00042) : Math.min(0.14, this.vy * 0.00024);
        h.pitch += (targetPitch - h.pitch) * Math.min(1, dt * 10);
      } else if (spd > 20) {
        const gallop = spd > 335;
        h.animPhase += dt * (gallop ? 13.5 : 9.8) * Math.min(1.22, spd / (gallop ? 440 : 280));
        const rock = gallop ? Math.sin(h.animPhase) * 0.065 : Math.sin(h.animPhase * 2) * 0.018;
        h.pitch += (rock - h.pitch) * Math.min(1, dt * 14);
      } else {
        h.pitch += (0 - h.pitch) * Math.min(1, dt * 10);
      }

      // Vado de arroyo de deshielo y pedregal (Acto IV): al galope salpica, gasta más estamina y puede mancar/tropezar; al trote cruza firme
      if (this.grounded && !this.ended && this.act.hazards) {
        const activeFord = this.act.hazards.find(
          (hz) => hz.kind === 'meltwater_ford' && h.x >= hz.x + 6 && h.x <= hz.x + hz.w - 6
        );
        if (activeFord) {
          const inWater =
            h.x >= activeFord.x + 145 && h.x <= activeFord.x + activeFord.w - 145;
          const splashMode: 'water' | 'gravel' = inWater ? 'water' : 'gravel';
          const wantGallopNow =
            (this.paceMode === 'run' || this.shiftHeld) && !this.horseExhausted;
          const gallopingInFord = spd > 358 || (wantGallopNow && spd > 332);
          if (gallopingInFord) {
            this.consumeHorseStamina(36 * dt);
            if (Math.random() < 0.72) {
              this.spawnWaterSplash(h.x - h.dir * 12, h.y + 2, 2, splashMode);
            }
            if (this.act4FordStumbleCooldown <= 0 && h.stumbleTimer <= 0) {
              const dir = (Math.sign(this.vx) || h.dir) as 1 | -1;
              h.stumbleTimer = 0.56;
              this.act4FordStumbleCooldown = 1.65;
              h.pitch = 0.2;
              this.vx = dir * Math.min(Math.max(spd * 0.42, 130), 175);
              this.triggerShake(3.6, 0.14);
              chiptune.playSfx('step_stone', 0.9);
              this.spawnWaterSplash(h.x, h.y + 2, 11, splashMode);
              if (!this.act4FordWarningShown) {
                this.act4FordWarningShown = true;
                this.addCallout(
                  h.x,
                  h.y - 96,
                  '¡Vado pedregoso! Bajá al trote [Shift] para no mancar al caballo',
                  '#e09f3e',
                  3.2
                );
              } else {
                this.addCallout(h.x, h.y - 84, '¡Traspié en el pedregal!', '#e09f3e', 1.4);
              }
              this.emitHud();
            }
          } else if (spd > 25 && Math.random() < (inWater ? 0.34 : 0.24)) {
            this.spawnWaterSplash(h.x - h.dir * 10, h.y + 2, 1, splashMode);
          }
        }
      }

      // Dinámica 3: Abrir paso al galope tendido en la estepa
      if (this.grounded && spd >= 340 && h.trampleCooldown <= 0 && !this.ended) {
        const pushDir = (Math.sign(h.vx) || h.dir) as 1 | -1;
        for (const g of this.guards) {
          if (g.defeated || g.stunTimer > 0) continue;
          if (Math.abs(h.y - g.y) > 46) continue;
          if (Math.abs(h.x + pushDir * 24 - g.x) < 42) {
            h.trampleCooldown = 1.25;
            this.invulnTimer = Math.max(this.invulnTimer, 0.42);
            this.spawnDust(g.x, g.y, 10);
            this.triggerShake(5.5, 0.16);
            const [gMin, gMax] = this.getGuardBounds(g, false);
            if (g.hasShield) {
              // Los guardias con escudo frenan mejor el envión (conviene saltarlos)
              g.stunTimer = Math.max(g.stunTimer, 0.9);
              g.chasing = false;
              this.moveGuardStep(g, g.x + pushDir * 26, gMin, gMax, 26);
              this.vx *= 0.48;
              this.consumeHorseStamina(24);
              chiptune.playSfx('shield_block');
              this.addCallout(g.x, g.y - 74, '¡Escudo firme! Sáltalo', '#e09f3e');
            } else {
              g.stunTimer = Math.max(g.stunTimer, 2.2);
              g.chasing = false;
              g.alerted = true;
              g.attackWindup = 0;
              g.aimTimer = 0;
              this.moveGuardStep(g, g.x + pushDir * 56, gMin, gMax, 56);
              this.consumeHorseStamina(18);
              chiptune.playSfx('horse_shove');
              this.addCallout(g.x, g.y - 76, '¡Paso abierto!', '#78b889');
            }
            this.emitHud();
            break;
          }
        }
      }
    } else if (h.calling) {
      // El caballo trota suavemente hasta Soto frenando limpio ante obstáculos
      const targetX = this.px + PLAYER_W / 2;
      const dx = targetX - h.x;
      if (Math.abs(dx) <= 68) {
        h.calling = false;
        h.vx = 0;
        this.emitHud();
      } else {
        const dir = (dx > 0 ? 1 : -1) as 1 | -1;
        h.dir = dir;
        const speed = 265;
        const nextX = h.x + dir * speed * dt;
        if (this.isSafeHorseGroundX(nextX + dir * 24)) {
          h.x = nextX;
          h.vx = dir * speed;
          h.animPhase += dt * 10.2;
          const stepIdx = Math.floor(h.animPhase / Math.PI);
          if (stepIdx !== h.hoofStep) {
            h.hoofStep = stepIdx;
            chiptune.playSfx('hoof_trot', 0.42);
            this.spawnDust(h.x - dir * 12, h.y, 1);
          }
        } else {
          // Frenado limpio frente a tranquera, fardos o alambrado
          h.calling = false;
          h.vx = 0;
          this.addCallout(h.x, h.y - 76, 'Obstáculo en el camino', '#d5c8b6');
        }
      }
      h.pitch += (0 - h.pitch) * Math.min(1, dt * 10);
    } else {
      h.vx = 0;
      h.pitch += (0 - h.pitch) * Math.min(1, dt * 10);
    }

    // Aguadas / postas de descanso: recuperan toda la estamina del caballo al pasar cerca
    if (h.mounted && (this.horseStamina < this.horseMaxStamina - 6 || this.horseExhausted)) {
      for (const inter of this.interactables) {
        if (inter.kind !== 'horse_trough' || !this.activeTroughIds.has(inter.id)) continue;
        if ((h.troughCooldowns[inter.id] ?? 0) > 0) continue;
        const tcx = inter.x + inter.w / 2;
        if (Math.abs(h.x - tcx) < 62 && Math.abs(h.y - (inter.y + inter.h)) < 38) {
          this.horseStamina = this.horseMaxStamina;
          this.horseExhausted = false;
          h.troughCooldowns[inter.id] = 10;
          chiptune.playSfx('checkpoint', 0.65);
          this.spawnSparkles(tcx, inter.y + 8, '#8ecae6');
          this.addCallout(tcx, inter.y - 26, 'Caballo descansado', '#8ecae6', 1.7);
          this.emitHud();
          break;
        }
      }
    }
  }

  private hitGuard(
    g: RuntimeGuard,
    dmg: number,
    knockDir: 1 | -1,
    heavy: boolean,
    customStun?: number,
    fromAlly = false,
    bypassShield = false
  ): void {
    if (g.defeated) return;

    // Frontal riot/police shield blocks direct forward hits unless bypassed (flank, parry counter, stunned, ally stun)
    if (g.hasShield && g.stunTimer <= 0 && !bypassShield && !fromAlly && knockDir !== g.dir) {
      chiptune.playSfx('shield_block');
      this.spawnImpactSparks(g.x + g.dir * 12, g.y - 34, g.dir, 8, 'metal');
      this.addCallout(g.x, g.y - 74, '¡Escudo!', '#9fb3c8');
      g.chasing = true;
      g.alerted = true;
      const shieldWide = this.act.id === 2 && this.manhuntActive;
      const [sMin, sMax] = this.getGuardBounds(g, shieldWide);
      this.moveGuardStep(g, g.x + knockDir * 5, sMin, sMax, 5);
      return;
    }

    const effectiveDmg = fromAlly ? Math.min(dmg, Math.max(0, g.hp - 1)) : dmg;
    g.hp -= effectiveDmg;
    g.hurtFlash = 1;
    g.stunTimer = Math.max(g.stunTimer, customStun ?? (fromAlly ? 1.5 : heavy ? 1.8 : 2.3));
    g.attackWindup = 0;
    g.aimTimer = 0;
    g.pauseTimer = 0;
    if (fromAlly) {
      g.dir = -knockDir as 1 | -1;
    } else if (dmg > 0) {
      g.chasing = true;
    }
    const widePursuit = this.act.id === 2 && this.manhuntActive;
    const [bMin, bMax] = this.getGuardBounds(g, widePursuit);
    const knockAmt = heavy
      ? this.act.id === 5 && fromAlly
        ? 20
        : 28
      : this.act.id === 5 && fromAlly
        ? 10
        : 16;
    this.moveGuardStep(g, g.x + knockDir * knockAmt, bMin, bMax, knockAmt);
    chiptune.playSfx(dmg === 0 && !fromAlly ? 'land_wood' : 'stone_hit');

    for (let i = 0; i < 10; i++) {
      this.particles.push({
        x: g.x,
        y: g.y - 36,
        vx: knockDir * (45 + Math.random() * 125),
        vy: -55 - Math.random() * 120,
        life: 0.42,
        maxLife: 0.42,
        size: 3.2,
        color: i % 2 === 0 ? '#e09f3e' : '#a8967d',
        gravity: 420,
      });
    }

    if (g.hp <= 0) {
      g.defeated = true;
      this.defeatedGuards += 1;
      this.spawnDust(g.x, g.y, 8);
      if (g.offDuty) {
        g.fleeing = true;
        g.dir = 1;
        g.stunTimer = 0;
        g.alerted = false;
        g.chasing = false;
        this.addCallout(
          g.x,
          g.y - 74,
          this.defeatedGuards % 2 === 0 ? '¡Fuera de esta calle!' : '¡Con asesinos no!',
          '#e09f3e',
          1.9
        );
        this.emitHud();
        return;
      }
      if (this.act.id === 3 && g.isMgGunner && !this.act3MgCleared) {
        this.act3MgCleared = true;
        this.trainBurst.state = 'cooldown';
        this.trainBurst.shotsRemaining = 0;
        this.spawnDust(4500, 560, 10);
        this.spawnImpactSparks(4492, 552, -1, 10, 'metal');
        this.addCallout(
          4510,
          496,
          '¡Ametralladora silenciada! Da la señal de repliegue [E]',
          '#78b889',
          2.8
        );
        this.emitHud();
      }
      if (g.keyGateId && !g.keyStolen) {
        g.keyStolen = true;
        const dropX = this.getSafeGroundX(g.x, g.y);
        this.keyDrops.push({
          id: `key_${g.id}`,
          gateId: g.keyGateId,
          x: dropX,
          y: g.y,
          collected: false,
          bobOffset: Math.random() * Math.PI * 2,
        });
        this.addCallout(dropX, g.y - 64, '¡Soltó una llave!', '#e09f3e');
      } else if (this.defeatedGuards % 2 === 1) {
        // Scarce drops: only every second non-key officer drops 1 stone
        const dropX = this.getSafeGroundX(g.x, g.y);
        this.looseStones.push({
          id: `drop_${g.id}_${Math.round(this.worldTime * 10)}`,
          x: dropX,
          y: g.y,
          amount: 1,
          collected: false,
          bobOffset: 0,
        });
      }
      this.emitHud();
    } else {
      this.addCallout(
        g.x,
        g.y - 72,
        fromAlly ? '¡Distraído!' : dmg === 0 ? '¡Empujón!' : '¡Aturdido!',
        '#e09f3e'
      );
    }
  }

  private updateLooseStonePickups(): void {
    if (this.stones >= this.maxStones) return;
    const cx = this.px + PLAYER_W / 2;
    const footY = this.py + this.currentHeight();

    for (const ls of this.looseStones) {
      if (ls.collected) continue;
      if (Math.abs(cx - ls.x) < 28 && Math.abs(footY - ls.y) < 34) {
        ls.collected = true;
        const gained = Math.min(ls.amount, this.maxStones - this.stones);
        this.stones += gained;
        chiptune.playSfx('pickup_stone', 0.75);
        this.addCallout(
          ls.x,
          ls.y - 26,
          `+${gained} ${gained === 1 ? 'piedra' : 'piedras'}`,
          '#d8cbb8'
        );
        this.spawnSparkles(ls.x, ls.y - 10, '#a8967d');
        this.emitHud();
      }
    }
  }

  private updateKeyDropPickups(): void {
    const cx = this.px + PLAYER_W / 2;
    const footY = this.py + this.currentHeight();

    for (const kd of this.keyDrops) {
      if (kd.collected) continue;
      if (Math.abs(cx - kd.x) < 34 && Math.abs(footY - kd.y) < 42) {
        kd.collected = true;
        this.collectedKeys.add(kd.gateId);
        chiptune.playSfx('pickup_key');
        this.spawnSparkles(kd.x, kd.y - 16, '#e09f3e');
        this.addCallout(kd.x, kd.y - 34, '¡Llave recogida!', '#e09f3e');
        this.emitHud();
      }
    }
  }

  private updatePamphlets(): void {
    const mounted = Boolean(this.horse?.mounted && this.horse);
    const cx = mounted ? this.horse!.x : this.px + PLAYER_W / 2;
    const footY = mounted ? this.horse!.y : this.py + this.currentHeight();
    const rangeX = mounted ? 48 : 30;

    for (const p of this.act.pamphlets) {
      if (p.isInteractiveClipping) continue;
      if (this.collectedPamphlets.has(p.id)) continue;
      const inHoriz = Math.abs(cx - p.x) < rangeX;
      const inVert = mounted
        ? p.y >= footY - 100 && p.y <= footY + 95
        : p.y >= this.py - 16 && p.y <= footY + 24;
      if (inHoriz && inVert) {
        this.collectedPamphlets.add(p.id);
        chiptune.playSfx('pickup_pamphlet');
        this.spawnSparkles(p.x, p.y - 18, '#e09f3e');
        this.addCallout(
          p.x,
          p.y - 38,
          `Archivo: ${p.publication.split(' · ')[0]}`,
          '#e09f3e'
        );
        this.callbacks.onCollectPamphlet?.(p);
        this.emitHud();
      }
    }
  }

  private updateThrownStones(dt: number): void {
    for (let i = this.thrownStones.length - 1; i >= 0; i--) {
      const s = this.thrownStones[i];
      if (!s.active) {
        this.thrownStones.splice(i, 1);
        continue;
      }
      s.vy += GRAVITY * 0.65 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.rot += (s.vx >= 0 ? 1 : -1) * 14 * dt;

      let hitSomething = false;
      for (const g of this.guards) {
        if (g.defeated) continue;
        if (Math.abs(s.x - g.x) < 22 && s.y >= g.y - 68 && s.y <= g.y) {
          // Bonus damage if guard was already stunned or struck mid-windup
          const bonus = !s.fromAlly && (g.stunTimer > 0 || g.attackWindup > 0) ? 2 : 1;
          const stunSec = this.act.id === 5 && s.fromAlly ? 0.72 : 2.4;
          this.hitGuard(g, bonus, s.vx >= 0 ? 1 : -1, false, stunSec, s.fromAlly);
          if (!s.fromAlly) {
            this.hitstopTimer = 0.035;
          }
          s.active = false;
          hitSomething = true;
          break;
        }
      }
      if (hitSomething) continue;

      for (const c of this.cavalry) {
        if (c.state === 'charge' && Math.abs(s.x - c.x) < 40 && s.y >= c.laneY - 88 && s.y <= c.laneY) {
          c.staggerTimer = 0.5;
          chiptune.playSfx('stone_hit');
          this.spawnDust(s.x, s.y, 6);
          this.spawnImpactSparks(s.x, s.y, s.vx >= 0 ? -1 : 1, 7, 'parry');
          s.active = false;
          hitSomething = true;
          break;
        }
      }
      if (hitSomething) continue;

      for (const g of this.gates) {
        if (!g.open && s.x >= g.x && s.x <= g.x + g.w && s.y >= g.y && s.y <= g.y + g.h) {
          this.spawnImpactSparks(s.x, s.y, s.vx >= 0 ? -1 : 1, 10, 'metal');
          chiptune.playSfx('stone_hit', 0.45);
          if (!s.fromAlly) this.emitNoise(s.x, s.y, 260, true);
          s.active = false;
          hitSomething = true;
          break;
        }
      }
      if (hitSomething) continue;

      for (const p of this.act.platforms) {
        if (p.oneWay || p.kind === 'ground') continue;
        if (s.x >= p.x && s.x <= p.x + p.w && s.y >= p.y && s.y <= p.y + p.h) {
          const hitNormal: 1 | -1 = s.vx >= 0 ? -1 : 1;
          this.spawnImpactSparks(
            s.x,
            s.y,
            hitNormal,
            6,
            p.kind === 'roof' || p.kind === 'ledge' ? 'metal' : 'stone'
          );
          chiptune.playSfx('step_stone', 0.45);
          if (!s.fromAlly) this.emitNoise(s.x, s.y, 280, true);
          s.active = false;
          hitSomething = true;
          break;
        }
      }
      if (hitSomething) continue;

      if (s.y >= 600) {
        this.spawnDust(s.x, 600, 4);
        this.spawnImpactSparks(s.x, 598, s.vx >= 0 ? -1 : 1, 5, 'stone');
        chiptune.playSfx('step_stone', 0.55);
        if (!s.fromAlly) this.emitNoise(s.x, 595, 290, true);
        s.active = false;
      }
    }
  }

  private emitNoise(x: number, y: number, radius: number, isDistractionStone: boolean): void {
    // Durante una ráfaga fuerte en Santa Cruz (Actos I y II), el viento tapa los pasos/caídas (reduce a la mitad el radio de ruido)
    const effectiveRadius =
      (this.act.id === 1 || this.act.id === 2) && this.windPhase === 'gust' && !isDistractionStone
        ? radius * 0.5
        : radius;
    for (const g of this.guards) {
      if (g.defeated || g.stunTimer > 0 || g.chasing) continue;
      if (!this.isSameGateSection(g.x, x)) continue;
      if (Math.abs(g.x - x) <= effectiveRadius && Math.abs(g.y - y) < 170) {
        const wide = this.act.id === 2 && this.manhuntActive;
        const [bMin, bMax] = this.getGuardBounds(g, wide);
        g.dir = x >= g.x ? 1 : -1;
        g.investigateX = Math.max(bMin, Math.min(bMax, x));
        g.investigateTimer = isDistractionStone ? 4.2 : 2.6;
        g.pauseTimer = 0;
        g.alerted = true;
        if (!isDistractionStone) {
          this.alertLevel = Math.min(100, this.alertLevel + 10 * this.difficulty.alertGainScale);
        }
      }
    }
  }

  private updateBullets(dt: number): void {
    const pLeft = this.px + 2;
    const pRight = this.px + PLAYER_W - 2;
    const pTop = this.py + 2;
    const pBot = this.py + this.currentHeight();

    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      if (!b.active) {
        this.bullets.splice(i, 1);
        continue;
      }
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      if (b.x < 0 || b.x > this.act.worldWidth || b.y < -120 || b.y > LOGICAL_HEIGHT + 120) {
        b.active = false;
        continue;
      }

      for (const gate of this.gates) {
        if (!gate.open && b.x >= gate.x && b.x <= gate.x + gate.w && b.y >= gate.y && b.y <= gate.y + gate.h) {
          this.spawnImpactSparks(b.x, b.y, b.vx > 0 ? -1 : 1, 7, 'metal');
          b.active = false;
          break;
        }
      }
      if (!b.active) continue;

      for (const plat of this.act.platforms) {
        if (plat.oneWay || plat.kind === 'ground') continue;
        if (b.x >= plat.x && b.x <= plat.x + plat.w && b.y >= plat.y && b.y <= plat.y + plat.h) {
          this.spawnImpactSparks(b.x, b.y, b.vx > 0 ? -1 : 1, 5, 'stone');
          b.active = false;
          break;
        }
      }
      if (!b.active) continue;

      if (b.fromPlayer) {
        const varelaX = this.getAct6VarelaCurrentX();
        if (
          this.act.id === 6 &&
          this.act6Phase === 'after_blast' &&
          Math.abs(b.x - varelaX) <= 38 &&
          b.y >= 530 &&
          b.y <= 604
        ) {
          this.act6VarelaHp = Math.max(0, this.act6VarelaHp - 1);
          this.act6VarelaHurtFlash = 1;
          this.hitstopTimer = 0.045;
          this.spawnImpactSparks(b.x, b.y, b.vx >= 0 ? -1 : 1, 9, 'parry');
          b.active = false;
          if (this.act6VarelaHp <= 0) {
            this.act6Phase = 'arrest';
            this.act6ArrestTimer = 1.25;
            this.bullets = [];
            const corner = this.guards.find((g) => g.id === 'g6_corner');
            if (corner) {
              corner.x = Math.min(corner.x, Math.min(3340, this.act6TreeTargetX + 115));
              corner.dir = -1;
            }
            this.addCallout(varelaX, 514, 'El agente llega a Fitz Roy', '#e09f3e', 2.0);
          } else {
            this.addCallout(varelaX, 528, '¡Impacto!', '#f2ca68', 0.9);
          }
          this.emitHud();
          continue;
        }
        let hitGuard = false;
        for (const g of this.guards) {
          if (g.defeated) continue;
          if (Math.abs(b.x - g.x) <= 24 && b.y >= g.y - 68 && b.y <= g.y) {
            this.hitGuard(g, Math.max(g.hp, 1), b.vx >= 0 ? 1 : -1, true, 0, false, true);
            this.hitstopTimer = 0.045;
            this.spawnImpactSparks(b.x, b.y, b.vx >= 0 ? -1 : 1, 9, 'parry');
            this.addCallout(g.x, g.y - 76, '¡Tiro certero!', '#f2ca68');
            b.active = false;
            hitGuard = true;
            break;
          }
        }
        if (hitGuard) continue;
        continue;
      }

      if (b.fromTrain) {
        const pCenterX = this.px + PLAYER_W / 2;
        if (this.crouching || this.stealthState === 'hidden' || this.dodgeTimer > 0) {
          if (Math.abs(b.x - pCenterX) < 18 && !b.dodgedByCrouch) {
            b.dodgedByCrouch = true;
            this.spawnImpactSparks(b.x, b.y, b.vx >= 0 ? -1 : 1, 5, 'stone');
          }
          continue;
        }
        if (b.x >= pLeft && b.x <= pRight && b.y >= pTop && b.y <= pBot) {
          this.damagePlayer(1, b.x - b.vx * 0.05);
          b.active = false;
        }
        continue;
      }

      if (b.highShot) {
        if (this.horse?.mounted) {
          const hitX = b.x >= pLeft - 6 && b.x <= pRight + 6;
          if (hitX) {
            if (this.horseCrouching) {
              if (!b.dodgedByCrouch) {
                b.dodgedByCrouch = true;
                this.spawnSparkles(this.px + PLAYER_W / 2, b.y, '#e09f3e');
              }
            } else if (this.stealthState !== 'hidden' && b.y >= this.py - 48 && b.y <= this.py + 24) {
              this.damagePlayer(1, b.x - b.vx * 0.05);
              b.active = false;
            }
          }
          continue;
        }
      }

      if (
        this.stealthState !== 'hidden' &&
        b.x >= pLeft &&
        b.x <= pRight &&
        b.y >= pTop &&
        b.y <= pBot
      ) {
        this.damagePlayer(1, b.x - b.vx * 0.05);
        b.active = false;
      }
    }
  }

  private updateTrainBursts(dt: number): void {
    if (this.act.id !== 3 || this.ended) return;
    const tb = this.trainBurst;
    const mgGunner = this.guards.find((g) => g.isMgGunner);
    if (mgGunner?.defeated || this.act3MgCleared) {
      if (!this.act3MgCleared) {
        this.act3MgCleared = true;
        this.emitHud();
      }
      tb.state = 'cooldown';
      tb.shotsRemaining = 0;
      return;
    }
    if (mgGunner && mgGunner.stunTimer > 0) {
      tb.state = 'cooldown';
      tb.shotsRemaining = 0;
      tb.timer = Math.max(tb.timer, 0.9);
      return;
    }

    const pCenterX = this.px + PLAYER_W / 2;
    // La Maxim/Vickers emplazada en el extremo derecho del tren (x=4470, y=552) barre hacia el oeste
    const inTrainZone = pCenterX >= 2650 && pCenterX <= 4466;
    tb.dir = -1;
    tb.gunX = 4470;
    tb.gunY = 552;

    if (!inTrainZone) {
      tb.state = 'cooldown';
      tb.timer = Math.min(tb.timer, 1.15);
      tb.shotsRemaining = 0;
      return;
    }

    if (tb.state === 'cooldown') {
      tb.timer -= dt;
      if (tb.timer <= 0) {
        tb.state = 'telegraph';
        tb.timer = this.difficulty.id === 'easy' ? 1.55 : this.difficulty.id === 'moderate' ? 1.35 : 1.15;
        chiptune.playSfx('aim_cue');
        this.addCallout(pCenterX, this.py - 28, '¡Ráfaga de ametralladora! Cubrite [S]', '#e09f3e', 1.35);
      }
    } else if (tb.state === 'telegraph') {
      tb.timer -= dt;
      if (tb.timer <= 0) {
        tb.state = 'firing';
        tb.shotsRemaining = this.difficulty.id === 'easy' ? 4 : 5;
        tb.shotTick = 0;
      }
    } else if (tb.state === 'firing') {
      tb.shotTick -= dt;
      while (tb.shotTick <= 0 && tb.shotsRemaining > 0) {
        tb.shotTick += 0.13;
        tb.shotsRemaining -= 1;
        const speed = this.difficulty.id === 'easy' ? 680 : this.difficulty.id === 'moderate' ? 760 : 840;
        this.bullets.push({
          x: tb.gunX,
          y: tb.gunY + (Math.random() - 0.5) * 3,
          vx: tb.dir * speed,
          vy: 0,
          active: true,
          fromTrain: true,
        });
        this.spawnImpactSparks(tb.gunX, tb.gunY, tb.dir, 4, 'parry');
        chiptune.playSfx('gunshot', 0.62);
      }
      if (tb.shotsRemaining <= 0) {
        tb.state = 'cooldown';
        tb.timer = this.difficulty.id === 'easy' ? 4.4 : this.difficulty.id === 'moderate' ? 3.4 : 2.7;
      }
    }
  }

  private updateAct3RetreatRunners(dt: number): void {
    if (this.act3RetreatRunners.length === 0) return;
    const { viewW } = this.getRenderTransform();
    const offScreenRightX = this.camX + viewW + 90;
    const offScreenLeftX = this.camX - 90;
    const playerNearZone3 = this.px + PLAYER_W > 5520;

    for (let i = this.act3RetreatRunners.length - 1; i >= 0; i--) {
      const r = this.act3RetreatRunners[i];
      if (!r.crouchedInCover) {
        r.x += r.dir * 305 * dt;
        r.phase += dt * 13;
        if (r.x > offScreenRightX && r.x > 5720) {
          this.act3RetreatRunners.splice(i, 1);
          continue;
        }
        if (playerNearZone3 && r.x >= r.coverX) {
          r.x = r.coverX;
          r.crouchedInCover = true;
        }
      } else {
        if (r.x < offScreenLeftX || r.x > offScreenRightX) {
          this.act3RetreatRunners.splice(i, 1);
        }
      }
    }
  }

  private updateAct5Defense(dt: number): void {
    if (this.act.id !== 5) return;

    if (this.act5PendingDilemma && this.act.dilemmas && this.callbacks.onTriggerDilemma) {
      this.act5PendingDilemma = false;
      const dil = this.act.dilemmas.find((d) => d.id === 'dil5_lacatalana');
      if (dil && !this.triggeredDilemmaIds.has(dil.id)) {
        this.triggeredDilemmaIds.add(dil.id);
        this.clearHeldInputs();
        this.callbacks.onTriggerDilemma(dil);
        return;
      }
    }

    if (!this.act5BriefingDone) return;

    if (this.act5Wave >= 1 && this.act5Wave <= 3) {
      if (this.act5WaveDelayTimer > 0) {
        this.act5WaveDelayTimer = Math.max(0, this.act5WaveDelayTimer - dt);
        if (this.act5WaveDelayTimer <= 0) {
          this.spawnAct5Wave(this.act5Wave);
        }
      } else if (this.getAct5WaveRemaining() === 0) {
        if (this.act5Wave < 3) {
          const clearedWave = this.act5Wave;
          this.act5Wave += 1;
          this.act5WaveDelayTimer = 1.65;
          if (this.stones < 6) {
            this.usedStonePiles.delete('sp5_2');
          }
          if (this.stones < 4) {
            this.usedStonePiles.delete('sp5_3');
          }
          chiptune.playSfx('rally');
          this.addCallout(
            Math.max(1700, Math.min(2380, this.px + PLAYER_W / 2)),
            514,
            `¡Tanda ${clearedWave}/3 rechazada! Se acerca la tanda ${this.act5Wave}/3`,
            '#78b889',
            2.4
          );
          this.emitHud();
        } else {
          this.act5Wave = 4;
          this.act5CommissionProgress = 0;
          this.act5CommissionHoldTimer = 0;
          chiptune.playSfx('alert');
          this.addCallout(
            2160,
            508,
            '¡Rechazaron las 3 tandas! Llega la comisión policial desde el puerto',
            '#e09f3e',
            2.8
          );
          this.emitHud();
        }
      }
    } else if (this.act5Wave === 4) {
      if (this.act5CommissionProgress < 1) {
        this.act5CommissionProgress = Math.min(1, this.act5CommissionProgress + dt * 0.48);
      } else {
        this.act5CommissionHoldTimer += dt;
        const pCenter = this.px + PLAYER_W / 2;
        if (this.act5CommissionHoldTimer >= 0.9 && !this.ended && pCenter <= 2380) {
          const exitCom = this.interactables.find((i) => i.id === 'exit5_comision');
          if (exitCom) {
            this.completeExitInteraction(exitCom);
          }
        }
      }
    }
  }

  private getAct6TreePositions(): readonly number[] {
    return [2500, 2775, 2990, 3175];
  }

  private getAct6VarelaCurrentX(): number {
    if (this.act6Phase === 'approach') {
      return this.act6VarelaX;
    }
    const clampedOnTree = this.act6TreeTargetX - 11;
    if (this.act6Phase === 'after_blast' && this.act6VarelaStaggerTimer > 0) {
      const t = 1 - Math.max(0, Math.min(1, this.act6VarelaStaggerTimer / 0.42));
      return this.act6VarelaStaggerStartX + (clampedOnTree - this.act6VarelaStaggerStartX) * t;
    }
    return clampedOnTree;
  }

  private isAct6GirlInDangerZone(): boolean {
    return Math.abs(this.act6GirlX - this.act6VarelaX) < 165;
  }

  private tryThrowAct6Bomb(): void {
    if (this.act.id !== 6 || this.act6Phase !== 'approach') return;
    if (this.bombProjectile && this.bombProjectile.active) return;

    const targetX = this.act6VarelaX;
    if (this.isAct6GirlInDangerZone()) {
      if (this.act6GirlWarnCooldown <= 0) {
        this.act6GirlWarnCooldown = 0.45;
        chiptune.playSfx('locked');
      }
      this.addCallout(targetX, 514, '¡Esperá! Hay una niña en la vereda', '#e64646', 1.8);
      this.emitHud();
      return;
    }

    const cx = this.px + PLAYER_W / 2;
    this.facing = targetX >= cx ? 1 : -1;
    const ox = cx + this.facing * 12;
    const oy = this.py + 18;
    const flightTime = 0.42;
    const g = GRAVITY * 0.72;
    const leadX = Math.min(3210, targetX + (this.act6VarelaWalking ? 18 : 0));
    const vx = (leadX - ox) / flightTime;
    const vy = (568 - oy - 0.5 * g * flightTime * flightTime) / flightTime;
    this.bombProjectile = {
      x: ox,
      y: oy,
      vx,
      vy,
      active: true,
    };
    this.throwAnimTimer = 0.26;
    this.throwCooldown = 0.4;
    chiptune.playSfx('stone_throw');
  }

  private detonateAct6Bomb(): void {
    if (this.act.id !== 6 || this.act6Phase !== 'approach') return;
    this.act6Phase = 'after_blast';
    this.act6BlastCenterX = this.act6VarelaX;
    this.act6VarelaStaggerStartX = this.act6VarelaX;
    this.act6VarelaStaggerTimer = 0.42;
    this.act6BlastSmokeTimer = 3.2;

    const trees = this.getAct6TreePositions();
    let nearestTree = trees[1];
    let bestTreeDist = Infinity;
    for (const tx of trees) {
      const d = Math.abs(tx - this.act6VarelaX);
      if (d < bestTreeDist) {
        bestTreeDist = d;
        nearestTree = tx;
      }
    }
    this.act6TreeTargetX = nearestTree;

    this.act6VarelaHp = this.difficulty.id === 'easy' ? 2 : 3;
    this.act6VarelaHurtFlash = 1;
    const baseSprint =
      this.difficulty.id === 'easy' ? 7.8 : this.difficulty.id === 'moderate' ? 6.5 : 5.4;
    this.act6SprintMax = baseSprint + this.act6ExtraTime;
    this.act6SprintTimer = this.act6SprintMax;
    this.maxBullets = 4;
    this.bulletsLeft = 4;
    this.hitstopTimer = 0.08;
    this.triggerShake(13, 0.52);
    chiptune.playSfx('explosion');

    // La onda expansiva hiere levemente de forma no letal a Kurt Wilckens
    if (this.health > 1) {
      this.health -= 1;
      this.damageTaken += 1;
    }
    this.hurtFlash = 0.75;
    this.invulnTimer = Math.max(this.invulnTimer, 0.8);
    this.vx = -155;
    this.vy = -175;
    this.grounded = false;

    for (let i = 0; i < 44; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 75 + Math.random() * 260;
      this.particles.push({
        x: this.act6BlastCenterX,
        y: 574,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 85,
        life: 0.55 + Math.random() * 0.45,
        maxLife: 1.0,
        size: 3.5 + Math.random() * 5,
        color: i % 3 === 0 ? '#f3b749' : i % 3 === 1 ? '#c82828' : '#3a322d',
        gravity: 340,
      });
    }

    const corner = this.guards.find((gd) => gd.id === 'g6_corner');
    if (corner) {
      corner.defeated = false;
      corner.stunTimer = 0;
      corner.alerted = true;
      corner.chasing = true;
      corner.dir = -1;
      corner.x = Math.min(3370, Math.max(corner.x, this.act6TreeTargetX + 250));
    }

    this.addCallout(
      this.act6TreeTargetX,
      504,
      '¡Estallido! Remata con el Colt [Q / Clic] junto al árbol antes que llegue el agente',
      '#f2ca68',
      2.6
    );
    this.emitHud();
  }

  private updateAct6Scene(dt: number): void {
    if (this.act.id !== 6 || this.ended) return;

    if (this.act6VarelaHurtFlash > 0) {
      this.act6VarelaHurtFlash = Math.max(0, this.act6VarelaHurtFlash - dt * 4);
    }

    const cx = this.px + PLAYER_W / 2;
    if (this.act6Phase === 'approach') {
      if (!this.act6VarelaWalking && cx >= 2035) {
        this.act6VarelaWalking = true;
      }

      if (this.act6VarelaWalking) {
        const varelaSpd =
          this.difficulty.id === 'easy' ? 38 : this.difficulty.id === 'moderate' ? 43 : 47;
        this.act6VarelaX += varelaSpd * dt;
        if (this.act6VarelaX >= 3240 && !this.ended) {
          this.shakeTimer = 0;
          this.shakePower = 0;
          this.hitstopTimer = 0;
          this.ended = true;
          this.clearHeldInputs();
          chiptune.playSfx('detected');
          this.addCallout(3200, 515, '¡Varela alcanzó Av. Santa Fe y escapó!', '#e64646', 2.2);
          this.callbacks.onGameOver();
          return;
        }
      }

      if (this.act6GirlPauseTimer > 0) {
        this.act6GirlPauseTimer = Math.max(0, this.act6GirlPauseTimer - dt);
      } else {
        this.act6GirlX += this.act6GirlDir * 112 * dt;
        if (this.act6GirlDir === 1 && this.act6GirlX >= 3165) {
          this.act6GirlX = 3165;
          this.act6GirlDir = -1;
          this.act6GirlPauseTimer = 1.6;
        } else if (this.act6GirlDir === -1 && this.act6GirlX <= 2485) {
          this.act6GirlX = 2485;
          this.act6GirlDir = 1;
          this.act6GirlPauseTimer = 1.6;
        }
      }
      return;
    }

    if (this.act6Phase === 'after_blast') {
      if (this.act6VarelaStaggerTimer > 0) {
        this.act6VarelaStaggerTimer = Math.max(0, this.act6VarelaStaggerTimer - dt);
      }
      if (this.act6BlastSmokeTimer > 0) {
        this.act6BlastSmokeTimer = Math.max(0, this.act6BlastSmokeTimer - dt);
        if (Math.random() < dt * 15) {
          this.particles.push({
            x: this.act6BlastCenterX + (Math.random() - 0.5) * 32,
            y: 590 - Math.random() * 14,
            vx: (Math.random() - 0.5) * 26,
            vy: -24 - Math.random() * 34,
            life: 0.75 + Math.random() * 0.55,
            maxLife: 1.3,
            size: 5 + Math.random() * 6,
            color: Math.random() < 0.35 ? '#4c433c' : '#2e2925',
            gravity: -16,
          });
        }
      }

      if (this.act6GirlX > 2180) {
        this.act6GirlDir = -1;
        this.act6GirlX = Math.max(2180, this.act6GirlX - 190 * dt);
      }

      this.act6SprintTimer = Math.max(0, this.act6SprintTimer - dt);
      const stopX = Math.min(3360, this.act6TreeTargetX + 48);
      const corner = this.guards.find((g) => g.id === 'g6_corner');
      if (corner) {
        const dist = Math.max(0, corner.x - stopX);
        const spd = this.act6SprintTimer > 0.05 ? dist / this.act6SprintTimer : 220;
        const step = Math.min(260, Math.max(68, spd)) * dt;
        corner.x = Math.max(stopX, corner.x - step);
        corner.dir = -1;
        corner.alerted = true;
        corner.chasing = true;
        corner.stunTimer = 0;
        corner.moving = corner.x > stopX;
        corner.moveSpeed = corner.moving ? spd : 0;
        corner.walkPhase += (corner.moving ? step : 0) / 13.5;
      }

      if (this.act6SprintTimer <= 0 && !this.ended) {
        this.shakeTimer = 0;
        this.shakePower = 0;
        this.hitstopTimer = 0;
        this.ended = true;
        this.clearHeldInputs();
        chiptune.playSfx('detected');
        this.callbacks.onGameOver();
      }
      return;
    }

    if (this.act6Phase === 'arrest') {
      const stopX = Math.min(3360, this.act6TreeTargetX + 52);
      const corner = this.guards.find((g) => g.id === 'g6_corner');
      if (corner) {
        if (corner.x > stopX) {
          const step = Math.min(corner.x - stopX, 165 * dt);
          corner.x -= step;
          corner.moving = true;
          corner.moveSpeed = 165;
          corner.walkPhase += step / 13.5;
          corner.dir = -1;
        } else {
          corner.moving = false;
          corner.moveSpeed = 0;
          corner.dir = cx >= corner.x ? 1 : -1;
        }
      }
      this.act6ArrestTimer = Math.max(0, this.act6ArrestTimer - dt);
      if (this.act6ArrestTimer <= 0 && !this.ended) {
        const target = this.interactables.find((i) => i.id === 'act6_fitzroy_target');
        if (target) {
          this.completeExitInteraction(target);
        }
      }
    }
  }

  private damageAct5Barricade(dmg: number): void {
    if (this.act5BarricadeHp <= 0) return;
    this.act5BarricadeHp = Math.max(0, this.act5BarricadeHp - dmg);
    this.act5BarricadeFlash = 1;
    chiptune.playSfx('land_wood', 0.95);
    this.triggerShake(3.2, 0.14);
    for (let i = 0; i < 6; i++) {
      this.particles.push({
        x: 2098,
        y: 562 + Math.random() * 18,
        vx: -25 - Math.random() * 85,
        vy: -55 - Math.random() * 95,
        life: 0.42,
        maxLife: 0.42,
        size: 3.4,
        color: i % 2 === 0 ? '#9c7852' : '#6b4d31',
        gravity: 440,
        kind: 'chip',
      });
    }
    if (this.act5BarricadeHp === 0) {
      this.spawnDust(2096, 596, 10);
      chiptune.playSfx('alert');
      this.triggerShake(6.5, 0.24);
      this.addCallout(
        2070,
        506,
        '¡Cedieron las maderas del portón! ¡Rematalos con la escoba [F]!',
        '#e64646',
        2.5
      );
    }
    this.emitHud();
  }

  private spawnAct5Wave(wave: number): void {
    this.guards = this.guards.filter((g) => !g.offDuty);
    const speedScale = this.act5DefenseMode === 'barricade' ? 0.96 : 1.04;
    const hardBonus = this.difficulty.id === 'hard' ? 1 : 0;
    const waveSpecs: Record<number, Array<{ x: number; speed: number; hp: number }>> = {
      1: [
        { x: 2560, speed: 88, hp: 3 + hardBonus },
        { x: 2710, speed: 92, hp: 3 },
        { x: 2860, speed: 96, hp: 3 + hardBonus },
      ],
      2: [
        { x: 2540, speed: 92, hp: 3 + hardBonus },
        { x: 2685, speed: 96, hp: 3 },
        { x: 2825, speed: 100, hp: 4 },
        { x: 2965, speed: 104, hp: 3 + hardBonus },
      ],
      3: [
        { x: 2530, speed: 96, hp: 4 + hardBonus },
        { x: 2665, speed: 100, hp: 3 + hardBonus },
        { x: 2795, speed: 104, hp: 4 },
        { x: 2915, speed: 106, hp: 4 + hardBonus },
        { x: 3020, speed: 108, hp: 3 + hardBonus },
      ],
    };

    const list = waveSpecs[wave] ?? waveSpecs[1];
    list.forEach((spec, idx) => {
      const hp = spec.hp;
      this.guards.push({
        id: `s5_t${wave}_${idx + 1}`,
        x: spec.x,
        y: 600,
        minX: 1550,
        maxX: this.act.worldWidth,
        speed: spec.speed * this.difficulty.guardSpeedScale * speedScale,
        visionRange: 260,
        dir: -1,
        kind: 'soldier',
        hp,
        maxHp: hp,
        hasShield: false,
        isShooter: false,
        isMgGunner: false,
        isEscort: false,
        keyGateId: undefined,
        keyStolen: false,
        alerted: true,
        chasing: true,
        stunTimer: 0,
        hurtFlash: 0,
        attackWindup: 0,
        attackCooldown: 0.4,
        aimTimer: 0,
        aimTargetX: 1600,
        aimTargetY: 554,
        shootCooldown: 1,
        pauseTimer: 0,
        glancedBack: false,
        investigateX: null,
        investigateTimer: 0,
        whistleCooldown: 0,
        defeated: false,
        walkPhase: idx * 1.1,
        moving: true,
        moveSpeed: spec.speed,
        offDuty: true,
        fleeing: false,
        fledOffscreen: false,
      });
    });

    chiptune.playSfx('alert');
    this.addCallout(
      Math.max(1760, Math.min(2340, this.px + PLAYER_W / 2)),
      505,
      `¡Tanda ${wave}/3 frente a La Catalana!`,
      '#e09f3e',
      2.2
    );
    this.emitHud();
  }

  private handleAct5DoorBreach(g: RuntimeGuard): void {
    if (g.defeated) return;
    g.defeated = true;
    g.fledOffscreen = true;
    this.act5Breaches += 1;
    this.triggerShake(7, 0.24);
    chiptune.playSfx(this.act5Breaches >= 3 ? 'hurt' : 'alert');
    this.spawnDust(1590, 596, 8);

    if (this.act5Breaches >= 3) {
      this.addCallout(1600, 498, '¡Forzaron la puerta de La Catalana!', '#e64646', 2.2);
      this.emitHud();
      this.shakeTimer = 0;
      this.shakePower = 0;
      this.hitstopTimer = 0;
      this.ended = true;
      this.clearHeldInputs();
      this.callbacks.onGameOver();
    } else {
      this.addCallout(
        1600,
        498,
        `¡Un soldado cruzó el portón! (${this.act5Breaches}/3)`,
        '#e64646',
        2.2
      );
      this.emitHud();
    }
  }

  private clampAllyX(a: RuntimeAlly, nextX: number): number {
    let minAllowed = a.minX;
    let maxAllowed = a.maxX;
    for (const gate of this.gates) {
      if (gate.open) continue;
      if (a.x < gate.x) {
        maxAllowed = Math.min(maxAllowed, gate.x - 18);
      } else {
        minAllowed = Math.max(minAllowed, gate.x + gate.w + 18);
      }
    }
    // Respetar obstáculos sólidos (fardos de lana, carros, cajones) para no atravesarlos ni atascarse
    for (const p of this.act.platforms) {
      if (p.oneWay || p.kind === 'ground' || p.kind === 'ice') continue;
      if (this.act.id === 4 && a.id.startsWith('w4_rez') && p.kind === 'barricade') continue;
      if (a.y > p.y + 6 && a.y - 54 < p.y + p.h) {
        const pCenter = p.x + p.w * 0.5;
        if (a.x < pCenter) {
          maxAllowed = Math.min(maxAllowed, p.x - 16);
        } else {
          minAllowed = Math.max(minAllowed, p.x + p.w + 16);
        }
      }
    }
    // Respetar alambrados y zanjones secos para que ningún aliado camine sobre ellos
    for (const h of this.act.hazards ?? []) {
      if (h.kind !== 'barbed_wire' && h.kind !== 'dry_gully') continue;
      if (h.y + h.h < 580 || h.y >= 605) continue;
      if (Math.abs(a.y - 600) < 20) {
        const hCenter = h.x + h.w * 0.5;
        if (a.x < hCenter) {
          maxAllowed = Math.min(maxAllowed, h.x - 16);
        } else {
          minAllowed = Math.max(minAllowed, h.x + h.w + 16);
        }
      }
    }
    if (minAllowed > maxAllowed) return a.x;
    return Math.max(minAllowed, Math.min(maxAllowed, nextX));
  }

  private computeAllyThrowVelocity(
    startX: number,
    startY: number,
    targetX: number,
    targetY: number,
    allyFootY: number
  ): { vx: number; vy: number } | null {
    const dx = targetX - startX;
    const dy = targetY - startY;
    const absDx = Math.abs(dx);
    if (absDx < 24) return null;

    const g = GRAVITY * 0.65;
    const spanMin = Math.min(startX, targetX);
    const spanMax = Math.max(startX, targetX);

    // Recopilar obstáculos sólidos (fardos, carros, cajones) y portones cerrados entre aliado y enemigo
    const dir = dx >= 0 ? 1 : -1;
    const blockers: Array<{ x: number; y: number; w: number; h: number }> = [];
    for (const p of this.act.platforms) {
      if (p.oneWay || p.kind === 'ground' || p.kind === 'ice') continue;
      if (p.y >= allyFootY - 6) continue;
      // No arrojar si la mano de lanzamiento está dentro o pegada a la cara de un obstáculo sólido
      if (startX >= p.x - 4 && startX <= p.x + p.w + 4 && p.y <= startY + 12) return null;
      if (p.x + p.w > spanMin + 2 && p.x < spanMax - 2) {
        // Si el obstáculo es demasiado alto para superarlo en arco, no disparar a la nada
        if (p.y < allyFootY - 115) return null;
        // Si una caja/obstáculo está pegada justo delante de la cara del aliado, no arrojar
        const distToFrontEdge = dir > 0 ? p.x - startX : startX - (p.x + p.w);
        if (distToFrontEdge < 28 && p.y <= startY + 12) return null;
        blockers.push(p);
      }
    }
    for (const gate of this.gates) {
      if (gate.open) continue;
      if (gate.x + gate.w > spanMin && gate.x < spanMax) {
        return null;
      }
    }

    const baseFt = Math.max(0.28, absDx / 430);
    const testArc = (ft: number): { vx: number; vy: number } | null => {
      const vx = dx / ft;
      const vy = dy / ft - 0.5 * g * ft;
      // Evitar parábolas absurdamente altas fuera de pantalla
      const apexOffset = vy < 0 ? (vy * vy) / (2 * g) : 0;
      if (apexOffset > 240) return null;

      for (const b of blockers) {
        const sampleXs = [
          Math.max(spanMin + 1, b.x - 4),
          Math.min(spanMax - 1, b.x + b.w * 0.5),
          Math.min(spanMax - 1, b.x + b.w + 4),
        ];
        for (const sx of sampleXs) {
          const t = (sx - startX) / vx;
          if (t <= 0.001 || t >= ft - 0.001) continue;
          const sy = startY + vy * t + 0.5 * g * t * t;
          if (sy >= b.y - 10) {
            return null;
          }
        }
      }
      return { vx, vy };
    };

    if (blockers.length === 0) {
      return { vx: dx / baseFt, vy: dy / baseFt - 0.5 * g * baseFt };
    }

    // Probar tiro recto y, si un fardo/carro bloquea, elevar la parábola para pasar por encima
    for (const scale of [1.0, 1.32, 1.62, 1.92, 2.25, 2.6]) {
      const candidate = testArc(baseFt * scale);
      if (candidate) return candidate;
    }
    return null;
  }

  private updateCivilians(dt: number): void {
    if (this.civilians.length === 0) return;
    const panic = this.act.id === 2 && this.manhuntActive;

    for (const c of this.civilians) {
      const prevX = c.x;
      c.moving = false;
      c.moveSpeed = 0;

      if (panic) {
        const diff = c.safeX - c.x;
        if (Math.abs(diff) > 8) {
          c.crouching = false;
          c.dir = diff >= 0 ? 1 : -1;
          c.x += c.dir * c.speed * 2.1 * dt;
        } else {
          c.x = c.safeX;
          c.crouching = true;
        }
      } else {
        c.crouching = false;
        if (c.pauseTimer > 0) {
          c.pauseTimer = Math.max(0, c.pauseTimer - dt);
        } else {
          c.x += c.dir * c.speed * dt;
          if (c.x <= c.minX) {
            c.x = c.minX;
            c.dir = 1;
            c.pauseTimer = c.kind === 'newsboy' || c.kind === 'coachman' ? 2.4 + Math.random() * 1.4 : 1.3 + Math.random() * 1.1;
          } else if (c.x >= c.maxX) {
            c.x = c.maxX;
            c.dir = -1;
            c.pauseTimer = c.kind === 'newsboy' || c.kind === 'coachman' ? 2.4 + Math.random() * 1.4 : 1.3 + Math.random() * 1.1;
          }
        }
      }

      const moved = Math.abs(c.x - prevX);
      if (moved > 0.05) {
        c.moving = true;
        c.moveSpeed = moved / Math.max(dt, 0.0001);
        c.walkPhase += moved / 13;
      }
    }
  }

  private updateAllies(dt: number): void {
    const activeCavalry =
      this.act.id === 1
        ? this.cavalry.filter((c) => c.state === 'telegraph' || c.state === 'charge')
        : [];

    for (let idx = this.allies.length - 1; idx >= 0; idx--) {
      const a = this.allies[idx];
      const prevX = a.x;
      a.moving = false;
      a.moveSpeed = 0;
      if (a.throwAnim > 0) a.throwAnim = Math.max(0, a.throwAnim - dt);
      if (a.throwCooldown > 0) a.throwCooldown = Math.max(0, a.throwCooldown - dt);
      if (a.meleeAnim > 0) a.meleeAnim = Math.max(0, a.meleeAnim - dt);
      if (a.meleeCooldown > 0) a.meleeCooldown = Math.max(0, a.meleeCooldown - dt);
      if (a.overwhelmedTimer > 0) a.overwhelmedTimer = Math.max(0, a.overwhelmedTimer - dt);

      if (a.dispersing) {
        a.dir = -1;
        const step = 135 * dt;
        a.x -= step;
        a.moving = true;
        a.moveSpeed = 135;
        a.walkPhase += step / 13.5;
        if (a.x <= 1980 || a.x < this.camX - 40) {
          this.allies.splice(idx, 1);
        }
        continue;
      }

      a.ducking = activeCavalry.some((c) => {
        const laneMin = Math.min(c.startX, c.endX) - 180;
        const laneMax = Math.max(c.startX, c.endX) + 180;
        return a.x >= laneMin && a.x <= laneMax && Math.abs(a.y - c.laneY) < 90;
      });

      if (!a.rallied) {
        // Los aliados sin reagrupar permanecen quietos en su puesto; nunca son empujados ni arrastrados
        a.moving = false;
        a.moveSpeed = 0;
        a.dir = this.px + PLAYER_W / 2 >= a.x ? 1 : -1;
        continue;
      }

      if (a.ducking) {
        continue;
      }

      if (a.kind === 'banner') {
        const nextX = a.x + a.dir * 38 * dt;
        // Evitar que los portadores de bandera pasivos caminen cerca o entre enemigos activos
        const unsafeNearGuard = this.guards.some(
          (g) =>
            !g.defeated &&
            this.isSameGateSection(a.x, g.x) &&
            Math.abs(g.y - a.y) < 120 &&
            Math.abs(g.x - nextX) < 145 &&
            Math.abs(g.x - nextX) < Math.abs(g.x - a.x)
        );
        if (unsafeNearGuard) {
          a.dir = (-a.dir as 1 | -1);
        } else {
          const clampedX = this.clampAllyX(a, nextX);
          a.x = clampedX;
          if (clampedX <= a.minX) {
            a.x = a.minX;
            a.dir = 1;
          } else if (clampedX >= a.maxX) {
            a.x = a.maxX;
            a.dir = -1;
          } else if (Math.abs(clampedX - prevX) < 0.01) {
            a.dir = (-a.dir as 1 | -1);
          }
        }
      } else if (this.act.id === 5) {
        // En La Catalana, las 4 compañeras brindan apoyo y contención dentro del patio/portón sin ganar la pelea solas
        const frontline = this.act5DefenseMode === 'frontline';
        const homeSlots = frontline ? [1845, 1925, 2005, 2085] : [1730, 1825, 1920, 2015];
        const homeX = homeSlots[idx] ?? 1860;
        const diffHome = homeX - a.x;
        if (Math.abs(diffHome) > 8) {
          const stepDir = (diffHome > 0 ? 1 : -1) as 1 | -1;
          const candidateX = this.clampAllyX(a, a.x + stepDir * 112 * dt);
          a.dir = stepDir;
          if (Math.abs(candidateX - a.x) > 0.05) {
            a.x = candidateX;
          }
        } else {
          let targetGuard: RuntimeGuard | null = null;
          let bestDist = 640;
          let meleeTarget: RuntimeGuard | null = null;
          let bestMeleeDist = frontline ? 64 : 54;
          let pressingCount = 0;
          for (const g of this.guards) {
            if (g.defeated || !g.offDuty || g.x < 1560) continue;
            const dist = Math.abs(g.x - a.x);
            if (dist < bestDist) {
              bestDist = dist;
              targetGuard = g;
            }
            if (dist < bestMeleeDist) {
              bestMeleeDist = dist;
              meleeTarget = g;
            }
            if (g.stunTimer <= 0 && dist <= 78) {
              pressingCount += 1;
            }
          }

          a.dir = targetGuard ? (targetGuard.x >= a.x ? 1 : -1) : 1;

          // Si 2 o más soldados presionan juntos, desbordan brevemente a la compañera en guardia
          if (pressingCount >= 2 && a.overwhelmedTimer <= 0) {
            a.overwhelmedTimer = frontline ? 1.25 : 1.65;
            a.meleeCooldown = Math.max(a.meleeCooldown, a.overwhelmedTimer + 0.3);
            a.throwCooldown = Math.max(a.throwCooldown, a.overwhelmedTimer + 0.3);
          }

          if (a.overwhelmedTimer <= 0) {
            if (meleeTarget && a.meleeCooldown <= 0) {
              a.dir = meleeTarget.x >= a.x ? 1 : -1;
              a.meleeAnim = 0.28;
              a.meleeCooldown = frontline ? 1.8 : 2.15;
              chiptune.playSfx('melee', 0.72);
              this.hitGuard(
                meleeTarget,
                1,
                1,
                frontline,
                frontline ? 0.9 : 0.55,
                true,
                true
              );
            } else if (
              targetGuard &&
              !targetGuard.defeated &&
              bestDist >= 54 &&
              bestDist <= 420 &&
              a.throwCooldown <= 0
            ) {
              const startX = a.x + a.dir * 10;
              const startY = a.y - 40;
              const throwVel = this.computeAllyThrowVelocity(
                startX,
                startY,
                targetGuard.x,
                targetGuard.y - 36,
                a.y
              );
              if (throwVel) {
                a.throwCooldown = (frontline ? 2.2 : 2.4) + Math.random() * 0.55;
                a.throwAnim = 0.25;
                this.thrownStones.push({
                  x: startX,
                  y: startY,
                  vx: throwVel.vx,
                  vy: throwVel.vy,
                  rot: 0,
                  fromAlly: true,
                  active: true,
                });
                chiptune.playSfx('stone_throw');
              } else {
                a.throwCooldown = 0.45;
              }
            }
          }
        }
      } else {
        let targetGuard: RuntimeGuard | null = null;
        let bestDist = 480;
        for (const g of this.guards) {
          if (g.defeated) continue;
          if (!this.isSameGateSection(a.x, g.x)) continue;
          const dist = Math.abs(g.x - a.x);
          if (dist < bestDist && Math.abs(g.y - a.y) < 160) {
            bestDist = dist;
            targetGuard = g;
          }
        }

        if (targetGuard) {
          const faceDir = (targetGuard.x >= a.x ? 1 : -1) as 1 | -1;
          a.dir = faceDir;
          const minKeepDist = 86;
          const maxKeepDist = 165;
          if (bestDist > maxKeepDist) {
            const candidateX = this.clampAllyX(a, a.x + faceDir * 96 * dt);
            if (Math.abs(candidateX - a.x) > 0.05) {
              a.x = candidateX;
            }
          } else if (bestDist < minKeepDist) {
            const candidateX = this.clampAllyX(a, a.x - faceDir * 82 * dt);
            if (Math.abs(candidateX - a.x) > 0.05) {
              a.x = candidateX;
            }
          }
          if (!targetGuard.defeated && bestDist >= 32 && bestDist <= 360 && a.throwCooldown <= 0) {
            const startX = a.x + faceDir * 10;
            const startY = a.y - 40;
            const throwVel = this.computeAllyThrowVelocity(
              startX,
              startY,
              targetGuard.x,
              targetGuard.y - 36,
              a.y
            );
            if (throwVel) {
              a.throwCooldown = (2.15 + Math.random() * 0.85) * this.allyFireRateScale;
              a.throwAnim = 0.25;
              this.thrownStones.push({
                x: startX,
                y: startY,
                vx: throwVel.vx,
                vy: throwVel.vy,
                rot: 0,
                fromAlly: true,
                active: true,
              });
              chiptune.playSfx('stone_throw');
            } else {
              a.throwCooldown = 0.45;
            }
          }
        } else {
          const playerDist = this.px - a.x;
          const isAct4Fugitive = this.act.id === 4 && a.id.startsWith('w4_rez');
          const maxFollowDist = isAct4Fugitive
            ? this.px < 4300
              ? 1850
              : 420
            : 420;
          if (
            Math.abs(playerDist) > 65 &&
            Math.abs(playerDist) < maxFollowDist &&
            this.isSameGateSection(a.x, this.px + PLAYER_W / 2)
          ) {
            const desiredDir = (playerDist > 0 ? 1 : -1) as 1 | -1;
            const followSpeed =
              isAct4Fugitive && Math.abs(playerDist) > 220 ? 115 : 72;
            const candidateX = this.clampAllyX(a, a.x + desiredDir * followSpeed * dt);
            a.dir = desiredDir;
            if (Math.abs(candidateX - a.x) > 0.05) {
              a.x = candidateX;
            }
          }
        }
      }

      if (this.act.id === 4 && a.id.startsWith('w4_rez')) {
        let supportY = 600;
        for (const p of this.act.platforms) {
          if (p.kind !== 'barricade') continue;
          if (a.x >= p.x - 10 && a.x <= p.x + p.w + 10) {
            supportY = Math.min(supportY, p.y);
          }
        }
        if (Math.abs(a.y - supportY) > 1) {
          const stepY = 340 * dt;
          if (a.y < supportY) a.y = Math.min(supportY, a.y + stepY);
          else a.y = Math.max(supportY, a.y - stepY);
        } else {
          a.y = supportY;
        }
      }

      const deltaX = a.x - prevX;
      const moved = Math.abs(deltaX);
      if (moved > 0.05) {
        // Garantizar que ningún aliado camine hacia atrás mirando al lado contrario (sin moonwalk)
        a.dir = deltaX >= 0 ? 1 : -1;
        a.moving = true;
        a.moveSpeed = moved / Math.max(dt, 0.0001);
        a.walkPhase += moved / 13.5;
      }
    }
  }

  private findSupportingOneWay(): Platform | null {
    if (this.horse?.mounted) return null;
    const h = this.currentHeight();
    const footY = this.py + h;
    for (const p of this.act.platforms) {
      if (!p.oneWay) continue;
      if (this.px + PLAYER_W > p.x + 2 && this.px < p.x + p.w - 2) {
        if (Math.abs(footY - p.y) <= 4) return p;
      }
    }
    return null;
  }

  private resolveHorizontalCollisions(_prevX: number): void {
    const h = this.currentHeight();
    const mounted = Boolean(this.horse?.mounted);
    for (const p of this.act.platforms) {
      if (p.oneWay) continue;
      if (mounted && p.propStyle === 'tranquera' && (this.horse!.stumbledBarricadeCooldowns[p.id] ?? 0) > 0) {
        continue;
      }
      if (
        this.px + PLAYER_W > p.x &&
        this.px < p.x + p.w &&
        this.py + h > p.y + 4 &&
        this.py < p.y + p.h
      ) {
        const impactVx = this.vx;
        if (mounted && p.propStyle === 'tranquera') {
          // Al chocar una tranquera sin saltar, el caballo tropieza ~0.7s perdiendo impulso sin quedar trabado
          const dir = (Math.sign(impactVx) || this.facing) as 1 | -1;
          this.horse!.stumbledBarricadeCooldowns[p.id] = 1.05;
          this.horse!.stumbleTimer = 0.72;
          this.horse!.pitch = 0.24;
          this.vx = dir * Math.min(Math.max(Math.abs(impactVx) * 0.36, 125), 165);
          this.vy = Math.min(this.vy, -130);
          this.grounded = false;
          this.spawnDust(p.x + p.w / 2, p.y + p.h, 8);
          chiptune.playSfx('step_wood', 0.9);
          this.triggerShake(4.2, 0.16);
          this.addCallout(p.x + p.w / 2, p.y - 26, '¡Tropiezo! (-impulso)', '#e09f3e');
          continue;
        }
        if (this.vx > 0) {
          this.px = p.x - PLAYER_W;
          this.vx = 0;
        } else if (this.vx < 0) {
          this.px = p.x + p.w;
          this.vx = 0;
        }
        if (Math.abs(impactVx) > 135 && this.obstacleBumpCooldown <= 0) {
          this.obstacleBumpCooldown = 0.22;
          const contactX = impactVx > 0 ? p.x : p.x + p.w;
          const normal: 1 | -1 = impactVx > 0 ? -1 : 1;
          this.spawnImpactSparks(
            contactX,
            this.py + h * 0.52,
            normal,
            6,
            p.kind === 'roof' || p.kind === 'ledge' ? 'metal' : 'stone'
          );
        }
      }
    }

    for (const g of this.gates) {
      if (g.open) continue;
      if (
        this.px + PLAYER_W > g.x &&
        this.px < g.x + g.w &&
        this.py + h > g.y &&
        this.py < g.y + g.h
      ) {
        const impactVx = this.vx;
        if (this.vx > 0) {
          this.px = g.x - PLAYER_W;
          this.vx = 0;
        } else if (this.vx < 0) {
          this.px = g.x + g.w;
          this.vx = 0;
        }
        if (Math.abs(impactVx) > 95 && this.obstacleBumpCooldown <= 0) {
          this.obstacleBumpCooldown = 0.2;
          const contactX = impactVx > 0 ? g.x : g.x + g.w;
          const normal: 1 | -1 = impactVx > 0 ? -1 : 1;
          if (this.act.id === 4 && g.id === 'gate4_reten') {
            this.spawnDust(contactX, this.py + h * 0.65, 5);
            chiptune.playSfx('step_wood', 0.7);
            if (mounted) {
              this.obstacleBumpCooldown = 0.9;
              this.addCallout(
                g.x + g.w / 2,
                g.y - 12,
                'Retén fronterizo · Desmontá [E] para cruzar a pie',
                '#e09f3e',
                2.2
              );
            }
          } else {
            this.spawnImpactSparks(contactX, this.py + h * 0.45, normal, 8, 'metal');
            chiptune.playSfx('step_metal', 0.5);
          }
        }
      }
    }

    if (this.act.id === 3 && !this.act3RetreatSignaled && this.px + PLAYER_W > 5560) {
      this.px = 5560 - PLAYER_W;
      this.vx = 0;
      if (this.obstacleBumpCooldown <= 0) {
        this.obstacleBumpCooldown = 0.9;
        chiptune.playSfx('locked', 0.5);
        this.addCallout(
          5500,
          this.py - 20,
          !this.act3MgCleared
            ? 'Silencia la ametralladora del tren para abrir paso'
            : 'Avisa al compañero [E] junto a los coirones',
          '#e09f3e',
          1.6
        );
      }
    }
  }

  private resolveVerticalCollisions(prevY: number): void {
    const h = this.currentHeight();
    const isMounted = Boolean(this.horse?.mounted);
    for (const p of this.act.platforms) {
      if (this.px + PLAYER_W <= p.x + 2 || this.px >= p.x + p.w - 2) continue;
      if (p.oneWay) {
        // El caballo no puede aterrizar ni pararse sobre techos de galpones o cornisas
        if (isMounted || this.dropThroughTimer > 0) continue;
        if (this.vy >= 0 && prevY + h <= p.y + 8 && this.py + h >= p.y) {
          this.py = p.y - h;
          this.vy = 0;
          this.grounded = true;
          this.currentSurface = p.kind;
        }
      } else if (isMounted && p.kind !== 'ground') {
        // Montado, el caballo solo pisa el suelo: deslizar suavemente si cae sobre tranquera, carro, cajón o fardo
        if (this.vy >= 0 && prevY + h <= p.y + 16 && this.py + h >= p.y) {
          const cx = this.px + PLAYER_W / 2;
          const pcx = p.x + p.w / 2;
          let slideDir: 1 | -1;
          if (Math.abs(this.vx) > 65) {
            const passedForward =
              (this.vx > 0 && cx > p.x + p.w * 0.32) ||
              (this.vx < 0 && cx < p.x + p.w * 0.68);
            slideDir = passedForward ? (this.vx > 0 ? 1 : -1) : cx >= pcx ? 1 : -1;
          } else {
            slideDir = cx >= pcx ? 1 : -1;
          }
          const targetX = slideDir > 0 ? p.x + p.w + 1 : p.x - PLAYER_W - 1;
          const dist = Math.abs(targetX - this.px);
          const step = Math.min(dist, Math.max(9.5, Math.abs(this.vx) * 0.025 + 8));
          const minWorldX = 18;
          const maxWorldX = this.act.worldWidth - PLAYER_W - 18;
          this.px = Math.max(minWorldX, Math.min(maxWorldX, this.px + slideDir * step));
          this.py = p.y - h;
          this.vy = Math.max(85, this.vy * 0.45);
          if (slideDir > 0) {
            this.vx = Math.max(this.vx, 155);
          } else {
            this.vx = Math.min(this.vx, -155);
          }
          this.grounded = false;
        }
      } else {
        if (this.vy >= 0 && prevY + h <= p.y + 10 && this.py + h >= p.y) {
          this.py = p.y - h;
          this.vy = 0;
          this.grounded = true;
          this.currentSurface = p.kind;
        } else if (this.vy < 0 && prevY >= p.y + p.h - 10 && this.py <= p.y + p.h) {
          if (this.vy < -170) {
            this.spawnImpactSparks(this.px + PLAYER_W / 2, p.y + p.h, 1, 5, 'stone');
          }
          this.py = p.y + p.h;
          this.vy = 0;
        }
      }
    }
  }

  private tryGrabLedge(): void {
    if (this.horse?.mounted) return;
    const handY = this.py + 8;
    for (const p of this.act.platforms) {
      if (!p.grabbable) continue;
      if (Math.abs(handY - p.y) > 16) continue;

      if (
        this.facing === 1 &&
        (this.held.right || this.vx >= 0) &&
        Math.abs(this.px + PLAYER_W - p.x) <= 16
      ) {
        this.moveState = 'hang';
        this.hangTarget = { x: p.x - PLAYER_W + 4, y: p.y + 4, side: 'left', plat: p };
        this.px = p.x - PLAYER_W + 4;
        this.py = p.y + 4;
        this.vx = 0;
        this.vy = 0;
        chiptune.playSfx('ledge');
        return;
      }

      if (
        this.facing === -1 &&
        (this.held.left || this.vx <= 0) &&
        Math.abs(this.px - (p.x + p.w)) <= 16
      ) {
        this.moveState = 'hang';
        this.hangTarget = { x: p.x + p.w - 4, y: p.y + 4, side: 'right', plat: p };
        this.px = p.x + p.w - 4;
        this.py = p.y + 4;
        this.vx = 0;
        this.vy = 0;
        chiptune.playSfx('ledge');
        return;
      }
    }
  }

  private isInShadowZone(): boolean {
    const cx = this.px + PLAYER_W / 2;
    const cy = this.py + this.currentHeight() / 2;
    for (const s of this.act.shadows) {
      if (cx >= s.x && cx <= s.x + s.w && cy >= s.y && cy <= s.y + s.h) {
        return true;
      }
    }
    return false;
  }

  private isSameGateSection(x1: number, x2: number): boolean {
    const minX = Math.min(x1, x2);
    const maxX = Math.max(x1, x2);
    for (const gate of this.gates) {
      if (!gate.open && gate.x >= minX && gate.x <= maxX) {
        return false;
      }
    }
    return true;
  }

  private getSafeGroundX(x: number, y = 600): number {
    if (y < 590) return x;
    let safeX = x;
    for (const p of this.act.platforms) {
      if (p.oneWay || p.kind === 'ground' || p.kind === 'dock') continue;
      if (p.y + p.h < 580 || p.y >= 600) continue;
      const pad = 22;
      if (safeX >= p.x - pad && safeX <= p.x + p.w + pad) {
        const leftCandidate = p.x - pad;
        const rightCandidate = p.x + p.w + pad;
        const distLeft = Math.abs(safeX - leftCandidate);
        const distRight = Math.abs(rightCandidate - safeX);
        const leftSameSection = this.isSameGateSection(x, leftCandidate);
        const rightSameSection = this.isSameGateSection(x, rightCandidate);
        if (leftSameSection && (!rightSameSection || distLeft <= distRight)) {
          safeX = leftCandidate;
        } else if (rightSameSection) {
          safeX = rightCandidate;
        }
      }
    }
    return safeX;
  }

  private getGuardBounds(g: RuntimeGuard, widePursuit: boolean): [number, number] {
    if (this.act.id === 5 && g.offDuty) {
      return [1540, this.act.worldWidth + 60];
    }
    if (g.y < 590) {
      return [g.minX, g.maxX];
    }
    let minB = widePursuit ? 40 : Math.max(40, g.minX - 110);
    let maxB = widePursuit
      ? this.act.worldWidth - 60
      : Math.min(this.act.worldWidth - 40, g.maxX + 110);

    for (const gate of this.gates) {
      if (gate.open) continue;
      if (g.x < gate.x) {
        maxB = Math.min(maxB, gate.x - 18);
      } else {
        minB = Math.max(minB, gate.x + gate.w + 18);
      }
    }

    for (const p of this.act.platforms) {
      if (p.oneWay || p.kind === 'ground' || p.kind === 'dock') continue;
      if (p.y + p.h < 580 || p.y >= 600) continue;
      if (g.x <= p.x) {
        maxB = Math.min(maxB, p.x - 18);
      } else if (g.x >= p.x + p.w) {
        minB = Math.max(minB, p.x + p.w + 18);
      } else {
        const distLeft = g.x - p.x;
        const distRight = p.x + p.w - g.x;
        if (distLeft <= distRight) {
          maxB = Math.min(maxB, p.x - 18);
        } else {
          minB = Math.max(minB, p.x + p.w + 18);
        }
      }
    }

    // Los guardias a pie no atraviesan alambres de púas ni zanjones secos
    for (const h of this.act.hazards ?? []) {
      if (h.kind !== 'barbed_wire' && h.kind !== 'dry_gully') continue;
      if (h.y + h.h < 580 || h.y >= 605) continue;
      if (g.x <= h.x) {
        maxB = Math.min(maxB, h.x - 18);
      } else if (g.x >= h.x + h.w) {
        minB = Math.max(minB, h.x + h.w + 18);
      } else {
        const distLeft = g.x - h.x;
        const distRight = h.x + h.w - g.x;
        if (distLeft <= distRight) {
          maxB = Math.min(maxB, h.x - 18);
        } else {
          minB = Math.max(minB, h.x + h.w + 18);
        }
      }
    }

    if (minB > maxB) {
      return [g.x, g.x];
    }
    return [minB, maxB];
  }

  private moveGuardStep(
    g: RuntimeGuard,
    desiredX: number,
    boundMin: number,
    boundMax: number,
    maxStep: number
  ): void {
    const targetX = Math.max(boundMin, Math.min(boundMax, desiredX));
    const delta = targetX - g.x;
    if (Math.abs(delta) <= maxStep) {
      g.x = targetX;
    } else {
      g.x += Math.sign(delta) * maxStep;
    }
  }

  private surgePursuersBehindPlayer(): void {
    const viewLeft = Math.max(120, Math.min(this.camX - 40, this.px - 360));
    let slot = 0;
    for (const g of this.guards) {
      if (g.defeated || g.y < 590) continue;
      if (g.x < this.px - 620) {
        const targetX = this.getSafeGroundX(Math.max(120, viewLeft - slot * 82), g.y);
        if (this.isSameGateSection(targetX, this.px + PLAYER_W / 2)) {
          g.x = targetX;
          g.dir = 1;
          slot += 1;
        }
      }
    }
  }

  private triggerWhistleAlert(sourceGuard: RuntimeGuard, targetX: number): void {
    sourceGuard.whistleCooldown = 7.0;
    chiptune.playSfx('whistle');
    this.addCallout(sourceGuard.x, sourceGuard.y - 84, '¡Silbato policial!', '#e64646');
    for (const other of this.guards) {
      if (other.id === sourceGuard.id || other.defeated || other.stunTimer > 0) continue;
      if (!this.isSameGateSection(other.x, sourceGuard.x)) continue;
      if (Math.abs(other.x - sourceGuard.x) <= 440) {
        other.alerted = true;
        other.investigateX = targetX;
        other.investigateTimer = 3.5;
        other.dir = targetX >= other.x ? 1 : -1;
        other.pauseTimer = 0;
      }
    }
  }

  private getGuardAimMetrics(
    g: RuntimeGuard,
    targetX: number,
    targetY: number
  ): { pitch: number; muzzleX: number; muzzleY: number } {
    const shoulderY = g.y - 49;
    const dx = Math.max(24, Math.abs(targetX - g.x));
    const dy = targetY - shoulderY;
    const pitch = Math.max(-1.08, Math.min(0.62, Math.atan2(dy, dx)));
    const muzzleX = g.x + g.dir * (4 + Math.cos(pitch) * 26);
    const muzzleY = shoulderY + Math.sin(pitch) * 26;
    return { pitch, muzzleX, muzzleY };
  }

  private updateGuards(dt: number): void {
    const pCenterX = this.px + PLAYER_W / 2;
    const pFootY = this.py + this.currentHeight();
    const manhunt = this.act.id === 2 && this.manhuntActive;
    const widePursuit = manhunt;

    const viewW = this.getViewWidth();
    for (const g of this.guards) {
      g.moving = false;
      g.moveSpeed = 0;
      if (g.fleeing) {
        if (!g.fledOffscreen) {
          g.dir = 1;
          const step = 295 * dt;
          g.x += step;
          g.moving = true;
          g.moveSpeed = 295;
          g.walkPhase += step / 13.5;
          if (
            (g.x > this.camX + viewW + 90 && g.x > this.px + 220) ||
            g.x >= this.act.worldWidth + 60
          ) {
            g.fledOffscreen = true;
          }
        }
        continue;
      }
      if (g.defeated) continue;
      if (g.hurtFlash > 0) g.hurtFlash = Math.max(0, g.hurtFlash - dt * 4);
      if (g.attackCooldown > 0) g.attackCooldown = Math.max(0, g.attackCooldown - dt);
      if (g.shootCooldown > 0) g.shootCooldown = Math.max(0, g.shootCooldown - dt);
      if (g.whistleCooldown > 0) g.whistleCooldown = Math.max(0, g.whistleCooldown - dt);
      if (g.investigateTimer > 0) g.investigateTimer = Math.max(0, g.investigateTimer - dt);

      if (g.stunTimer > 0) {
        g.stunTimer = Math.max(0, g.stunTimer - dt);
        g.aimTimer = 0;
        g.attackWindup = 0;
        continue;
      }

      if (this.act.id === 6 && g.id === 'g6_corner') {
        if (this.act6Phase === 'after_blast' || this.act6Phase === 'arrest') {
          continue;
        }
        // Vigilante de parada en la esquina derecha de Fitz Roy antes del estallido
        g.alerted = false;
        g.chasing = false;
        g.stunTimer = 0;
        const step = g.speed * dt;
        g.x += g.dir * step;
        if (g.x <= g.minX) {
          g.x = g.minX;
          g.dir = 1;
        } else if (g.x >= g.maxX) {
          g.x = g.maxX;
          g.dir = -1;
        }
        g.moving = true;
        g.moveSpeed = g.speed;
        g.walkPhase += step / 14;
        continue;
      }

      const prevX = g.x;
      const dxToPlayer = pCenterX - g.x;
      const pAimY = this.py + this.currentHeight() * 0.45;
      const sameElevation = Math.abs(pFootY - g.y) < 62;

      if (this.act.id === 5 && g.offDuty) {
        g.alerted = true;
        g.chasing = true;
        const barricadeUp = this.act5DefenseMode === 'barricade' && this.act5BarricadeHp > 0;
        const diffMeleeCd =
          this.difficulty.id === 'easy' ? 0.92 : this.difficulty.id === 'moderate' ? 0.74 : 0.56;
        const diffBarricadeCd =
          this.difficulty.id === 'easy' ? 1.15 : this.difficulty.id === 'moderate' ? 0.85 : 0.62;
        const diffMeleeWindup =
          this.difficulty.id === 'easy' ? 0.46 : this.difficulty.id === 'moderate' ? 0.38 : 0.31;
        const diffBarricadeWindup =
          this.difficulty.id === 'easy' ? 0.48 : this.difficulty.id === 'moderate' ? 0.4 : 0.33;
        if (g.x <= 1585) {
          this.handleAct5DoorBreach(g);
          continue;
        }
        if (g.attackWindup > 0) {
          g.dir = dxToPlayer >= 0 && (!barricadeUp || g.x < 2112) ? 1 : -1;
          g.attackWindup -= dt;
          if (g.attackWindup <= 0) {
            if (
              this.dodgeTimer <= 0 &&
              Math.abs(pCenterX - g.x) < 48 &&
              Math.abs(pFootY - g.y) < 54
            ) {
              this.damagePlayer(1, g.x);
            } else if (barricadeUp && g.x >= 2112 && g.x <= 2148) {
              this.damageAct5Barricade(1);
            }
            g.attackCooldown = barricadeUp && g.x >= 2112 ? diffBarricadeCd : diffMeleeCd;
          }
        } else if (Math.abs(dxToPlayer) < 46 && sameElevation && g.attackCooldown <= 0) {
          g.dir = dxToPlayer >= 0 ? 1 : -1;
          g.attackWindup = diffMeleeWindup;
        } else if (barricadeUp && g.x >= 2112) {
          g.dir = -1;
          if (g.x <= 2138) {
            g.x = Math.max(2126, g.x);
            if (g.attackCooldown <= 0) {
              g.attackWindup = diffBarricadeWindup;
            }
          } else {
            const step = g.speed * dt;
            g.x = Math.max(2126, g.x - step);
          }
        } else {
          g.dir = -1;
          const step = g.speed * dt;
          g.x = Math.max(1570, g.x - step);
        }
        const movedWave = Math.abs(g.x - prevX);
        if (movedWave > 0.05) {
          g.moving = true;
          g.moveSpeed = movedWave / Math.max(dt, 0.0001);
          g.walkPhase += movedWave / 14;
        }
        continue;
      }

      const verticalDiff = g.y - pFootY;
      const act3RoofExposed =
        this.act.id === 3 &&
        pCenterX >= 2550 &&
        pCenterX <= 5600 &&
        !this.crouching &&
        verticalDiff > 0 &&
        verticalDiff <= 190;
      const shooterElevationOk =
        sameElevation ||
        act3RoofExposed ||
        (g.chasing && ((verticalDiff > 0 && verticalDiff <= 380) || (verticalDiff < 0 && verticalDiff >= -220)));
      const inChaseRange = Math.abs(dxToPlayer) < g.visionRange + 95;
      const isGroundGuard = g.y >= 590;
      const [boundMin, boundMax] = this.getGuardBounds(g, widePursuit);
      const canSeeThroughCover = this.stealthState !== 'hidden' || this.coverCompromisedTimer > 0;

      const forceManhuntChase = manhunt && (isGroundGuard || g.chasing);
      const normalChase =
        g.chasing && canSeeThroughCover && (sameElevation || act3RoofExposed) && inChaseRange;

      const wasChasing = g.chasing;
      if (forceManhuntChase || normalChase) {
        g.chasing = true;
        g.alerted = true;
        g.investigateTimer = 0;
        g.investigateX = null;
        g.pauseTimer = 0;
        const aimLocked = g.aimTimer > 0 && g.aimTimer <= 0.22;
        g.dir = g.isMgGunner && dxToPlayer < 0 ? -1 : (aimLocked ? g.aimTargetX - g.x : dxToPlayer) >= 0 ? 1 : -1;

        if (!wasChasing && g.whistleCooldown <= 0 && !manhunt) {
          this.triggerWhistleAlert(g, pCenterX);
        }

        const sameSection = this.isSameGateSection(g.x, pCenterX);
        const minHorizAim = sameElevation ? 115 : act3RoofExposed ? 42 : 85;
        const maxDiagAim = manhunt ? 465 : 410;
        const diagDist = Math.hypot(dxToPlayer, pAimY - (g.y - 49));
        const canStartShot =
          sameSection &&
          shooterElevationOk &&
          Math.abs(dxToPlayer) >= minHorizAim &&
          diagDist <= maxDiagAim &&
          g.shootCooldown <= 0;
        const canContinueAim =
          g.aimTimer > 0 && sameSection && shooterElevationOk && diagDist <= maxDiagAim + 55;

        // Telegraphed firearm stance for ranged officers (supports elevated targets on balconies/scaffolds)
        if (g.isShooter && this.stealthState !== 'hidden' && (canContinueAim || canStartShot)) {
          if (g.aimTimer <= 0) {
            g.aimTimer = manhunt ? 0.85 : 0.95;
            g.aimTargetX = pCenterX;
            g.aimTargetY = pAimY;
            g.attackWindup = 0;
            chiptune.playSfx('aim_cue');
          } else {
            g.aimTimer -= dt;
            // Track until final 0.22s lock-on window so sudden jumps/dodges/crouches can evade fairly
            if (g.aimTimer > 0.22) {
              g.aimTargetX = pCenterX;
              g.aimTargetY = pAimY;
            }
            if (g.aimTimer <= 0) {
              g.aimTimer = 0;
              g.shootCooldown = manhunt ? 2.55 : 3.1;
              const aimX = g.aimTargetX;
              const aimY = g.aimTargetY;
              const { muzzleX, muzzleY } = this.getGuardAimMetrics(g, aimX, aimY);
              const bdx = aimX - muzzleX;
              const bdy = aimY - muzzleY;
              const len = Math.max(1, Math.hypot(bdx, bdy));
              const bulletSpeed = 640;
              this.bullets.push({
                x: muzzleX,
                y: muzzleY,
                vx: (bdx / len) * bulletSpeed,
                vy: (bdy / len) * bulletSpeed,
                active: true,
              });
              this.spawnImpactSparks(muzzleX, muzzleY, g.dir, 6, 'parry');
              chiptune.playSfx('gunshot');
            }
          }
        } else {
          g.aimTimer = 0;
          if (g.attackWindup > 0) {
            g.attackWindup -= dt;
            if (g.attackWindup <= 0) {
              if (
                this.stealthState !== 'hidden' &&
                Math.abs(pCenterX - g.x) < 44 &&
                Math.abs(pFootY - g.y) < 52
              ) {
                this.damagePlayer(1, g.x);
              }
              g.attackCooldown = widePursuit ? 0.68 : 0.85;
            }
          } else if (g.isMgGunner) {
            // El artillero permanece emplazado detrás del trípode de la ametralladora mirando al oeste
            if (dxToPlayer > 0 && Math.abs(dxToPlayer) < 95 && sameElevation) {
              g.dir = 1;
            } else {
              g.dir = -1;
            }
          } else if (
            this.stealthState !== 'hidden' &&
            Math.abs(dxToPlayer) < 40 &&
            sameElevation &&
            g.attackCooldown <= 0
          ) {
            g.attackWindup = widePursuit ? 0.31 : 0.38;
          } else if (g.isShooter && !sameElevation && Math.abs(dxToPlayer) < (this.act.id === 3 ? 65 : 105)) {
            // Step outward from directly under a balcony/scaffold to secure an upward firing angle
            const preferOutward = dxToPlayer >= 0 ? -1 : 1;
            const canGoPrefer =
              preferOutward < 0 ? g.x > boundMin + 14 : g.x < boundMax - 14;
            const stepDir = canGoPrefer ? preferOutward : (-preferOutward as 1 | -1);
            const speedMult = manhunt ? 1.32 : 1.18;
            const step = g.speed * speedMult * dt;
            g.dir = stepDir;
            this.moveGuardStep(g, g.x + stepDir * step, boundMin, boundMax, step);
          } else if (Math.abs(dxToPlayer) > 8) {
            const speedMult = manhunt ? 1.48 : 1.42;
            const step = g.speed * speedMult * dt;
            this.moveGuardStep(g, g.x + g.dir * step, boundMin, boundMax, step);
          }
        }
      } else {
        g.chasing = false;
        g.attackWindup = 0;
        g.aimTimer = 0;

        if (g.investigateTimer > 0 && g.investigateX !== null) {
          const targetX = Math.max(boundMin, Math.min(boundMax, g.investigateX));
          const diff = targetX - g.x;
          if (Math.abs(diff) > 12) {
            const step = g.speed * 0.78 * dt;
            g.dir = diff > 0 ? 1 : -1;
            this.moveGuardStep(g, g.x + g.dir * step, boundMin, boundMax, step);
          } else if (Math.floor(g.investigateTimer * 1.4) !== Math.floor((g.investigateTimer + dt) * 1.4)) {
            // Arrived at sound source — scan around briefly
            g.dir = (-g.dir as 1 | -1);
          }
        } else if (g.pauseTimer > 0) {
          // Endpoint look-around pause before reversing patrol
          g.pauseTimer = Math.max(0, g.pauseTimer - dt);
          if (!g.glancedBack && g.pauseTimer <= 0.6) {
            g.glancedBack = true;
            g.dir = (-g.dir as 1 | -1);
          }
          if (g.pauseTimer <= 0) {
            g.glancedBack = false;
            g.dir = g.x <= Math.max(boundMin, g.minX) + 4 ? 1 : -1;
          }
        } else {
          const patrolMin = Math.max(boundMin, g.minX);
          const patrolMax = Math.min(boundMax, g.maxX);
          const patrolSpeed = g.speed * 0.54;
          const step = patrolSpeed * dt;
          if (patrolMax - patrolMin < 6) {
            const mid = (patrolMin + patrolMax) * 0.5;
            if (Math.abs(mid - g.x) > 1) {
              g.dir = mid >= g.x ? 1 : -1;
              this.moveGuardStep(g, mid, boundMin, boundMax, step);
            }
          } else if (g.x < patrolMin) {
            // Regresar caminando suavemente a la zona de patrulla (sin teletransportarse)
            g.dir = 1;
            this.moveGuardStep(g, Math.min(patrolMin, g.x + step), boundMin, boundMax, step);
          } else if (g.x > patrolMax) {
            g.dir = -1;
            this.moveGuardStep(g, Math.max(patrolMax, g.x - step), boundMin, boundMax, step);
          } else {
            const nextX = g.x + g.dir * step;
            if (nextX <= patrolMin) {
              g.x = patrolMin;
              g.pauseTimer = 1.15 + Math.random() * 0.45;
              g.glancedBack = false;
            } else if (nextX >= patrolMax) {
              g.x = patrolMax;
              g.pauseTimer = 1.15 + Math.random() * 0.45;
              g.glancedBack = false;
            } else {
              g.x = nextX;
            }
          }
        }
      }

      const moved = Math.abs(g.x - prevX);
      if (moved > 0.05) {
        g.moving = true;
        g.moveSpeed = moved / Math.max(dt, 0.0001);
        g.walkPhase += moved / 14;
      }
    }
  }

  private updateCavalry(dt: number): void {
    const pCenterX = this.px + PLAYER_W / 2;
    const pFootY = this.py + this.currentHeight();

    for (const c of this.cavalry) {
      if (c.staggerTimer > 0) {
        c.staggerTimer = Math.max(0, c.staggerTimer - dt);
      }

      if (c.state === 'idle') {
        if (Math.abs(pCenterX - c.triggerX) < 340 || (pCenterX > c.triggerX && pCenterX < c.startX + 100)) {
          c.state = 'telegraph';
          c.timer = 0.95;
          c.x = c.startX;
          chiptune.playSfx('alert');
        }
      } else if (c.state === 'telegraph') {
        c.timer -= dt;
        if (Math.random() < 0.45) {
          this.particles.push({
            x: c.startX - c.dir * 20,
            y: c.laneY - 4,
            vx: (Math.random() - 0.5) * 40,
            vy: -25 - Math.random() * 35,
            life: 0.45,
            maxLife: 0.45,
            size: 4 + Math.random() * 4,
            color: '#a89278',
            gravity: 40,
          });
        }
        if (c.timer <= 0) {
          c.state = 'charge';
        }
      } else if (c.state === 'charge') {
        const effSpeed = c.staggerTimer > 0 ? c.speed * 0.55 : c.speed;
        c.x += c.dir * effSpeed * dt;
        c.gallopPhase += dt * 18;
        if (Math.random() < 0.6) {
          this.particles.push({
            x: c.x - c.dir * 18,
            y: c.laneY - 3,
            vx: -c.dir * (40 + Math.random() * 60),
            vy: -20 - Math.random() * 30,
            life: 0.4,
            maxLife: 0.4,
            size: 3.5,
            color: '#9c866d',
            gravity: 60,
          });
        }
        if (
          Math.abs(pCenterX - c.x) < 40 &&
          pFootY > c.laneY - 48 &&
          this.stealthState !== 'hidden'
        ) {
          this.damagePlayer(1, c.x);
        }

        // Built worker barricades physically halt charging cavalry in Act I
        let blockedByBarricade = false;
        for (const inter of this.interactables) {
          if (inter.kind !== 'barricade_build' || !this.activatedIds.has(inter.id)) continue;
          const bCenter = inter.x + inter.w / 2;
          if (Math.abs(c.x - bCenter) < inter.w / 2 + 28) {
            blockedByBarricade = true;
            c.staggerTimer = 2.2;
            c.state = 'cooldown';
            c.timer = c.cooldown + 2.4;
            this.spawnDust(bCenter, c.laneY - 12, 10);
            this.spawnImpactSparks(bCenter, c.laneY - 34, c.dir === -1 ? 1 : -1, 10, 'stone');
            chiptune.playSfx('step_wood', 0.95);
            this.triggerShake(5, 0.22);
            this.addCallout(bCenter, c.laneY - 82, '¡La barricada frena a la caballería!', '#e09f3e');
            break;
          }
        }
        if (blockedByBarricade) continue;

        const passedEnd = c.dir === -1 ? c.x <= c.endX : c.x >= c.endX;
        if (passedEnd) {
          c.state = 'cooldown';
          c.timer = c.cooldown;
        }
      } else if (c.state === 'cooldown') {
        c.timer -= dt;
        if (c.timer <= 0) {
          c.state = 'idle';
        }
      }
    }
  }

  private getMountedPatrolDiffConfig(): {
    baseSpeed: number;
    minGap: number;
    maxGap: number;
    aimDuration: number;
    shotMinInterval: number;
    shotMaxInterval: number;
  } {
    if (this.difficulty.id === 'easy') {
      return {
        baseSpeed: 318,
        minGap: 245,
        maxGap: 360,
        aimDuration: 1.5,
        shotMinInterval: 3.0,
        shotMaxInterval: 3.8,
      };
    }
    if (this.difficulty.id === 'moderate') {
      return {
        baseSpeed: 348,
        minGap: 225,
        maxGap: 345,
        aimDuration: 1.32,
        shotMinInterval: 2.35,
        shotMaxInterval: 3.05,
      };
    }
    return {
      baseSpeed: 380,
      minGap: 210,
      maxGap: 325,
      aimDuration: 1.2,
      shotMinInterval: 1.85,
      shotMaxInterval: 2.4,
    };
  }

  private updateMountedPatrols(dt: number): void {
    if ((this.act.id !== 2 && this.act.id !== 4) || this.mountedPatrols.length === 0) return;
    const pCenterX = this.px + PLAYER_W / 2;
    const cfg = this.getMountedPatrolDiffConfig();
    const groundY = this.act.platforms.find((p) => p.kind === 'ground')?.y ?? 600;
    const viewW = this.getViewWidth();

    for (const mp of this.mountedPatrols) {
      mp.idlePhase += dt * 2.1;
      mp.tailPhase += dt * (2.8 + this.windStrength * 4.5 + Math.abs(mp.vx) * 0.015);
      if (mp.shotFlashTimer > 0) mp.shotFlashTimer = Math.max(0, mp.shotFlashTimer - dt);
      for (const oid of Object.keys(mp.jumpedObstacles)) {
        if (mp.jumpedObstacles[oid] > 0) {
          mp.jumpedObstacles[oid] = Math.max(0, mp.jumpedObstacles[oid] - dt);
        }
      }

      if (mp.state === 'cleared') continue;

      if (mp.state === 'idle') {
        if (pCenterX >= mp.triggerX && pCenterX <= mp.endX - 180) {
          mp.state = 'chasing';
          mp.x = Math.max(40, Math.min(this.camX - 55, pCenterX - 310));
          mp.y = groundY;
          mp.vx = Math.max(cfg.baseSpeed * 0.95, this.vx * 0.92);
          mp.dir = 1;
          mp.aimTimer = 0;
          mp.aimTotal = cfg.aimDuration;
          mp.shotCooldown = 1.45;
          mp.hiddenBreakTimer = 0;
          mp.jumpOffsetY = 0;
          mp.jumpVy = 0;
          chiptune.playSfx('alert', 0.95);
          this.addCallout(
            this.px + PLAYER_W / 2,
            this.py - (this.horse?.mounted ? 52 : 24),
            this.act.id === 4
              ? '¡Patrulla del 10° de Caballería! Galopá hacia la frontera'
              : '¡Patrulla montada! Galopá hacia el próximo galpón',
            '#e09f3e',
            2.3
          );
        }
        continue;
      }

      if (mp.state === 'retreating') {
        mp.dir = -1;
        mp.vx = -235;
        mp.x += mp.vx * dt;
        mp.animPhase += dt * 9.5;
        mp.pitch += (0 - mp.pitch) * Math.min(1, dt * 10);
        if (mp.jumpOffsetY > 0 || mp.jumpVy !== 0) {
          mp.jumpVy -= GRAVITY * dt;
          mp.jumpOffsetY += mp.jumpVy * dt;
          if (mp.jumpOffsetY <= 0) {
            mp.jumpOffsetY = 0;
            mp.jumpVy = 0;
          }
        }
        if (mp.x < this.camX - 180 || mp.x < mp.triggerX - 360) {
          mp.state = pCenterX >= mp.triggerX + 120 ? 'cleared' : 'idle';
          mp.vx = 0;
        }
        continue;
      }

      // Chasing state
      if (pCenterX >= mp.endX) {
        mp.state = 'retreating';
        mp.aimTimer = 0;
        this.addCallout(
          this.px + PLAYER_W / 2,
          this.py - (this.horse?.mounted ? 50 : 22),
          this.act.id === 4
            ? '¡Dejaste atrás a la patrulla del 10° de Caballería!'
            : '¡A salvo en la estancia! La patrulla se repliega',
          '#78b889',
          1.9
        );
        continue;
      }

      if (pCenterX < mp.triggerX - 340) {
        mp.state = 'retreating';
        mp.aimTimer = 0;
        continue;
      }

      if (!this.horse?.mounted && this.stealthState === 'hidden') {
        mp.hiddenBreakTimer += dt;
        if (mp.hiddenBreakTimer >= 1.0) {
          mp.state = 'retreating';
          mp.aimTimer = 0;
          this.addCallout(
            this.px + PLAYER_W / 2,
            this.py - 24,
            'La patrulla te perdió de vista',
            '#78b889',
            1.8
          );
          continue;
        }
      } else {
        mp.hiddenBreakTimer = 0;
      }

      // Ajuste dinámico de persecución: visible en el tercio izquierdo de la cámara (~210–360 px detrás de Soto)
      const sotoInFord = Boolean(
        this.horse?.mounted &&
          this.act.hazards?.some(
            (hz) => hz.kind === 'meltwater_ford' && pCenterX >= hz.x && pCenterX <= hz.x + hz.w
          )
      );
      const isGallopingClean =
        Boolean(this.horse?.mounted) &&
        this.vx > 340 &&
        (this.horse?.stumbleTimer ?? 0) <= 0;
      const isTrottingFordClean =
        sotoInFord && this.vx > 180 && (this.horse?.stumbleTimer ?? 0) <= 0;
      const isStumblingOrSlow =
        !isTrottingFordClean &&
        ((this.horse?.stumbleTimer ?? 0) > 0 || this.vx <= 325 || !this.horse?.mounted);
      const visibleLeftLimit = Math.max(230, viewW * 0.36);
      const effectiveMaxGap = Math.max(cfg.minGap, Math.min(cfg.maxGap, visibleLeftLimit));
      const desiredGap = isGallopingClean
        ? effectiveMaxGap
        : isStumblingOrSlow
          ? cfg.minGap
          : Math.max(cfg.minGap + 24, (cfg.minGap + effectiveMaxGap) * 0.56);

      mp.dir = pCenterX >= mp.x ? 1 : -1;
      const desiredX =
        pCenterX >= mp.x - 24
          ? Math.min(mp.endX - 65, pCenterX - desiredGap)
          : Math.max(40, pCenterX + cfg.minGap);
      const dx = desiredX - mp.x;

      let targetVx: number;
      if (pCenterX >= mp.x - 24) {
        const sotoForwardVx = Math.max(0, this.vx);
        if (sotoForwardVx > 60) {
          targetVx = Math.max(
            140,
            Math.min(540, sotoForwardVx + Math.max(-145, Math.min(205, dx * 2.3)))
          );
        } else {
          targetVx =
            Math.abs(dx) < 16
              ? 0
              : Math.max(-240, Math.min(cfg.baseSpeed, dx * 2.5));
        }
      } else {
        targetVx = Math.max(-360, Math.min(220, dx * 2.4));
      }

      const patrolFord =
        mp.jumpOffsetY <= 1
          ? this.act.hazards?.find(
              (hz) => hz.kind === 'meltwater_ford' && mp.x >= hz.x && mp.x <= hz.x + hz.w
            )
          : undefined;
      if (patrolFord) {
        targetVx *= 0.62;
        if (targetVx > 235) targetVx = 235;
        const patrolInWater =
          mp.x >= patrolFord.x + 145 && mp.x <= patrolFord.x + patrolFord.w - 145;
        if (Math.abs(mp.vx) > 45 && Math.random() < (patrolInWater ? 0.34 : 0.22)) {
          this.spawnWaterSplash(
            mp.x - mp.dir * 10,
            groundY + 2,
            1,
            patrolInWater ? 'water' : 'gravel'
          );
        }
      }

      mp.vx += (targetVx - mp.vx) * Math.min(1, dt * 7.5);
      let nextX = Math.min(mp.endX - 50, mp.x + mp.vx * dt);
      if (pCenterX >= mp.x - 24 && this.horse?.mounted) {
        nextX = Math.min(nextX, pCenterX - Math.max(210, cfg.minGap - 4));
      }
      // Evitar que quede fuera del borde izquierdo una vez alcanzada la distancia de persecución sin pegarse encima de Soto
      const maxFollowX = pCenterX - Math.max(210, cfg.minGap);
      const minVisibleX =
        pCenterX > mp.triggerX + 260
          ? Math.min(maxFollowX, Math.max(40, this.camX + 36))
          : 40;
      mp.x = Math.max(minVisibleX, nextX);

      // Salto limpio automático sobre tranqueras y zanjones para la patrulla perseguidora
      if (mp.jumpOffsetY <= 0.1 && Math.abs(mp.vx) > 90) {
        const lookAheadX = mp.x + Math.sign(mp.vx) * 34;
        for (const p of this.act.platforms) {
          if (p.kind !== 'barricade' || (mp.jumpedObstacles[p.id] ?? 0) > 0) continue;
          if (lookAheadX >= p.x - 24 && lookAheadX <= p.x + p.w + 16) {
            mp.jumpedObstacles[p.id] = 1.2;
            mp.jumpVy = 540;
            this.spawnDust(mp.x, groundY, 5);
            break;
          }
        }
        if (mp.jumpVy === 0) {
          for (const hz of this.act.hazards ?? []) {
            if (
              (hz.kind !== 'dry_gully' && hz.kind !== 'barbed_wire') ||
              (mp.jumpedObstacles[hz.id] ?? 0) > 0
            ) {
              continue;
            }
            if (lookAheadX >= hz.x - 20 && lookAheadX <= hz.x + hz.w + 12) {
              mp.jumpedObstacles[hz.id] = 1.2;
              mp.jumpVy = 510;
              this.spawnDust(mp.x, groundY, 4);
              break;
            }
          }
        }
      }

      if (mp.jumpOffsetY > 0 || mp.jumpVy !== 0) {
        mp.jumpVy -= GRAVITY * dt;
        mp.jumpOffsetY += mp.jumpVy * dt;
        if (mp.jumpOffsetY <= 0) {
          mp.jumpOffsetY = 0;
          mp.jumpVy = 0;
          this.spawnDust(mp.x, groundY, 6);
        }
      }

      mp.y = groundY - mp.jumpOffsetY;
      const spd = Math.abs(mp.vx);
      if (mp.jumpOffsetY > 0) {
        const tPitch = mp.jumpVy > 0 ? -0.22 : 0.13;
        mp.pitch += (tPitch - mp.pitch) * Math.min(1, dt * 10);
      } else if (spd > 20) {
        const gallop = spd > 315;
        mp.animPhase += dt * (gallop ? 13 : 9.5) * Math.min(1.2, spd / (gallop ? 420 : 280));
        const rock = gallop ? Math.sin(mp.animPhase) * 0.058 : Math.sin(mp.animPhase * 2) * 0.016;
        mp.pitch += (rock - mp.pitch) * Math.min(1, dt * 12);
        const stepIdx = Math.floor(mp.animPhase / Math.PI);
        if (stepIdx !== mp.hoofStep) {
          mp.hoofStep = stepIdx;
          if (Math.abs(mp.x - pCenterX) < 620) {
            chiptune.playSfx(gallop ? 'hoof_gallop' : 'hoof_trot', 0.32);
            this.spawnDust(mp.x - mp.dir * 24, groundY, gallop ? 2 : 1);
          }
        }
      }

      // Telegrafiado de disparo alto con carabina
      if (!this.ended && this.stealthState !== 'hidden') {
        const distToPlayer = Math.abs(pCenterX - mp.x);
        if (mp.aimTimer > 0) {
          mp.aimTimer -= dt;
          if (mp.aimTimer <= 0) {
            mp.aimTimer = 0;
            mp.shotFlashTimer = 0.16;
            mp.shotCooldown =
              cfg.shotMinInterval + Math.random() * (cfg.shotMaxInterval - cfg.shotMinInterval);
            const muzzleX = mp.x + mp.dir * 28;
            const muzzleY = groundY - 88 - mp.jumpOffsetY;
            const aimY = this.horse?.mounted
              ? this.py + STAND_H - 88
              : groundY - 48;
            const ddx = pCenterX - muzzleX;
            const ddy = aimY - muzzleY;
            const len = Math.hypot(ddx, ddy) || 1;
            const bulletSpeed = 820;
            this.bullets.push({
              x: muzzleX,
              y: muzzleY,
              vx: (ddx / len) * bulletSpeed,
              vy: (ddy / len) * bulletSpeed,
              active: true,
              highShot: true,
            });
            chiptune.playSfx('gunshot');
            this.spawnImpactSparks(muzzleX, muzzleY, mp.dir, 6, 'metal');
          }
        } else if (distToPlayer >= 115 && distToPlayer <= 660) {
          mp.shotCooldown -= dt;
          if (mp.shotCooldown <= 0) {
            mp.aimTotal = cfg.aimDuration;
            mp.aimTimer = cfg.aimDuration;
            chiptune.playSfx('aim_cue', 0.9);
            if (!this.patrolFirstAimHintShown) {
              this.patrolFirstAimHintShown = true;
              this.addCallout(
                this.px + PLAYER_W / 2,
                this.py - (this.horse?.mounted ? 56 : 26),
                '¡Te apuntan! Agachate sobre la montura [S]',
                '#e09f3e',
                2.2
              );
            }
          }
        }
      }
    }
  }

  private updateCarriage(dt: number): void {
    if (!this.carriage) return;
    if (this.carriage.hit) {
      this.carriage.smokeTimer += dt;
      if (this.carriage.smokeTimer > 0.08) {
        this.carriage.smokeTimer = 0;
        this.particles.push({
          x: this.carriage.x + (Math.random() - 0.5) * 44,
          y: this.carriage.y - 36,
          vx: (Math.random() - 0.5) * 20,
          vy: -45 - Math.random() * 35,
          life: 1.1,
          maxLife: 1.1,
          size: 7 + Math.random() * 5,
          color: Math.random() < 0.35 ? '#d9532f' : '#57504b',
          gravity: -12,
        });
      }
      return;
    }

    if (this.carriageWindowState === 'waiting') {
      this.carriageWaitTimer = Math.max(0, this.carriageWaitTimer - dt);
      if (this.carriageWaitTimer <= 0) {
        this.carriageWindowState = 'passing';
        this.carriage.dir = this.carriage.x >= this.carriage.endX ? -1 : 1;
        if (this.px > 3450 && this.hasBomb) {
          chiptune.playSfx('alert');
          this.addCallout(this.carriage.x, 515, '¡Pasa el coche de Falcón!', '#e09f3e');
        }
      }
      return;
    }

    this.carriage.x += this.carriage.dir * this.carriage.speed * dt;
    if (this.carriage.x >= this.carriage.endX) {
      this.carriage.x = this.carriage.endX;
      this.carriageWindowState = 'waiting';
      this.carriageWaitTimer = 5.5;
    } else if (this.carriage.x <= this.carriage.startX) {
      this.carriage.x = this.carriage.startX;
      this.carriageWindowState = 'waiting';
      this.carriageWaitTimer = 5.5;
    }
  }

  private getBlockingEscortCount(): number {
    if (!this.carriage) return 0;
    let count = 0;
    for (const g of this.guards) {
      if (g.defeated || !g.isEscort) continue;
      if (g.stunTimer > 0 || g.investigateTimer > 0) continue;
      if (Math.abs(g.x - this.carriage.x) < 190) {
        count += 1;
      }
    }
    return count;
  }

  private updateBombProjectile(dt: number): void {
    if (!this.bombProjectile || !this.bombProjectile.active) return;
    this.bombProjectile.vy += GRAVITY * 0.72 * dt;
    this.bombProjectile.x += this.bombProjectile.vx * dt;
    this.bombProjectile.y += this.bombProjectile.vy * dt;

    if (this.carriage && !this.carriage.hit) {
      const dx = Math.abs(this.bombProjectile.x - this.carriage.x);
      const dy = Math.abs(this.bombProjectile.y - (this.carriage.y - 26));
      if (dx < 54 && dy < 46) {
        this.detonateCarriage();
        this.bombProjectile.active = false;
        return;
      }
    }

    if (this.act.id === 6 && this.act6Phase === 'approach') {
      if (
        (Math.abs(this.bombProjectile.x - this.act6VarelaX) < 46 && this.bombProjectile.y >= 542) ||
        this.bombProjectile.y >= 600
      ) {
        this.bombProjectile.active = false;
        this.detonateAct6Bomb();
        return;
      }
    }

    if (this.bombProjectile.y >= 600) {
      this.bombProjectile.active = false;
      if (this.carriage && !this.carriage.hit && Math.abs(this.bombProjectile.x - this.carriage.x) < 125) {
        this.detonateCarriage();
      }
    }
  }

  private detonateCarriage(): void {
    if (!this.carriage || this.carriage.hit) return;
    this.carriage.hit = true;
    this.carriageHit = true;
    this.manhuntActive = false;
    this.hitstopTimer = 0.085;
    this.triggerShake(15, 0.58);
    chiptune.playSfx('explosion');

    for (const g of this.gates) {
      if (g.id === 'gate_escape') g.open = true;
    }

    if (this.manhuntActive) {
      this.alertLevel = Math.max(this.alertLevel, 65);
      if (this.detectedSfxCooldown <= 0) {
        chiptune.playSfx('detected');
        this.detectedSfxCooldown = 1.6;
      }
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 30,
        '¡Alarma general! ¡Toda la policía te persigue!',
        '#e64646'
      );
      for (const g of this.guards) {
        if (!g.defeated) {
          g.alerted = true;
          g.chasing = true;
        }
      }
      this.surgePursuersBehindPlayer();
    }

    for (let i = 0; i < 46; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 80 + Math.random() * 290;
      this.particles.push({
        x: this.carriage.x,
        y: this.carriage.y - 28,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 90,
        life: 0.65 + Math.random() * 0.5,
        maxLife: 1.15,
        size: 4 + Math.random() * 6,
        color: i % 3 === 0 ? '#f3b749' : i % 3 === 1 ? '#c82828' : '#3a322d',
        gravity: 340,
      });
    }
    for (let i = 0; i < 16; i++) {
      this.particles.push({
        x: this.carriage.x + (Math.random() - 0.5) * 90,
        y: this.carriage.y - 38,
        vx: (Math.random() - 0.5) * 260,
        vy: -130 - Math.random() * 160,
        life: 1.15 + Math.random() * 0.45,
        maxLife: 1.6,
        size: 4 + Math.random() * 2.5,
        color: i % 2 === 0 ? '#f2e6cf' : '#d6c6aa',
        gravity: 135,
        kind: 'chip',
      });
    }
    this.emitHud();
  }

  private getAct2SocialStealthProfile(): {
    blendedInCrowd: boolean;
    suspiciousInDaylight: boolean;
    visionMult: number;
    alertMult: number;
  } {
    // Acto II transcurre en la estepa rural de Santa Cruz: sin penalización urbana por correr o saltar de día
    return { blendedInCrowd: false, suspiciousInDaylight: false, visionMult: 1, alertMult: 1 };
  }

  private updateSearchlightsAndStealth(dt: number): void {
    const prevStealth = this.stealthState;
    const prevAlert = this.alertLevel;
    const mountedHorse = Boolean(this.horse?.mounted);
    const inShadow = !mountedHorse && this.isInShadowZone();
    const social = this.getAct2SocialStealthProfile();
    const hiddenInShadow =
      !mountedHorse &&
      ((inShadow && (this.crouching || Math.abs(this.vx) < 30)) || social.blendedInCrowd);
    const manhunt = this.act.id === 2 && this.manhuntActive;
    const widePursuit = manhunt;

    let spottedByLight = false;
    let spottedByGuard = false;
    const pCenterX = this.px + PLAYER_W / 2;
    const pCenterY = this.py + this.currentHeight() / 2;

    const effVisionScale = social.visionMult * (mountedHorse ? 1.25 : 1);
    const effAlertScale = social.alertMult * (mountedHorse ? 1.18 : 1);

    let anyGuardChasing = false;
    const shadowCompromised = hiddenInShadow && this.coverCompromisedTimer > 0;
    if (!hiddenInShadow || shadowCompromised) {
      for (const g of this.guards) {
        if (g.defeated || g.stunTimer > 0) {
          g.alerted = false;
          continue;
        }
        const dx = pCenterX - g.x;
        const dy = Math.abs(pCenterY - (g.y - 34));
        const pFootY = this.py + this.currentHeight();
        const roofExposed =
          this.act.id === 3 &&
          pCenterX >= 2550 &&
          pCenterX <= 5600 &&
          !this.crouching &&
          pFootY <= 515 &&
          g.y >= 585;
        const maxVertVision = roofExposed ? 190 : 72;
        const visionReach = (widePursuit ? g.visionRange * 1.25 : g.visionRange) * effVisionScale;
        if (!hiddenInShadow && dy < maxVertVision && dx * g.dir > 0 && Math.abs(dx) < visionReach) {
          spottedByGuard = true;
          g.alerted = true;
          if (
            social.suspiciousInDaylight &&
            !g.chasing &&
            this.daylightSuspicionCalloutCooldown <= 0
          ) {
            this.daylightSuspicionCalloutCooldown = 4.2;
            this.addCallout(
              pCenterX,
              this.py - 28,
              this.grounded ? '¡Correr de día despierta sospechas!' : '¡Sospechoso en las cornisas!',
              '#e09f3e'
            );
          }
          if (widePursuit || this.alertLevel >= 32 || Math.abs(dx) < 115) {
            g.chasing = true;
            this.coverCompromisedTimer = 1.65;
          } else {
            this.coverCompromisedTimer = Math.max(this.coverCompromisedTimer, 0.7);
          }
        } else if (
          shadowCompromised &&
          g.chasing &&
          Math.abs(dx) < visionReach &&
          Math.abs(pCenterY - (g.y - 34)) < (roofExposed ? 195 : 75)
        ) {
          spottedByGuard = true;
          g.alerted = true;
          if (this.coverSpotCalloutCooldown <= 0) {
            this.coverSpotCalloutCooldown = 2.6;
            this.addCallout(pCenterX, this.py - 22, '¡Te vieron esconderte!', '#e09f3e');
          }
        } else if (!g.chasing) {
          g.alerted = false;
        }
        if (g.chasing) {
          anyGuardChasing = true;
        }
      }

      if (!hiddenInShadow) {
        for (const sl of this.act.searchlights) {
          if (this.disabledSearchlightIds.has(sl.id)) continue;
          const angle =
            (sl.minAngle + sl.maxAngle) / 2 +
            Math.sin(this.searchlightTime * sl.sweepSpeed + (sl.phase || 0)) *
              ((sl.maxAngle - sl.minAngle) / 2);
          const beamHitX = sl.originX + Math.tan(angle) * (pCenterY - sl.originY);
          const halfWidthAtY =
            (sl.beamWidth * 0.5 * (pCenterY - sl.originY)) / (sl.groundY - sl.originY);
          if (Math.abs(pCenterX - beamHitX) <= halfWidthAtY && pCenterY > sl.originY + 80) {
            const sheltered = this.crouching && this.isNearCoverBlock(pCenterX, this.py + this.currentHeight());
            if (!sheltered) {
              spottedByLight = true;
              this.coverCompromisedTimer = Math.max(this.coverCompromisedTimer, 1.3);
            }
          }
        }
      }
    } else if (!manhunt) {
      for (const g of this.guards) {
        g.alerted = false;
        g.chasing = false;
      }
    }

    if (hiddenInShadow && !shadowCompromised) {
      this.stealthState = 'hidden';
      this.alertLevel = Math.max(0, this.alertLevel - 90 * dt);
    } else if (spottedByGuard || spottedByLight) {
      const gainRate = (spottedByLight ? 125 : 95 * effAlertScale) * this.difficulty.alertGainScale;
      this.alertLevel = Math.min(100, this.alertLevel + gainRate * dt);
      if (anyGuardChasing || this.alertLevel >= 45) {
        this.stealthState = 'detected';
        this.wasDetected = true;
      } else {
        this.stealthState = 'alert';
      }
      if (this.alertLevel >= 100 && spottedByLight) {
        this.alertLevel = 35;
        this.damagePlayer(1, pCenterX - this.facing * 40);
      }
    } else {
      this.alertLevel = Math.max(manhunt ? 34 : 0, this.alertLevel - 55 * dt);
      if (manhunt) {
        this.stealthState = 'alert';
      } else if (anyGuardChasing) {
        this.stealthState = 'detected';
        this.wasDetected = true;
      } else if (this.alertLevel > 10) {
        this.stealthState = 'alert';
      } else {
        this.stealthState = 'visible';
      }
    }

    if (this.stealthState === 'detected' && prevStealth !== 'detected') {
      if (this.detectedSfxCooldown <= 0) {
        chiptune.playSfx('detected');
        this.detectedSfxCooldown = 1.6;
      }
    } else if (
      this.stealthState === 'alert' &&
      (prevStealth === 'visible' || (prevAlert < 25 && this.alertLevel >= 25))
    ) {
      if (this.alertSfxCooldown <= 0) {
        chiptune.playSfx('alert');
        this.alertSfxCooldown = 1.2;
      }
    } else if (this.stealthState === 'hidden' && prevStealth !== 'hidden') {
      if (this.hideSfxCooldown <= 0) {
        chiptune.playSfx('stealth_hide');
        this.hideSfxCooldown = 0.7;
      }
    }
  }

  private isNearCoverBlock(cx: number, footY: number): boolean {
    for (const p of this.act.platforms) {
      if (p.oneWay || p.kind === 'ground' || p.h < 60) continue;
      if (Math.abs(cx - (p.x + p.w / 2)) < p.w / 2 + 24 && Math.abs(footY - (p.y + p.h)) < 16) {
        return true;
      }
    }
    return false;
  }

  private updateWarmth(dt: number): void {
    if (!this.act.hasWarmthMechanic) return;
    const cx = this.px + PLAYER_W / 2;
    const cy = this.py + this.currentHeight() / 2;
    let nearBrazier = false;
    for (const inter of this.interactables) {
      if (inter.kind === 'brazier') {
        if (Math.abs(cx - (inter.x + inter.w / 2)) < 95 && Math.abs(cy - (inter.y + inter.h / 2)) < 85) {
          nearBrazier = true;
          break;
        }
      }
    }

    if (nearBrazier) {
      this.warmth = Math.min(100, this.warmth + 35 * dt);
      this.freezeDamageTimer = 0;
    } else {
      const coatWarmthMult = this.hasWardenCoat ? 0.55 : 1;
      this.warmth = Math.max(0, this.warmth - 3.2 * this.difficulty.warmthDrainScale * coatWarmthMult * dt);
      if (this.warmth <= 0) {
        this.freezeDamageTimer += dt;
        if (this.freezeDamageTimer >= 2.8) {
          this.freezeDamageTimer = 0;
          this.damagePlayer(1, cx);
        }
      }
    }
  }

  private updateHazards(): void {
    if (!this.act.hazards || this.hazardCooldown > 0 || this.ended) return;
    const pLeft = this.px + 3;
    const pRight = this.px + PLAYER_W - 3;
    const pTop = this.py + 6;
    const pBot = this.py + this.currentHeight();

    for (const hz of this.act.hazards) {
      if (hz.kind === 'meltwater_ford') continue;
      if (
        pRight > hz.x + 4 &&
        pLeft < hz.x + hz.w - 4 &&
        pBot > hz.y + 4 &&
        pTop < hz.y + hz.h
      ) {
        this.hazardCooldown = 0.7;
        this.damagePlayer(1, hz.x + hz.w / 2);
        this.vy = -315;
        this.addCallout(hz.x + hz.w / 2, hz.y - 26, hz.label || '¡Obstáculo cortante!', '#e64646');
        break;
      }
    }
  }

  private updateCheckpointsAndTriggers(): void {
    const cx = this.px + PLAYER_W / 2;

    for (let i = 0; i < this.act.checkpoints.length; i++) {
      if (i > this.activeCheckpointIdx && cx >= this.act.checkpoints[i].x) {
        this.activeCheckpointIdx = i;
        chiptune.playSfx('checkpoint');
        this.spawnSparkles(this.act.checkpoints[i].x, this.act.checkpoints[i].y - 35, '#e09f3e');
        this.emitHud();
      }
    }

    if (this.act.dilemmas && this.callbacks.onTriggerDilemma) {
      for (const dil of this.act.dilemmas) {
        if (!this.triggeredDilemmaIds.has(dil.id) && cx >= dil.triggerX) {
          this.triggeredDilemmaIds.add(dil.id);
          this.clearHeldInputs();
          this.callbacks.onTriggerDilemma(dil);
          return;
        }
      }
    }

    for (const dt of this.act.dialogueTriggers) {
      if (!this.triggeredDialogueIds.has(dt.id) && cx >= dt.x) {
        this.triggeredDialogueIds.add(dt.id);
        this.clearHeldInputs();
        let lines = dt.lines;
        if (this.act.id === 3 && dt.id === 'dt3_tehuelches') {
          lines = dt.lines.map((line, idx) =>
            idx === 0
              ? {
                  ...line,
                  text: '¡No es la policía, Font! Es el 10° de Caballería del Ejército, y bajaron una ametralladora en las vías. Tomá este revólver: tiene apenas unas pocas balas; cuando se acaben, volvemos a tirar piedras.',
                }
              : line
          );
          if (!this.act3RevolverPickedUp) {
            this.pendingAct3RevolverGrant = true;
          }
        } else if (this.act.id === 5 && dt.id === 'dt5_paulina') {
          const gained = Math.min(2, this.maxStones - this.stones);
          this.stones += gained;
          this.stamina = Math.min(this.maxStamina, this.stamina + 20);
          this.staminaExhausted = false;
          this.act5PendingRallies = true;
          this.act5PendingDilemma = true;
          chiptune.playSfx('rally');
          this.spawnSparkles(1584, 548, '#e09f3e');
          this.emitHud();
        } else if (dt.alliesAlreadyRalliedLines) {
          const zoneAllies = this.allies.filter((a) => a.x >= dt.x - 120 && a.x <= dt.x + 340);
          if (zoneAllies.length > 0 && zoneAllies.every((a) => a.rallied)) {
            lines = dt.alliesAlreadyRalliedLines;
          }
        }
        this.callbacks.onTriggerDialogue(lines);
        break;
      }
    }
  }

  applyDilemmaChoice(choiceId: string): void {
    if (choiceId === 'sostener_huelga' || choiceId === 'cubrir_heridos') {
      const gained = Math.min(3, this.maxStones - this.stones);
      this.stones += gained;
      this.allyFireRateScale = 0.7;
      this.alertLevel = Math.min(100, this.alertLevel + 25);
      this.chosenDilemmaOutcome =
        'Sostuviste la huelga general por el pliego completo: la columna obrera redobló el apoyo, aunque la policía endureció la vigilancia.';
      chiptune.playSfx('rally');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 22,
        gained > 0
          ? `+${gained} piedras · Apoyo obrero +30% · +25% alerta`
          : 'Apoyo obrero +30% · +25% alerta policial',
        '#78b889'
      );
    } else if (choiceId === 'tregua_parcial' || choiceId === 'forzar_imprenta') {
      this.maxHealth += 1;
      this.health = Math.min(this.maxHealth, this.health + 1);
      this.stamina = this.maxStamina;
      this.staminaExhausted = false;
      this.alertLevel = Math.max(0, this.alertLevel - 25);
      this.allyFireRateScale = 1.25;
      this.chosenDilemmaOutcome =
        'Aceptaste una tregua parcial con la Sociedad Rural: repusiste fuerzas y bajó la alerta policial, pero el apoyo obrero perdió ritmo.';
      chiptune.playSfx('pickup_medkit');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 22,
        '+1 Vitalidad · Estamina plena · -25% alerta · Apoyo más lento',
        '#e09f3e'
      );
    } else if (choiceId === 'firmar_vales_disciplina') {
      this.alertLevel = Math.max(0, this.alertLevel - 25);
      this.maxHealth += 1;
      this.health = Math.min(this.maxHealth, this.health + 1);
      this.allyFireRateScale = 0.75;
      this.chosenDilemmaOutcome =
        'Impusiste vales firmados por la Sociedad Obrera y disciplina estricta: bajó la alerta y los peones rurales se sumaron con mayor determinación.';
      chiptune.playSfx('rally');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 22,
        '-25% alerta · +1 Vitalidad · Apoyo obrero +25%',
        '#78b889'
      );
    } else if (choiceId === 'requisar_sin_demora') {
      const gained = Math.min(4, this.maxStones - this.stones);
      this.stones += gained;
      this.stamina = this.maxStamina;
      this.staminaExhausted = false;
      this.horseStamina = this.horseMaxStamina;
      this.horseExhausted = false;
      this.speedBoostScale = 1.12;
      this.alertLevel = Math.min(100, this.alertLevel + 25);
      this.chosenDilemmaOutcome =
        'Requisaste víveres, monturas y piedras sin demora para acelerar la marcha por la estepa, elevando la alerta de las patrullas patronales.';
      chiptune.playSfx('pickup_stone');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 22,
        gained > 0
          ? `+${gained} piedras · Estamina plena · +12% agilidad · +25% alerta`
          : 'Estamina plena · +12% agilidad · +25% alerta',
        '#e09f3e'
      );
    } else if (choiceId === 'dispersar_jovenes') {
      const gained = Math.min(4, this.maxStones - this.stones);
      this.stones += gained;
      this.stamina = this.maxStamina;
      this.staminaExhausted = false;
      this.alertLevel = Math.max(0, this.alertLevel - 25);
      this.chosenDilemmaOutcome =
        'Dispersaste a los peones jóvenes por los cañadones antes del choque y cubriste la retirada hacia Estación Jaramillo.';
      chiptune.playSfx('pickup_stone');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 22,
        gained > 0
          ? `+${gained} piedras · Estamina plena · -25% alerta`
          : 'Estamina plena · -25% alerta',
        '#78b889'
      );
    } else if (choiceId === 'columna_unida') {
      for (const a of this.allies) {
        if (a.x >= 5600 && !a.rallied) {
          a.rallied = true;
          this.spawnSparkles(a.x, a.y - 42, '#c82828');
        }
      }
      const extraCarreros = [
        { id: 'w3_ally_col1', x: 5900, minX: 5720, maxX: 7560 },
        { id: 'w3_ally_col2', x: 6220, minX: 5720, maxX: 7560 },
      ];
      for (const ec of extraCarreros) {
        if (!this.allies.some((a) => a.id === ec.id)) {
          this.allies.push({
            id: ec.id,
            x: ec.x,
            y: 600,
            minX: ec.minX,
            maxX: ec.maxX,
            kind: 'fighter',
            rallied: true,
            hasFlag: false,
            dir: 1,
            throwCooldown: 0.9 + Math.random() * 0.8,
            throwAnim: 0,
            walkPhase: Math.random() * Math.PI * 2,
            ducking: false,
            moving: false,
            moveSpeed: 0,
            meleeAnim: 0,
            meleeCooldown: 0.4 + Math.random() * 0.4,
            overwhelmedTimer: 0,
          });
          this.spawnSparkles(ec.x, 555, '#c82828');
        }
      }
      this.maxHealth += 1;
      this.health = Math.min(this.maxHealth, this.health + 1);
      this.alertLevel = Math.min(100, this.alertLevel + 30);
      for (const g of this.guards) {
        if (!g.defeated && g.x >= 6200 && g.x <= 7600) {
          g.alerted = true;
        }
      }
      this.chosenDilemmaOutcome =
        'Mantuviste unida a la columna de carreros veteranos para exigir garantías colectivas frente a Estación Jaramillo.';
      chiptune.playSfx('rally');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 22,
        '+2 aliados en el cañadón · +1 Vitalidad · Patrullas en alerta',
        '#e09f3e'
      );
    } else if (choiceId === 'convencer_rezagados') {
      for (const a of this.allies) {
        if (a.id.startsWith('w4_rez')) {
          a.rallied = true;
          a.dispersing = false;
          a.dir = 1;
          this.spawnSparkles(a.x, a.y - 42, '#c82828');
        }
      }
      this.maxHealth += 1;
      this.health = Math.min(this.maxHealth, this.health + 1);
      this.alertLevel = Math.min(100, this.alertLevel + 30);
      for (const g of this.guards) {
        if (!g.defeated && g.x >= 2300 && g.x <= 4250) {
          g.alerted = true;
          g.visionRange = Math.round(g.visionRange * 1.18);
          g.speed = Math.round(g.speed * 1.07);
        }
      }
      this.chosenDilemmaOutcome =
        'Convenciste a los peones rezagados de no fiarse del bando militar y sumarse al avance por los corrales.';
      chiptune.playSfx('rally');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 22,
        'Los 2 peones te acompañan · +1 Vitalidad · Mayor alerta militar',
        '#e09f3e'
      );
    } else if (choiceId === 'partir_rapido') {
      for (const a of this.allies) {
        if (a.id.startsWith('w4_rez')) {
          a.rallied = false;
          a.dispersing = true;
          a.dir = -1;
          this.spawnDust(a.x, a.y, 4);
        }
      }
      const gained = Math.min(4, this.maxStones - this.stones);
      this.stones += gained;
      this.stamina = this.maxStamina;
      this.staminaExhausted = false;
      this.speedBoostScale = 1.1;
      this.alertLevel = Math.max(0, this.alertLevel - 20);
      for (const g of this.guards) {
        if (!g.defeated && g.x >= 2300 && g.x <= 4250) {
          g.alerted = false;
          g.visionRange = Math.round(g.visionRange * 0.85);
        }
      }
      this.chosenDilemmaOutcome =
        'Partiste en silencio aprovechando la penumbra previa al relevo; los rezagados se dispersaron y las patrullas quedaron menos alerta.';
      chiptune.playSfx('pickup_stone');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 22,
        gained > 0
          ? `+${gained} piedras · Estamina plena · Menor alerta`
          : 'Estamina plena · +10% agilidad · Menor alerta',
        '#78b889'
      );
    } else if (choiceId === 'trabar_puertas') {
      const gained = Math.min(3, this.maxStones - this.stones);
      this.stones += gained;
      this.maxHealth += 1;
      this.health = Math.min(this.maxHealth, this.health + 1);
      this.stamina = this.maxStamina;
      this.staminaExhausted = false;
      this.act5DefenseMode = 'barricade';
      this.act5BarricadeHp = this.getAct5BarricadeMaxHp();
      this.act5BarricadeFlash = 0;
      this.act5BriefingDone = true;
      this.act5Breaches = 0;
      this.act5Wave = 1;
      this.act5WaveDelayTimer = 0.65;
      this.spawnSparkles(2096, 566, '#e09f3e');
      this.chosenDilemmaOutcome =
        'Trabaron el portón con mesas y tablones para desgastar desde el zaguán a los soldados del 10° antes de que cedieran las maderas.';
      chiptune.playSfx('pickup_medkit');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 24,
        gained > 0
          ? `Portón trabado · +${gained} cascotes y palos · +1 Vitalidad`
          : 'Portón trabado · +1 Vitalidad · ¡Tanda 1/3!',
        '#78b889',
        2.3
      );
    } else if (choiceId === 'salir_al_frente') {
      this.act5DefenseMode = 'frontline';
      this.act5BarricadeHp = 0;
      this.act5BarricadeFlash = 0;
      this.allyFireRateScale = 0.78;
      this.speedBoostScale = 1.08;
      this.act5BriefingDone = true;
      this.act5Breaches = 0;
      this.act5Wave = 1;
      this.act5WaveDelayTimer = 0.65;
      this.chosenDilemmaOutcome =
        'Plantaron cara sin tranca ni cobertura al frente del zaguán, cerrando una línea firme a escobazos frente a Puerto San Julián.';
      chiptune.playSfx('rally');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 24,
        '¡Línea firme al frente! Mayor empuje y daño de escoba · ¡Tanda 1/3!',
        '#e09f3e',
        2.3
      );
    } else if (choiceId === 'serenidad_civil') {
      this.maxHealth += 1;
      this.health = Math.min(this.maxHealth, this.health + 1);
      this.stamina = this.maxStamina;
      this.staminaExhausted = false;
      this.alertLevel = Math.max(0, this.alertLevel - 20);
      this.act6ExtraTime = 1.2;
      this.chosenDilemmaOutcome =
        'Mediste cada paso con serenidad para resguardar a los vecinos de Fitz Roy antes de ejecutar la acción.';
      chiptune.playSfx('pickup_medkit');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 24,
        '+1 Vitalidad · Estamina plena · +1,2s antes del agente',
        '#78b889',
        2.2
      );
    } else if (choiceId === 'avance_decidido') {
      const gained = Math.min(3, this.maxStones - this.stones);
      this.stones += gained;
      this.stamina = this.maxStamina;
      this.staminaExhausted = false;
      this.speedBoostScale = 1.1;
      this.alertLevel = Math.min(100, this.alertLevel + 20);
      this.act6ExtraTime = 0;
      this.chosenDilemmaOutcome =
        'Avanzaste decidido hacia Fitz Roy 2461 asumiendo desde el primer instante todas las consecuencias.';
      chiptune.playSfx('pickup_stone');
      this.addCallout(
        this.px + PLAYER_W / 2,
        this.py - 24,
        gained > 0
          ? `+${gained} piedras · +10% agilidad · Estamina plena`
          : '+10% agilidad · Estamina plena',
        '#e09f3e',
        2.2
      );
    }
    this.emitHud();
  }

  private findStealableKeyGuard(): RuntimeGuard | null {
    if (this.act.id === 3) return null;
    const cx = this.px + PLAYER_W / 2;
    const cy = this.py + this.currentHeight() / 2;
    for (const g of this.guards) {
      if (g.defeated || !g.keyGateId || g.keyStolen) continue;
      if (Math.abs(cx - g.x) < 62 && Math.abs(cy - (g.y - 32)) < 58) {
        const behindGuard = (cx < g.x && g.dir === 1) || (cx > g.x && g.dir === -1);
        if (g.stunTimer > 0 || (behindGuard && !g.chasing)) {
          return g;
        }
      }
    }
    return null;
  }

  private getAct2EstanciasSigned(): number {
    return ['estancia_1', 'estancia_2', 'estancia_3'].filter((id) => this.activatedIds.has(id))
      .length;
  }

  private getNearbyInteractable(): {
    item: Interactable | null;
    ally: RuntimeAlly | null;
    keyGuard: RuntimeGuard | null;
    prompt: string | null;
  } {
    const cx = this.px + PLAYER_W / 2;
    const cy = this.py + this.currentHeight() / 2;

    // Acto II y Acto IV: montado, [E] siempre desmonta (y avisa claramente frente al Retén, al Hito o un interactuable)
    if ((this.act.id === 2 || this.act.id === 4) && this.horse?.mounted) {
      if (this.act.id === 4) {
        const retenGate = this.gates.find((g) => g.id === 'gate4_reten' && !g.open);
        if (retenGate && Math.abs(cx - (retenGate.x + retenGate.w / 2)) < 175) {
          return {
            item: null,
            ally: null,
            keyGuard: null,
            prompt: '[E] Retén fronterizo · Desmontá para cruzar a pie',
          };
        }
        const hito = this.interactables.find((i) => i.id === 'exit4_hito');
        if (hito && Math.abs(cx - (hito.x + hito.w / 2)) < hito.w / 2 + 64) {
          return {
            item: hito,
            ally: null,
            keyGuard: null,
            prompt: '[E] Desmontar en el Hito Fronterizo',
          };
        }
      }
      let nearSomething = false;
      for (const inter of this.interactables) {
        if (inter.kind === 'brazier' || inter.kind === 'horse_trough') continue;
        if (
          (inter.kind === 'estancia_post' || inter.kind === 'historic_object') &&
          this.activatedIds.has(inter.id)
        ) {
          continue;
        }
        if (inter.kind === 'stone_pile' && this.usedStonePiles.has(inter.id)) continue;
        if (inter.kind === 'medkit' && (!this.activeMedkitIds.has(inter.id) || this.activatedIds.has(inter.id))) {
          continue;
        }
        const icx = inter.x + inter.w / 2;
        if (Math.abs(cx - icx) < inter.w / 2 + 64) {
          nearSomething = true;
          break;
        }
      }
      return {
        item: null,
        ally: null,
        keyGuard: null,
        prompt: nearSomething ? '[E] Desmontar para interactuar' : '[E] Desmontar',
      };
    }

    const keyGuard = this.findStealableKeyGuard();
    if (keyGuard) {
      return {
        item: null,
        ally: null,
        keyGuard,
        prompt: '[E] Robar llave al celador',
      };
    }

    let nearestAlly: RuntimeAlly | null = null;
    let nearestAllyDist = 62;
    if (this.act.id !== 5) {
      for (const a of this.allies) {
        if (a.rallied || a.dispersing || a.id.startsWith('w4_rez')) continue;
        const dist = Math.abs(cx - a.x);
        if (dist < nearestAllyDist && Math.abs(cy - (a.y - 30)) < 60) {
          nearestAllyDist = dist;
          nearestAlly = a;
        }
      }
    }
    if (nearestAlly) {
      return {
        item: null,
        ally: nearestAlly,
        keyGuard: null,
        prompt:
          this.act.id === 3
            ? '[E] Reagrupar a los carreros y peones'
            : this.act.id === 4
              ? '[E] Sumar al peón de La Anita'
              : '[E] Reagrupar a los compañeros contra el pelotón',
      };
    }

    for (const inter of this.interactables) {
      if (inter.kind === 'comrade' && this.rescuedIds.has(inter.id)) continue;
      if (inter.kind === 'retreat_signal' && this.act3RetreatSignaled) continue;
      if (inter.kind === 'bomb_stash' && this.hasBomb) continue;
      if (inter.kind === 'lever' && this.activatedIds.has(inter.id)) continue;
      if (
        (inter.kind === 'barricade_build' ||
          inter.kind === 'historic_object' ||
          inter.kind === 'printing_press' ||
          inter.kind === 'telegraph_pole' ||
          inter.kind === 'estancia_post') &&
        this.activatedIds.has(inter.id)
      ) {
        continue;
      }
      if (inter.kind === 'stone_pile' && this.usedStonePiles.has(inter.id)) continue;
      if (inter.kind === 'medkit') {
        if (!this.activeMedkitIds.has(inter.id) || this.activatedIds.has(inter.id)) continue;
      }
      if (inter.kind === 'brazier' || inter.kind === 'horse_trough') continue;
      if (
        this.act.id === 5 &&
        inter.id === 'exit5_comision' &&
        (this.act5Wave < 4 || this.act5CommissionProgress < 0.85)
      ) {
        continue;
      }
      if (this.act.id === 6 && inter.id === 'act6_fitzroy_target') {
        if (this.act6Phase !== 'approach') continue;
        if (Math.abs(cx - this.act6VarelaX) <= 270 && Math.abs(cy - 550) < 110) {
          return {
            item: inter,
            ally: null,
            keyGuard: null,
            prompt: this.isAct6GirlInDangerZone()
              ? '¡Esperá! Hay una niña en la vereda'
              : '[E / Q] Lanzar paquete sobre Varela',
          };
        }
        continue;
      }

      const icx = inter.x + inter.w / 2;
      const icy = inter.y + inter.h / 2;
      if (Math.abs(cx - icx) < inter.w / 2 + 46 && Math.abs(cy - icy) < inter.h / 2 + 46) {
        if (this.act.id === 1 && inter.id === 'lev1_cordon' && this.rescuedIds.size < 3) {
          return {
            item: inter,
            ally: null,
            keyGuard: null,
            prompt: `Paso bloqueado · Auxilia a los 3 heridos (${this.rescuedIds.size}/3)`,
          };
        }
        if (this.act.id === 2 && inter.id === 'exit2') {
          const signed = this.getAct2EstanciasSigned();
          if (signed < 3) {
            return {
              item: inter,
              ally: null,
              keyGuard: null,
              prompt: `Faltan estancias por adherir (${signed}/3)`,
            };
          }
        }
        if (this.act.id === 5 && inter.id === 'exit5_comision') {
          const rem = this.getAct5Part2Remaining();
          if (rem > 0) {
            return {
              item: inter,
              ally: null,
              keyGuard: null,
              prompt: `Resiste frente a La Catalana · Tanda ${Math.max(1, this.act5Wave)}/3`,
            };
          }
        }
        if (inter.kind === 'retreat_signal' && !this.act3MgCleared) {
          return {
            item: inter,
            ally: null,
            keyGuard: null,
            prompt: 'Paso bloqueado · Silencia la ametralladora del tren',
          };
        }
        return { item: inter, ally: null, keyGuard: null, prompt: `[E] ${inter.label}` };
      }
    }

    if ((this.act.id === 2 || this.act.id === 4) && this.horse && !this.horse.mounted) {
      if (Math.abs(cx - this.horse.x) < 62 && Math.abs(this.py + this.currentHeight() - this.horse.y) < 54) {
        return {
          item: null,
          ally: null,
          keyGuard: null,
          prompt:
            this.act.id === 4 && this.horse.x >= 4300 && this.horse.x <= 4450
              ? '[E] Montar y escapar hacia la cordillera'
              : '[E] Montar caballo criollo',
        };
      }
    }

    return { item: null, ally: null, keyGuard: null, prompt: null };
  }

  private updateInteractions(): void {
    if (this.interactBuffer <= 0) return;

    if ((this.act.id === 2 || this.act.id === 4) && this.horse?.mounted) {
      this.interactBuffer = 0;
      const cx = this.px + PLAYER_W / 2;
      const hito =
        this.act.id === 4 ? this.interactables.find((i) => i.id === 'exit4_hito') : undefined;
      const atHito = Boolean(hito && Math.abs(cx - (hito.x + hito.w / 2)) < hito.w / 2 + 64);
      this.dismountHorse();
      if (atHito && hito) {
        this.completeExitInteraction(hito);
      }
      return;
    }

    const { item, ally, keyGuard } = this.getNearbyInteractable();

    if (!item && !ally && !keyGuard && (this.act.id === 2 || this.act.id === 4) && this.horse && !this.horse.mounted) {
      const cx = this.px + PLAYER_W / 2;
      if (Math.abs(cx - this.horse.x) < 62 && Math.abs(this.py + this.currentHeight() - this.horse.y) < 54) {
        this.interactBuffer = 0;
        this.mountHorse();
        return;
      }
    }

    if (keyGuard && keyGuard.keyGateId) {
      this.interactBuffer = 0;
      keyGuard.keyStolen = true;
      this.collectedKeys.add(keyGuard.keyGateId);
      chiptune.playSfx('pickup_key');
      this.spawnSparkles(keyGuard.x, keyGuard.y - 45, '#e09f3e');
      this.addCallout(keyGuard.x, keyGuard.y - 72, '¡Llave robada!', '#e09f3e');
      this.emitHud();
      return;
    }

    if (ally) {
      this.interactBuffer = 0;
      if (this.act.id === 5) {
        ally.rallied = true;
        this.spawnSparkles(ally.x, ally.y - 45, '#c82828');
        const count = this.getAct5RalliedCount();
        this.addCallout(
          ally.x,
          ally.y - 74,
          `¡${ally.displayName || 'Compañera'} se suma! (${count}/4)`,
          '#e09f3e',
          1.9
        );
      } else {
        for (const other of this.allies) {
          if (!other.rallied && Math.abs(other.x - ally.x) < 160) {
            other.rallied = true;
            this.spawnSparkles(other.x, other.y - 45, '#c82828');
          }
        }
        this.addCallout(ally.x, ally.y - 72, '¡Compañeros reagrupados!', '#e09f3e');
      }
      chiptune.playSfx('rally');
      this.emitHud();
      return;
    }

    if (!item) return;
    this.interactBuffer = 0;

    if (item.kind === 'comrade') {
      this.rescuedIds.add(item.id);
      this.health = Math.min(this.maxHealth, this.health + 1);
      const gained = Math.min(2, this.maxStones - this.stones);
      this.stones += gained;
      chiptune.playSfx('checkpoint');
      this.addCallout(item.x + item.w / 2, item.y - 10, '+1 Salud', '#c82828');
      this.spawnSparkles(item.x + item.w / 2, item.y + 15, '#c82828');
      this.emitHud();
    } else if (item.kind === 'medkit') {
      if (this.health >= this.maxHealth) {
        this.addCallout(item.x + item.w / 2, item.y - 14, 'Vitalidad al máximo', '#e09f3e');
        return;
      }
      this.activatedIds.add(item.id);
      const healed = Math.min(2, this.maxHealth - this.health);
      this.health += healed;
      chiptune.playSfx('pickup_medkit');
      this.addCallout(item.x + item.w / 2, item.y - 14, `+${healed} Vitalidad`, '#78b889');
      this.spawnSparkles(item.x + item.w / 2, item.y + 10, '#78b889');
      this.emitHud();
    } else if (item.kind === 'stone_pile') {
      if (this.stones >= this.maxStones) {
        this.addCallout(
          item.x + item.w / 2,
          item.y - 14,
          this.act.id === 5
            ? 'Cascotes y palos al máximo'
            : this.act.id === 3 || this.act.id === 4
              ? 'Piedras al máximo'
              : 'Adoquines al máximo',
          '#e09f3e'
        );
        return;
      }
      this.usedStonePiles.add(item.id);
      const gained = Math.min(3, this.maxStones - this.stones);
      this.stones += gained;
      chiptune.playSfx('pickup_stone');
      this.addCallout(
        item.x + item.w / 2,
        item.y - 14,
        this.act.id === 5
          ? `+${gained} cascotes y palos`
          : this.act.id === 3 || this.act.id === 4
            ? `+${gained} piedras`
            : `+${gained} adoquines`,
        '#e09f3e'
      );
      this.spawnSparkles(item.x + item.w / 2, item.y + 10, '#c8b8a4');
      this.emitHud();
    } else if (item.kind === 'bomb_stash') {
      this.hasBomb = true;
      chiptune.playSfx('pickup_bomb');
      this.addCallout(item.x + item.w / 2, item.y - 14, 'Artefacto recogido', '#e09f3e');
      this.spawnSparkles(item.x + item.w / 2, item.y + 15, '#e09f3e');
      this.emitHud();
    } else if (item.kind === 'lever') {
      if (this.act.id === 1 && item.id === 'lev1_cordon' && this.rescuedIds.size < 3) {
        chiptune.playSfx('locked');
        this.addCallout(
          item.x + item.w / 2,
          item.y - 16,
          `¡Auxilia a los 3 heridos primero (${this.rescuedIds.size}/3)!`,
          '#e09f3e'
        );
        return;
      }
      this.activatedIds.add(item.id);
      if (item.targetGateId) {
        for (const g of this.gates) {
          if (g.id === item.targetGateId) g.open = true;
        }
      }
      chiptune.playSfx('gate_open');
      this.triggerShake(4, 0.2);
      this.addCallout(
        item.x + item.w / 2,
        item.y - 14,
        this.act.id === 1
          ? '¡Retén policial abierto!'
          : this.act.id === 4
            ? '¡Barrera del retén levantada!'
            : '¡Portón abierto!',
        '#e09f3e'
      );
      this.spawnSparkles(item.x + item.w / 2, item.y + 15, '#e09f3e');
      this.emitHud();
    } else if (item.kind === 'barricade_build') {
      this.activatedIds.add(item.id);
      chiptune.playSfx('gate_open');
      this.triggerShake(4, 0.22);
      this.spawnDust(item.x + item.w / 2, item.y + item.h - 6, 8);
      this.spawnSparkles(item.x + item.w / 2, item.y + 18, '#e09f3e');
      this.addCallout(item.x + item.w / 2, item.y - 16, '¡Barricada obrera levantada!', '#e09f3e');
      this.emitHud();
    } else if (item.kind === 'telegraph_pole') {
        this.activatedIds.add(item.id);
        chiptune.playSfx('wire_cut');
        this.triggerShake(3.2, 0.2);
        this.spawnImpactSparks(item.x + item.w / 2, item.y + 18, this.facing, 14, 'metal');
        this.spawnSparkles(item.x + item.w / 2, item.y + 12, '#e09f3e');
        this.alertLevel = Math.max(0, this.alertLevel - 30);
        if (this.ligaCar.state === 'cooldown') {
          this.ligaCar.timer = Math.max(this.ligaCar.timer, 4.4);
        }
        this.addCallout(
          item.x + item.w / 2,
          item.y - 34,
          '¡Telégrafo cortado! Menos patrullas en el camino',
          '#78b889'
        );
        this.emitHud();
      } else if (item.kind === 'historic_object') {
      this.activatedIds.add(item.id);
      if (item.id === 'hist3_camp') {
        const gained = Math.min(2, this.maxStones - this.stones);
        this.stones += gained;
        this.stamina = this.maxStamina;
        this.staminaExhausted = false;
        chiptune.playSfx('pickup_pamphlet');
        this.spawnSparkles(item.x + item.w / 2, item.y + 16, '#e09f3e');
        this.addCallout(
          item.x + item.w / 2,
          item.y - 20,
          gained > 0 ? `Parte de carreros · +${gained} piedras` : 'Parte de carreros leído',
          '#e09f3e'
        );
        this.clearHeldInputs();
        this.callbacks.onTriggerDialogue([
          {
            speaker: 'narrator',
            name: 'Campamento de Carreros · Ramal de Deseado',
            role: '20 de diciembre de 1921',
            text: 'Sobre la mesa de madera quedan las listas de carreros, peones de playa y los vales firmados por víveres y caballos en las estancias del norte santacruceño.',
          },
          {
            speaker: 'facon',
            name: 'José «Facón Grande» Font',
            role: 'Columna del Norte',
            text: 'Si la columna de Soto viene replegándose desde el centro, nosotros sostenemos las vías entre Tehuelches y Jaramillo para proteger a nuestra gente.',
          },
        ]);
      } else if (item.id === 'hist2_convenio') {
        this.stamina = Math.min(this.maxStamina, this.stamina + 25);
        this.staminaExhausted = false;
        chiptune.playSfx('pickup_pamphlet');
        this.spawnSparkles(item.x + item.w / 2, item.y + 18, '#e09f3e');
        this.addCallout(
          item.x + item.w / 2,
          item.y - 22,
          'Convenio de feb. 1921 incumplido',
          '#e09f3e'
        );
        this.clearHeldInputs();
        this.callbacks.onTriggerDialogue([
          {
            speaker: 'narrator',
            name: 'Cartelera rural · Santa Cruz',
            role: 'Febrero – Octubre de 1921',
            text: 'Aquí estuvo clavado el convenio de febrero de 1921 que la Sociedad Obrera conquistó en la primera huelga: salarios mínimos, velas, botiquines en castellano y camas secas. Apenas partió el 10° de Caballería, los estancieros lo desconocieron.',
          },
          {
            speaker: 'simon',
            name: 'Antonio Soto',
            role: 'Cruce de la Estepa · Octubre de 1921',
            text: 'Lo rasgaron y pegaron encima sus listas negras con los nombres de nuestros delegados. Nos empujaron a esta segunda huelga general en toda Santa Cruz.',
          },
        ]);
      } else if (item.id === 'hist4_bando') {
        const gained = Math.min(2, this.maxStones - this.stones);
        this.stones += gained;
        this.stamina = Math.min(this.maxStamina, this.stamina + 20);
        this.staminaExhausted = false;
        chiptune.playSfx('pickup_pamphlet');
        this.spawnSparkles(item.x + item.w / 2, item.y + 16, '#e09f3e');
        this.addCallout(
          item.x + item.w / 2,
          item.y - 22,
          gained > 0 ? `Bando leído · +${gained} piedras` : 'Bando militar leído',
          '#e09f3e'
        );
        this.clearHeldInputs();
        this.callbacks.onTriggerDialogue([
          {
            speaker: 'narrator',
            name: 'Bando del 10° de Caballería · 7 de diciembre de 1921',
            role: 'Galpones de Estancia La Anita',
            text: 'La proclama oficial promete respetar la vida y otorgar garantías a todo trabajador que deponga las armas y se presente en la estancia.',
          },
          {
            speaker: 'simon',
            name: 'Antonio Soto',
            role: 'Estancia La Anita',
            text: 'Sin testigos ni garantías escritas, entregar las armas aquí es quedar a merced del ejército. Advirtamos a los compañeros antes de romper el cerco.',
          },
        ]);
      } else if (item.id === 'hist4_sobreviviente') {
        this.rescuedIds.add(item.id);
        this.health = Math.min(this.maxHealth, this.health + 1);
        this.stamina = Math.min(this.maxStamina, this.stamina + 25);
        this.staminaExhausted = false;
        chiptune.playSfx('checkpoint');
        this.spawnSparkles(item.x + item.w / 2, item.y + 16, '#c82828');
        this.addCallout(item.x + item.w / 2, item.y - 24, 'Testimonio recogido · +1 Salud', '#e09f3e');
        this.clearHeldInputs();
        this.callbacks.onTriggerDialogue([
          {
            speaker: 'compa',
            name: 'Peón de los corrales',
            role: 'Corrales exteriores · Estancia La Anita',
            text: '¡Soto, no creas una palabra del bando! Creímos en su promesa, entregamos las armas y ni siquiera hubo un juicio: los están fusilando ahí mismo, en las zanjas.',
          },
          {
            speaker: 'compa',
            name: 'Peón de los corrales',
            role: 'Corrales exteriores · Estancia La Anita',
            text: 'Yo alcancé a arrastrarme hasta estas piedras. Escuchame bien: detrás del corral exterior, pasando el pircado de salida, quedaron caballos ensillados listos para ganar las montañas.',
          },
          {
            speaker: 'simon',
            name: 'Antonio Soto',
            role: 'Estancia La Anita',
            text: 'Quédate cubierto entre estas rocas hasta que se aleje la patrulla. Voy hacia el corral exterior; si consigo salir del cerco, no van a poder tapar lo que hicieron en La Anita.',
          },
        ]);
      } else {
        const gained = Math.min(2, this.maxStones - this.stones);
        this.stones += gained;
        this.stamina = this.maxStamina;
        this.staminaExhausted = false;
        for (const other of this.allies) {
          if (!other.rallied && Math.abs(other.x - item.x) < 340) {
            other.rallied = true;
            this.spawnSparkles(other.x, other.y - 45, '#c82828');
          }
        }
        chiptune.playSfx('rally');
        this.spawnSparkles(item.x + item.w / 2, item.y + 10, '#c82828');
        this.addCallout(
          item.x + item.w / 2,
          item.y - 22,
          this.act.id === 1
            ? '¡Bandera de la Sociedad Obrera en alto! (+2 piedras)'
            : '¡Bandera de la FORA en alto! (+2 adoquines)',
          '#c82828',
          1.75
        );
      }
      this.emitHud();
    } else if (item.kind === 'printing_press') {
      this.activatedIds.add(item.id);
      chiptune.playSfx('gate_open');
      for (let i = 0; i < 18; i++) {
        this.particles.push({
          x: item.x + item.w * 0.42,
          y: item.y + item.h * 0.48,
          vx: (Math.random() - 0.5) * 210,
          vy: -100 - Math.random() * 140,
          life: 0.95 + Math.random() * 0.4,
          maxLife: 1.35,
          size: 4 + Math.random() * 2.5,
          color: i % 3 === 0 ? '#c82828' : '#f2e6cf',
          gravity: 160,
          kind: 'chip',
        });
      }
      this.addCallout(
        item.x + item.w / 2,
        item.y - 20,
        this.act.id === 1
          ? '¡Pliego de Condiciones aprobado e impreso!'
          : '¡Rotativa en marcha: Huelga General!',
        '#e09f3e'
      );
      this.shakeTimer = 0;
      this.shakePower = 0;
      this.hitstopTimer = 0;
      this.ended = true;
      chiptune.playSfx('victory');
      const ralliedCount = this.allies.filter((a) => a.rallied).length;
      this.callbacks.onActComplete({
        actId: this.act.id,
        elapsedSeconds: Math.round(this.elapsedSeconds),
        rescuedCount: this.rescuedIds.size,
        ralliedCount,
        checkpointsUsed: this.checkpointsUsed,
        wasDetected: this.wasDetected,
        damageTaken: this.damageTaken,
        difficulty: this.difficulty.id,
        dilemmaOutcome: this.chosenDilemmaOutcome,
      });
    } else if (item.kind === 'estancia_post') {
      this.activatedIds.add(item.id);
      const signed = this.getAct2EstanciasSigned();
      for (const other of this.allies) {
        if (!other.rallied && Math.abs(other.x - item.x) < 950) {
          other.rallied = true;
          this.spawnSparkles(other.x, other.y - 44, '#c82828');
        }
      }
      const cx = item.x + item.w / 2;
      for (const offset of [-88, -56, 58, 92]) {
        this.spawnSparkles(cx + offset, item.y + item.h - 46, '#c82828');
      }
      this.stamina = Math.min(this.maxStamina, this.stamina + 30);
      this.staminaExhausted = false;
      chiptune.playSfx('rally');
      this.spawnSparkles(cx, item.y + 8, '#e09f3e');
      this.addCallout(
        cx,
        item.y - 28,
        `¡Vale firmado! +4 peones · Estancias adheridas: ${signed}/3`,
        '#78b889',
        2.1
      );
      this.emitHud();
    } else if (item.kind === 'retreat_signal') {
      if (this.act3RetreatSignaled) return;
      const cx = item.x + item.w / 2;
      if (!this.act3MgCleared) {
        chiptune.playSfx('locked');
        this.addCallout(
          cx,
          item.y - 22,
          '¡Silenciá primero la ametralladora del tren!',
          '#e09f3e',
          2.0
        );
        return;
      }
      this.act3RetreatSignaled = true;
      const startX = Math.max(2640, this.camX - 45);
      const coats = ['#4f3f31', '#5a4938', '#42352a'];
      // El compañero que esperaba junto a los coirones se levanta primero rumbo al cañadón
      this.act3RetreatRunners.push({
        x: cx,
        y: 600,
        coverX: 5892,
        dir: 1,
        phase: 0.4,
        coat: coats[0],
        crouchedInCover: false,
      });
      for (let i = 1; i < 3; i++) {
        this.act3RetreatRunners.push({
          x: startX - (i - 1) * 44,
          y: 600,
          coverX: 5892 + i * 24,
          dir: 1,
          phase: i * 1.1,
          coat: coats[i],
          crouchedInCover: false,
        });
      }
      this.stamina = Math.min(this.maxStamina, this.stamina + 20);
      this.staminaExhausted = false;
      chiptune.playSfx('rally');
      this.spawnSparkles(cx, item.y + 16, '#78b889');
      this.addCallout(
        cx,
        item.y - 26,
        '¡Vía despejada! Los carreros cruzan hacia el cañadón',
        '#78b889',
        2.6
      );
      this.emitHud();
    } else if (item.kind === 'exit_door' || item.kind === 'escape_boat') {
      this.completeExitInteraction(item);
    }
  }

  private completeExitInteraction(item: Interactable): void {
    if (this.ended) return;
    if (this.act.id === 2 && item.id === 'exit2') {
      const signed = this.getAct2EstanciasSigned();
      if (signed < 3) {
        chiptune.playSfx('locked');
        this.addCallout(
          item.x + item.w / 2,
          item.y - 16,
          `¡Faltan estancias por adherir (${signed}/3)!`,
          '#e09f3e'
        );
        return;
      }
      this.addCallout(
        item.x + item.w / 2,
        item.y - 24,
        '¡Columna reunida para coordinar con el norte!',
        '#78b889'
      );
    }
    if (this.act.id === 4 && item.id === 'exit4_hito') {
      this.facing = -1;
    }
    if (this.act.id === 5 && item.id === 'exit5_comision') {
      if (!this.act5BriefingDone || this.act5Wave < 4 || this.act5CommissionProgress < 0.85) {
        chiptune.playSfx('locked');
        this.addCallout(
          item.x + item.w / 2,
          item.y - 20,
          'Resiste primero las 3 tandas frente a La Catalana',
          '#e09f3e',
          2.0
        );
        return;
      }
    }
    if (this.act.id === 6 && item.id === 'act6_fitzroy_target' && this.act6Phase === 'approach') {
      this.tryThrowAct6Bomb();
      return;
    }
    this.shakeTimer = 0;
    this.shakePower = 0;
    this.hitstopTimer = 0;
    this.ended = true;
    chiptune.playSfx('victory');
    const estanciaWorkers = this.act.id === 2 ? this.getAct2EstanciasSigned() * 4 : 0;
    const ralliedCount = this.allies.filter((a) => a.rallied).length + estanciaWorkers;
    this.callbacks.onActComplete({
      actId: this.act.id,
      elapsedSeconds: Math.round(this.elapsedSeconds),
      rescuedCount:
        this.act.id === 5
          ? this.getAct5RalliedCount()
          : this.act.id === 2
            ? this.getAct2EstanciasSigned()
            : this.act.id === 3
              ? this.act3RetreatSignaled
                ? 1
                : 0
              : this.rescuedIds.size,
      ralliedCount,
      checkpointsUsed: this.checkpointsUsed,
      wasDetected: this.wasDetected,
      damageTaken: this.damageTaken,
      difficulty: this.difficulty.id,
      dilemmaOutcome: this.chosenDilemmaOutcome,
    });
  }

  private damagePlayer(amount: number, sourceX: number): void {
    if (this.invulnTimer > 0 || this.ended) return;
    this.health = Math.max(0, this.health - amount);
    this.damageTaken += amount;
    this.invulnTimer = this.difficulty.invulnDuration;
    this.hurtFlash = 1;
    this.hitstopTimer = 0.055;
    this.triggerShake(9, 0.28);
    chiptune.playSfx('hurt');

    const dir = this.px + PLAYER_W / 2 >= sourceX ? 1 : -1;
    this.vx = dir * 215;
    this.vy = -255;
    this.grounded = false;
    if (this.moveState === 'hang') {
      this.hangTarget = null;
      this.moveState = 'fall';
    }

    for (let i = 0; i < 10; i++) {
      this.particles.push({
        x: this.px + PLAYER_W / 2,
        y: this.py + 26,
        vx: (Math.random() - 0.5) * 180,
        vy: -40 - Math.random() * 140,
        life: 0.45,
        maxLife: 0.45,
        size: 3.5,
        color: '#c82828',
        gravity: 480,
      });
    }

    this.emitHud();

    if (this.health <= 0) {
      this.shakeTimer = 0;
      this.shakePower = 0;
      this.hitstopTimer = 0;
      this.ended = true;
      this.clearHeldInputs();
      this.callbacks.onGameOver();
    }
  }

  private triggerShake(power: number, duration: number): void {
    this.shakePower = Math.max(this.shakePower, power);
    this.shakeTimer = Math.max(this.shakeTimer, duration);
  }

  private spawnDust(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y - 2,
        vx: (Math.random() - 0.5) * 60,
        vy: -15 - Math.random() * 35,
        life: 0.32,
        maxLife: 0.32,
        size: 3,
        color: '#a8967d',
        gravity: 30,
      });
    }
  }

  private spawnWaterSplash(
    x: number,
    y: number,
    count: number,
    mode: 'water' | 'gravel' = 'water'
  ): void {
    for (let i = 0; i < count; i++) {
      const isPebble = mode === 'gravel' ? i % 3 !== 1 : i % 4 === 0;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y - 2,
        vx: (Math.random() - 0.5) * 115,
        vy: (mode === 'gravel' ? -45 : -55) - Math.random() * 78,
        life: 0.32 + Math.random() * 0.14,
        maxLife: 0.46,
        size: isPebble ? 2.4 + Math.random() * 0.8 : 2.2 + Math.random() * 1.4,
        color: isPebble
          ? i % 2 === 0
            ? '#6a6055'
            : '#52493f'
          : i % 2 === 0
            ? '#a8d1e6'
            : '#d8ecf7',
        gravity: 360,
      });
    }
  }

  private spawnImpactSparks(
    x: number,
    y: number,
    normalDir: 1 | -1,
    count: number,
    style: 'metal' | 'stone' | 'parry' | 'ember'
  ): void {
    for (let i = 0; i < count; i++) {
      if (style === 'ember') {
        const life = 0.55 + Math.random() * 0.45;
        this.particles.push({
          kind: 'spark',
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 42,
          vy: -45 - Math.random() * 65,
          life,
          maxLife: life,
          size: 1.5 + Math.random() * 1.3,
          color: i % 2 === 0 ? '#f7b249' : '#e06328',
          glowColor: '#fff0c4',
          gravity: -28,
          drag: 1.4,
        });
        continue;
      }

      const spread = (Math.random() - 0.5) * 1.45;
      const baseAngle = normalDir > 0 ? spread : Math.PI + spread;
      const spd = style === 'stone' ? 65 + Math.random() * 115 : 115 + Math.random() * 185;
      const isSpark = style === 'metal' || style === 'parry' || i % 3 === 0;
      const life = isSpark ? 0.24 + Math.random() * 0.2 : 0.34 + Math.random() * 0.22;

      this.particles.push({
        kind: isSpark ? 'spark' : 'chip',
        x,
        y,
        vx: Math.cos(baseAngle) * spd,
        vy: Math.sin(baseAngle) * spd - (55 + Math.random() * 75),
        life,
        maxLife: life,
        size: isSpark ? 1.5 + Math.random() * 1.1 : 2.2 + Math.random() * 1.4,
        color:
          style === 'metal'
            ? i % 2 === 0
              ? '#ffd275'
              : '#ff9642'
            : style === 'parry'
              ? i % 2 === 0
                ? '#fff1c9'
                : '#e09f3e'
              : isSpark
                ? '#f3c169'
                : '#9c8b78',
        glowColor: isSpark ? '#fff9e6' : undefined,
        gravity: isSpark ? 540 : 620,
        drag: isSpark ? 2.2 : 1.1,
        bounce: true,
      });
    }
  }

  private spawnSparkles(x: number, y: number, color: string): void {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      this.particles.push({
        kind: i % 2 === 0 ? 'spark' : 'circle',
        x,
        y,
        vx: Math.cos(a) * (40 + Math.random() * 80),
        vy: Math.sin(a) * (40 + Math.random() * 80) - 30,
        life: 0.55,
        maxLife: 0.55,
        size: 3.2,
        color,
        glowColor: '#fff4d4',
        gravity: 140,
        drag: 1.5,
      });
    }
  }

  private updateParticles(dt: number): void {
    // Emit subtle ambient rising embers from nearby Patagonian braziers
    if (this.act.id === 1 || this.act.id === 2 || this.act.id === 3 || this.act.id === 4) {
      for (const inter of this.interactables) {
        if (inter.kind !== 'brazier') continue;
        if (Math.abs(inter.x - (this.camX + 640)) < 900 && Math.random() < 7.5 * dt) {
          this.spawnImpactSparks(inter.x + 22, inter.y + 12, 1, 1, 'ember');
        }
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      if (p.drag) {
        const damping = Math.max(0, 1 - p.drag * dt);
        p.vx *= damping;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.bounce && p.y >= 600 && p.vy > 0) {
        p.y = 600;
        p.vy = -p.vy * 0.38;
        p.vx *= 0.68;
      }
    }
  }

  private updateCallouts(dt: number): void {
    for (let i = this.callouts.length - 1; i >= 0; i--) {
      const c = this.callouts[i];
      c.life -= dt;
      c.y += c.vy * dt;
      if (c.life <= 0) {
        this.callouts.splice(i, 1);
      }
    }
  }

  private isAct1TelegraphCut(): boolean {
    return this.act.id === 1 && this.activatedIds.has('tel1_reten');
  }

  private updateLigaCar(dt: number): void {
    if (this.act.id !== 1 || this.ended) return;

    const laneStartX = 6045;
    const laneEndX = 4695;
    const pCenterX = this.px + PLAYER_W / 2;
    const pFootY = this.py + this.currentHeight();
    const inZone4 = pCenterX >= 4710 && pCenterX <= 6045;
    const cut = this.isAct1TelegraphCut();
    const interval = cut ? 8.8 : 5.0;
    const speed = cut ? 335 : 415;

    const car = this.ligaCar;
    if (car.state === 'cooldown') {
      if (!inZone4) {
        car.timer = Math.min(car.timer, cut ? 4.2 : 2.6);
        return;
      }
      car.timer -= dt;
      if (car.timer <= 0) {
        car.state = 'telegraph';
        car.timer = 1.35;
        car.x = laneStartX;
        car.hitPlayerThisPass = false;
        chiptune.playSfx('car_horn');
        const { viewW } = this.getRenderTransform();
        const warnX = Math.min(6010, Math.max(4780, this.camX + viewW - 115));
        this.addCallout(warnX, 505, '¡Auto de la Liga!', '#e09f3e');
      }
    } else if (car.state === 'telegraph') {
      car.timer -= dt;
      const { viewW } = this.getRenderTransform();
      const dustX = Math.min(laneStartX, this.camX + viewW - 6);
      if (Math.random() < 0.55) {
        this.particles.push({
          x: dustX + (Math.random() - 0.5) * 20,
          y: 594 - Math.random() * 14,
          vx: -55 - Math.random() * 75,
          vy: -18 - Math.random() * 34,
          life: 0.48,
          maxLife: 0.48,
          size: 5 + Math.random() * 6,
          color: '#a89c86',
          gravity: 16,
        });
      }
      if (car.timer <= 0) {
        car.state = 'drive';
        car.x = laneStartX;
        car.hitPlayerThisPass = false;
      }
    } else {
      car.x -= speed * dt;
      car.wheelAngle -= (speed * dt) / 16;

      if (Math.random() < 0.72) {
        this.particles.push({
          x: car.x + 52 + Math.random() * 12,
          y: 595 - Math.random() * 6,
          vx: 35 + Math.random() * 55,
          vy: -16 - Math.random() * 30,
          life: 0.45,
          maxLife: 0.45,
          size: 4.5 + Math.random() * 5.5,
          color: '#9c907b',
          gravity: 18,
        });
      }

      // Colisión justa solo contra el jugador (NUNCA empuja aliados ni teletransporta guardias)
      if (!car.hitPlayerThisPass && this.invulnTimer <= 0 && this.dodgeTimer <= 0) {
        const inShadowCover =
          this.stealthState === 'hidden' ||
          (this.crouching &&
            this.act.shadows.some(
              (sh) =>
                pCenterX >= sh.x &&
                pCenterX <= sh.x + sh.w &&
                pFootY >= sh.y &&
                pFootY <= sh.y + sh.h + 6
            ));
        const safeAbove = pFootY <= 552; // subido a fardo/carro o saltando por encima
        const horizOverlap = Math.abs(pCenterX - car.x) < 52;
        if (horizOverlap && !safeAbove && !inShadowCover) {
          car.hitPlayerThisPass = true;
          this.damagePlayer(1, car.x);
          this.triggerShake(5.2, 0.26);
        }
      }

      if (car.x <= laneEndX) {
        car.state = 'cooldown';
        car.timer = interval;
        car.x = laneStartX;
        car.hitPlayerThisPass = false;
      }
    }
  }

  private renderLigaCar(ctx: CanvasRenderingContext2D): void {
    if (this.act.id !== 1) return;
    const car = this.ligaCar;
    if (car.state === 'cooldown') return;

    ctx.save();
    if (car.state === 'telegraph') {
      const pulse = 0.45 + 0.55 * Math.sin(this.worldTime * 16);
      // Franja discreta de alerta a ras del ripio en Zona 4
      ctx.fillStyle = `rgba(216, 132, 42, ${(0.18 + pulse * 0.22).toFixed(3)})`;
      ctx.fillRect(4695, 594, 6045 - 4695, 6);
      ctx.strokeStyle = `rgba(200, 40, 40, ${(0.35 + pulse * 0.35).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([14, 10]);
      ctx.beginPath();
      ctx.moveTo(4695, 594);
      ctx.lineTo(6045, 594);
      ctx.stroke();
      ctx.setLineDash([]);

      // Indicador sutil en el borde derecho visible del camino
      const { viewW } = this.getRenderTransform();
      const edgeX = Math.min(6028, this.camX + viewW - 72);
      ctx.fillStyle = 'rgba(20, 14, 11, 0.86)';
      ctx.strokeStyle = '#e09f3e';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(edgeX - 58, 540, 116, 22, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f5e6cc';
      ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('← AUTO LIGA', edgeX, 554.5);
      ctx.restore();
      return;
    }

    // Automóvil abierto tipo Ford T oscuro de 1920 circulando de derecha a izquierda
    const cx = car.x;
    const gy = 600;
    const bounce = Math.sin(this.worldTime * 28) * 1.1;

    // Sombra bajo el chasis
    ctx.fillStyle = 'rgba(12, 10, 8, 0.48)';
    ctx.beginPath();
    ctx.ellipse(cx, gy - 1, 64, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(cx, gy + bounce);

    // Dos ocupantes de la Liga Patriótica (conductor + acompañante: bombín y brazalete celeste y blanco)
    const drawOccupant = (ox: number, oy: number, isDriver: boolean) => {
      // Abrigo oscuro
      ctx.fillStyle = '#25292e';
      ctx.strokeStyle = '#100d0b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(ox - 8, oy - 22, 16, 24, 3);
      ctx.fill();
      ctx.stroke();
      // Brazalete celeste y blanco de la Liga Patriótica
      ctx.fillStyle = '#5da9e9';
      ctx.fillRect(ox - 6, oy - 13, 12, 2.6);
      ctx.fillStyle = '#f2f4f6';
      ctx.fillRect(ox - 6, oy - 10.4, 12, 2.2);
      ctx.fillStyle = '#5da9e9';
      ctx.fillRect(ox - 6, oy - 8.2, 12, 2.4);
      // Brazo al volante para el conductor
      if (isDriver) {
        ctx.strokeStyle = '#1f2328';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(ox - 4, oy - 14);
        ctx.lineTo(ox - 16, oy - 16);
        ctx.stroke();
      }
      // Cabeza
      ctx.fillStyle = '#d7bfa3';
      ctx.strokeStyle = '#100d0b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(ox - 1, oy - 28, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Bombín oscuro (bowler hat)
      ctx.fillStyle = '#15171a';
      ctx.beginPath();
      ctx.ellipse(ox - 1, oy - 32.5, 9.5, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ox - 1, oy - 33, 6.4, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
    };
    drawOccupant(4, -36, true);
    drawOccupant(30, -37, false);

    // Capota de lona plegada atrás
    ctx.fillStyle = '#2d2823';
    ctx.strokeStyle = '#100d0b';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(38, -58, 22, 14, 4);
    ctx.fill();
    ctx.stroke();

    // Carrocería abierta oscura del Ford T
    ctx.fillStyle = '#1f2327';
    ctx.strokeStyle = '#0f0c0a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-54, -44); // frente superior del capó
    ctx.lineTo(-20, -45); // base parabrisas
    ctx.lineTo(-14, -38); // borde cabina
    ctx.lineTo(48, -42); // respaldo trasero
    ctx.lineTo(54, -22); // cola
    ctx.lineTo(-56, -22); // chasis delantero
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Brillo sutil metálico en capó y puertas
    ctx.fillStyle = '#343b42';
    ctx.fillRect(-51, -42, 29, 5);
    ctx.fillRect(-10, -35, 54, 4);
    ctx.strokeStyle = '#100d0b';
    ctx.lineWidth = 1.1;
    // Líneas de puertas y rejillas laterales del motor
    ctx.beginPath();
    ctx.moveTo(-12, -37);
    ctx.lineTo(-12, -23);
    ctx.moveTo(16, -38);
    ctx.lineTo(16, -23);
    for (let vx = -45; vx <= -28; vx += 4.5) {
      ctx.moveTo(vx, -36);
      ctx.lineTo(vx, -27);
    }
    ctx.stroke();

    // Volante
    ctx.strokeStyle = '#100d0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-18, -40);
    ctx.lineTo(-10, -52);
    ctx.stroke();

    // Parabrisas vertical con marco metálico
    ctx.fillStyle = 'rgba(182, 206, 220, 0.42)';
    ctx.strokeStyle = '#14171a';
    ctx.lineWidth = 2.2;
    ctx.fillRect(-21, -67, 4, 23);
    ctx.strokeRect(-21, -67, 4, 23);

    // Radiador vertical de bronce/latón en el frente izquierdo
    ctx.fillStyle = '#9c7c3e';
    ctx.strokeStyle = '#100d0b';
    ctx.lineWidth = 1.5;
    ctx.fillRect(-58, -47, 7, 26);
    ctx.strokeRect(-58, -47, 7, 26);
    ctx.fillStyle = '#c9a659';
    ctx.fillRect(-57, -49, 5, 3);

    // Faro delantero con haz diurno muy suave
    ctx.fillStyle = '#efe0a8';
    ctx.strokeStyle = '#100d0b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(-59, -36, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const beam = ctx.createLinearGradient(-62, -36, -128, -36);
    beam.addColorStop(0, 'rgba(244, 226, 168, 0.28)');
    beam.addColorStop(1, 'rgba(244, 226, 168, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(-62, -40);
    ctx.lineTo(-128, -54);
    ctx.lineTo(-128, -16);
    ctx.lineTo(-62, -32);
    ctx.closePath();
    ctx.fill();

    // Guardabarros curvos y estribo lateral
    ctx.fillStyle = '#14171a';
    ctx.strokeStyle = '#090807';
    ctx.lineWidth = 1.6;
    ctx.fillRect(-26, -19, 54, 4.5);
    ctx.strokeRect(-26, -19, 54, 4.5);
    ctx.beginPath();
    ctx.arc(-38, -17, 19, Math.PI * 1.05, Math.PI * 1.9);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#14171a';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(36, -17, 19, Math.PI * 1.1, Math.PI * 1.95);
    ctx.stroke();

    // Ruedas de rayos giratorias de época
    const drawSpokedWheel = (wx: number) => {
      ctx.save();
      ctx.translate(wx, -16);
      ctx.rotate(car.wheelAngle);
      ctx.strokeStyle = '#12100e';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.arc(0, 0, 14.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#5e4b36';
      ctx.lineWidth = 1.6;
      for (let s = 0; s < 8; s++) {
        const ang = (s * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * 12.5, Math.sin(ang) * 12.5);
        ctx.stroke();
      }
      ctx.fillStyle = '#b8934a';
      ctx.beginPath();
      ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawSpokedWheel(-38);
    drawSpokedWheel(36);

    ctx.restore();
  }

  private updatePatagoniaWind(dt: number): void {
    if (this.act.id !== 1 && this.act.id !== 2) {
      this.windPhase = 'calm';
      this.windStrength = 0;
      return;
    }

    this.windTimer -= dt;
    if (this.windPhase === 'calm') {
      this.windStrength = Math.max(0, this.windStrength - dt * 1.4);
      if (this.windTimer <= 0) {
        this.windPhase = 'warning';
        this.windTimer = 1.5;
        // Predomina viento austral de frente (-1), alternando periódicamente a favor (+1)
        this.windDir = this.windGustCount % 3 === 1 ? 1 : -1;
      }
    } else if (this.windPhase === 'warning') {
      this.windStrength += (0.32 - this.windStrength) * Math.min(1, dt * 3.2);
      if (this.windTimer <= 0) {
        this.windPhase = 'gust';
        const gustDur = 5.2 + Math.random() * 0.9;
        this.windTimer = gustDur;
        chiptune.playWindGust(gustDur, 1);
      }
    } else {
      this.windStrength += (1 - this.windStrength) * Math.min(1, dt * 3.6);
      if (this.windTimer <= 0) {
        this.windPhase = 'calm';
        this.windTimer = 9.2 + Math.random() * 2.8;
        this.windGustCount += 1;
      }
    }
  }

  private updateAmbient(dt: number): void {
    const { viewW, viewH } = this.getRenderTransform();
    const rawCamDelta = this.camX - this.lastWeatherCamX;
    this.lastWeatherCamX = this.camX;
    const camDelta = Math.max(-80, Math.min(80, rawCamDelta));
    const wrapW = viewW + 140;

    const isPatagoniaWindAct = this.act.id === 1 || this.act.id === 2;
    const act1Breeze =
      isPatagoniaWindAct
        ? this.windDir * (28 + 14 * Math.sin(this.worldTime * 0.5) + this.windStrength * 290)
        : this.act.id === 3 || this.act.id === 4
          ? -54 - 20 * Math.sin(this.worldTime * 0.65)
          : -26 - 18 * Math.sin(this.worldTime * 0.45);
    const galeFactor = 1;

    for (const p of this.weatherParticles) {
      // Parallax offset when camera follows the player
      p.x -= camDelta * p.depth * 0.55;

      if (p.kind === 'leaf') {
        const gustYScale = isPatagoniaWindAct ? Math.max(0.25, 1 - this.windStrength * 0.65) : 1;
        p.x += (p.vx + act1Breeze * p.depth + Math.sin(this.worldTime * 2.2 + p.phase) * 16) * dt;
        p.y += (p.vy * gustYScale + Math.cos(this.worldTime * 2.8 + p.phase) * 10 * gustYScale) * dt;
      } else if (p.kind === 'ember_dust') {
        p.x += (p.vx + act1Breeze * (isPatagoniaWindAct ? 0.82 : 0.45) + Math.sin(this.worldTime * 1.1 + p.phase) * 12) * dt;
        p.y += p.vy * dt;
      } else if (p.kind === 'wind_streak') {
        p.x += p.vx * galeFactor * dt;
        p.y += (p.vy + Math.sin(this.worldTime * 3.6 + p.phase) * 26) * dt;
      } else if (p.kind === 'snow') {
        p.x += p.vx * galeFactor * dt;
        p.y += (p.vy + Math.sin(this.worldTime * 2.5 + p.phase) * 24) * dt;
      } else if (p.kind === 'frost_dust') {
        p.x += (p.vx * (0.65 + galeFactor * 0.55) + Math.sin(this.worldTime * 2.1 + p.phase) * 22) * dt;
        p.y += (p.vy + Math.cos(this.worldTime * 2.9 + p.phase) * 18) * dt;
      } else if (p.kind === 'dust_mote') {
        p.x += (p.vx + Math.sin(this.worldTime * 1.3 + p.phase) * 14) * dt;
        p.y += (p.vy + Math.cos(this.worldTime * 1.1 + p.phase) * 10) * dt;
      } else {
        p.x += (p.vx + Math.sin(this.worldTime * 0.9 + p.phase) * 12) * dt;
        p.y += (p.vy + Math.cos(this.worldTime * 0.7 + p.phase) * 6) * dt;
      }

      if (p.y > viewH + 20) {
        p.y = -20;
        p.x = Math.random() * wrapW - 70;
      } else if (p.y < -25) {
        p.y = viewH + 15;
      }

      if (p.x < -70) {
        p.x = ((p.x + 70) % wrapW + wrapW) % wrapW - 70;
      } else if (p.x > viewW + 70) {
        p.x = ((p.x + 70) % wrapW) - 70;
      }
    }
  }

  private getRenderTransform(): { scale: number; viewW: number; viewH: number; offsetY: number } {
    const cw = this.canvas.width || 1280;
    const ch = this.canvas.height || 720;
    const baseScale = ch / LOGICAL_HEIGHT;
    const isPortrait = ch > cw;

    let scale: number;
    if (this.isPhoneMode) {
      if (isPortrait) {
        // Portrait phones: zoom ~1.46x closer (520 logical px wide) so characters & threats are clearly readable
        scale = cw / 520;
      } else {
        // Landscape phones: zoom ~1.42x closer while keeping at least 780 logical px of horizontal look-ahead
        const targetScale = baseScale * 1.42;
        const maxZoomForWidth = cw / 780;
        scale = Math.max(baseScale, Math.min(targetScale, maxZoomForWidth));
      }
    } else {
      // Desktop & tablets keep classic full-height framing
      const minViewW = 760;
      scale = cw / baseScale < minViewW ? cw / minViewW : baseScale;
    }

    const viewW = scale > 0 ? cw / scale : 1280;
    const viewH = scale > 0 ? ch / scale : LOGICAL_HEIGHT;
    const offsetY =
      viewH < LOGICAL_HEIGHT
        ? -this.camY
        : Math.max(0, (viewH - LOGICAL_HEIGHT) * 0.44);
    return { scale, viewW, viewH, offsetY };
  }

  private getViewWidth(): number {
    return this.getRenderTransform().viewW;
  }

  private getCameraTargets(): { targetCamX: number; targetCamY: number; targetLookAhead: number } {
    const { viewW, viewH } = this.getRenderTransform();
    const cw = this.canvas.width || 1280;
    const ch = this.canvas.height || 720;
    const isPortrait = ch > cw;

    const targetLookAhead = this.isPhoneMode
      ? this.facing * viewW * (isPortrait ? 0.14 : 0.085)
      : 0;

    const baseAnchorX = this.isPhoneMode ? viewW * 0.5 - this.camLookAhead : viewW * 0.38;
    const targetCamX = Math.max(
      0,
      Math.min(Math.max(0, this.act.worldWidth - viewW), this.px + PLAYER_W / 2 - baseAnchorX)
    );

    const maxCamY = Math.max(0, LOGICAL_HEIGHT - viewH);
    const targetCamY =
      viewH < LOGICAL_HEIGHT
        ? Math.max(0, Math.min(maxCamY, this.py + 30 - viewH * 0.62))
        : 0;

    return { targetCamX, targetCamY, targetLookAhead };
  }

  private snapCamera(): void {
    const { viewW, viewH } = this.getRenderTransform();
    const cw = this.canvas.width || 1280;
    const ch = this.canvas.height || 720;
    const isPortrait = ch > cw;
    this.camLookAhead = this.isPhoneMode
      ? this.facing * viewW * (isPortrait ? 0.14 : 0.085)
      : 0;
    const { targetCamX, targetCamY } = this.getCameraTargets();
    this.camX = targetCamX;
    this.camY = viewH < LOGICAL_HEIGHT ? targetCamY : 0;
    this.lastWeatherCamX = this.camX;
  }

  private updateCamera(dt: number): void {
    const { targetCamX, targetCamY, targetLookAhead } = this.getCameraTargets();
    this.camLookAhead += (targetLookAhead - this.camLookAhead) * Math.min(1, dt * 3.8);
    this.camX += (targetCamX - this.camX) * Math.min(1, dt * 7.5);
    this.camY += (targetCamY - this.camY) * Math.min(1, dt * 6.5);
  }

  private emitHud(): void {
    const { prompt } = this.getNearbyInteractable();
    let objectiveText = this.act.objectiveSummary;
    if (this.act.id === 1) {
      if (this.rescuedIds.size < 3) {
        objectiveText = `Asiste a los 3 compañeros heridos (${this.rescuedIds.size}/3) para abrir el retén policial`;
      } else if (!this.activatedIds.has('lev1_cordon')) {
        objectiveText = 'Compañeros a salvo (3/3) · Abre el retén policial con la palanca y avanza a la Sociedad Obrera';
      } else if (!this.activatedIds.has('press1_1')) {
        objectiveText = 'Retén abierto · Llega a la Sociedad Obrera y aprueba el Pliego de Condiciones [E]';
      } else {
        objectiveText = '¡Pliego de Condiciones aprobado e impreso!';
      }
    } else if (this.act.id === 2) {
      const signed = this.getAct2EstanciasSigned();
      if (signed < 3) {
        objectiveText = `Estancias adheridas y vales firmados: ${signed}/3 · Recorre la estepa [E]`;
      } else {
        objectiveText =
          'Estancias adheridas y vales firmados: 3/3 · Reúne la columna para coordinar con el norte [E]';
      }
    } else if (this.act.id === 3) {
      if (this.px < 2500) {
        objectiveText = 'Campamento de Carreros · Reagrupa a los peones [E] y avanza hacia Estación Tehuelches';
      } else if (this.px < 5600) {
        objectiveText = !this.act3RevolverPickedUp
          ? 'Estación Tehuelches · Avanza para recibir el revólver y cubrite de la ametralladora [S]'
          : !this.act3MgCleared
            ? 'Estación Tehuelches · Silencia la ametralladora del tren (revólver o flanqueo por los techos)'
            : !this.act3RetreatSignaled
              ? '¡Ametralladora silenciada! Da la señal de repliegue [E] hacia el cañadón'
              : '¡Vía despejada! Cruza con los carreros hacia el cañadón';
      } else if (this.px < 7800) {
        objectiveText = 'Repliegue al Cañadón · Avanza a pie cubriéndote entre rocas y coirones hacia Jaramillo';
      } else {
        objectiveText = 'Andén de Estación Jaramillo · Llega a la estación para parlamentar [E]';
      }
    } else if (this.act.id === 4) {
      if (this.px < 2300) {
        objectiveText = 'Estancia La Anita · Lee el bando militar [E] y resuelve la asamblea';
      } else if (this.px < 4400) {
        objectiveText = this.rescuedIds.has('hist4_sobreviviente')
          ? 'Corrales Exteriores · Avanza detrás del corral exterior donde esperan los caballos [E]'
          : 'Corrales Exteriores · Atraviesa el cerco militar y habla con el sobreviviente [E]';
      } else if (this.px < 12200) {
        objectiveText = 'Precordillera · Salta las zanjas [Espacio], bajá al trote en los vados y deja atrás al 10°';
      } else {
        objectiveText = 'Retén Fronterizo · Desmontá [E], abre la barrera a pie y cruza el Hito hacia Chile [E]';
      }
    } else if (this.act.id === 5) {
      if (!this.act5BriefingDone) {
        if (this.px < 1340) {
          objectiveText = 'Puerto San Julián · Llega con sigilo al zaguán de La Catalana';
        } else {
          objectiveText = 'Entrada de La Catalana · Acércate a Paulina Rovira en el zaguán';
        }
      } else if (this.act5Wave >= 1 && this.act5Wave <= 3) {
        const barMax = this.getAct5BarricadeMaxHp();
        const modeInfo =
          this.act5DefenseMode === 'barricade'
            ? this.act5BarricadeHp > 0
              ? ` · Tranca ${this.act5BarricadeHp}/${barMax}`
              : ' · Tranca caída'
            : ' · Línea firme';
        objectiveText = `Resiste frente a La Catalana · Tanda ${this.act5Wave}/3${modeInfo}${
          this.act5Breaches > 0 ? ` · Portón ${this.act5Breaches}/3` : ''
        }`;
      } else {
        objectiveText = 'Frente de La Catalana · Llega la comisión policial armada';
      }
    } else if (this.act.id === 6) {
      if (this.px < 1980) {
        objectiveText =
          'Calles de Pacífico · Oculta el paquete de las paradas policiales rumbo a Fitz Roy';
      } else if (this.act6Phase === 'approach') {
        if (this.act6VarelaX >= 3040) {
          objectiveText = this.isAct6GirlInDangerZone()
            ? '¡Varela llega a Av. Santa Fe! Esperá a la niña y actúa rápido'
            : '¡Varela se acerca a Santa Fe! Lanza el paquete ya [E / Q]';
        } else {
          objectiveText = this.isAct6GirlInDangerZone()
            ? 'Fitz Roy 2461 · ¡Esperá! Hay una niña en la vereda antes de lanzar'
            : 'Fitz Roy 2461 · Vereda despejada: lanza el paquete sobre Varela [E / Q]';
        }
      } else if (this.act6Phase === 'after_blast') {
        objectiveText = `¡Estallido en Fitz Roy! Remata con el Colt (${this.bulletsLeft} balas) · Agente en ${Math.max(1, Math.ceil(this.act6SprintTimer))}s`;
      } else {
        objectiveText = 'Fitz Roy 2461 · El agente de la esquina llega para la detención';
      }
    }

    const cp = this.act.checkpoints[this.activeCheckpointIdx];
    const estanciaWorkers = this.act.id === 2 ? this.getAct2EstanciasSigned() * 4 : 0;
    const ralliedCount = this.allies.filter((a) => a.rallied).length + estanciaWorkers;
    const pCenterX = this.px + PLAYER_W / 2;
    const pCenterY = this.py + this.currentHeight() / 2;
    const nearbyGuardInMelee = this.guards.some(
      (g) => !g.defeated && Math.abs(g.x - pCenterX) < 92 && Math.abs(g.y - 30 - pCenterY) < 62
    );

    this.callbacks.onHudUpdate({
      actId: this.act.id,
      actTitle: `${this.act.roman}: ${this.act.title}`,
      sceneName: cp ? cp.sceneName : this.act.title,
      health: this.health,
      maxHealth: this.maxHealth,
      stones: this.stones,
      maxStones: this.maxStones,
      alliesActive: ralliedCount,
      defeatedGuards: this.defeatedGuards,
      warmth: Math.round(this.warmth),
      hasWarmth: Boolean(this.act.hasWarmthMechanic),
      stamina: Math.round(this.horse?.mounted ? this.horseStamina : this.stamina),
      maxStamina: this.horse?.mounted ? this.horseMaxStamina : this.maxStamina,
      staminaExhausted: this.horse?.mounted ? this.horseExhausted : this.staminaExhausted,
      paceMode: this.paceMode,
      stealthState: this.stealthState,
      alertLevel: Math.round(this.alertLevel),
      objectiveText,
      promptLabel: prompt,
      checkpointIndex: this.activeCheckpointIdx + 1,
      totalCheckpoints: this.act.checkpoints.length,
      hasBomb: this.hasBomb,
      carriageHit: this.carriageHit,
      rescuedCount: this.rescuedIds.size,
      totalRescues: this.act.id === 1 ? 3 : 0,
      elapsedSeconds: Math.round(this.elapsedSeconds),
      checkpointsUsed: this.checkpointsUsed,
      difficultyLabel: this.difficulty.shortLabel,
      pamphletsCollectedInAct: this.act.pamphlets.filter((p) => this.collectedPamphlets.has(p.id)).length,
      pamphletsTotalInAct: this.act.pamphlets.length,
      keysHeld: this.collectedKeys.size,
      keysTotal: 0,
      ammoKind: this.act.ammoVariant ?? 'stone',
      coalitionCount: 0,
      coalitionTotal: 0,
      nearbyGuardInMelee,
      windPhase: this.act.id === 1 || this.act.id === 2 ? this.windPhase : 'calm',
      windDir: this.act.id === 1 || this.act.id === 2 ? this.windDir : -1,
      isMounted: Boolean(this.horse?.mounted),
      canWhistleHorse:
        Boolean(this.horse) &&
        !this.horse!.mounted &&
        (this.act.id === 2 || (this.act.id === 4 && this.px + PLAYER_W / 2 >= 4250)) &&
        Math.abs(this.px + PLAYER_W / 2 - this.horse!.x) > 95,
      bullets: this.bulletsLeft,
      maxBullets: this.maxBullets,
      act3MgCleared: this.act3MgCleared,
      act3RetreatSignaled: this.act3RetreatSignaled,
    });
  }

  // ==================== ROTOSCOPED 2-BONE SKELETAL KINEMATICS & RENDERING ====================

  private computePose(opts: {
    mode: 'idle' | 'walk' | 'run' | 'jump' | 'fall' | 'hang' | 'climb' | 'crouch' | 'stun';
    phase: number;
    throwTimer?: number;
    meleeTimer?: number;
    climbProgress?: number;
    hasFlag?: boolean;
    carryingLantern?: boolean;
    creeping?: boolean;
    batonWindup?: number;
    aiming?: boolean;
    aimAngle?: number;
  }): SkeletalPose {
    const p: SkeletalPose = {
      hipDrop: 0,
      torsoLean: 0.04,
      frontHip: -0.1,
      frontKnee: 0.14,
      backHip: 0.16,
      backKnee: 0.16,
      frontShoulder: 0.12,
      frontElbow: -0.25,
      backShoulder: -0.1,
      backElbow: -0.2,
      headTilt: 0,
    };

    if (opts.mode === 'idle') {
      const breath = Math.sin(opts.phase) * 0.04;
      p.hipDrop = Math.sin(opts.phase) * 0.6;
      p.torsoLean = 0.05 + breath * 0.4;
      p.frontShoulder = 0.14 + breath;
      p.frontElbow = -0.35;
      p.backShoulder = -0.08 - breath;
      p.backElbow = -0.22;
    } else if (opts.mode === 'walk') {
      // Measured, upright patrol walk for officers sweeping with a lantern
      const t = opts.phase;
      const s1 = Math.sin(t);
      const s2 = Math.sin(t + Math.PI);
      const lift1 = Math.max(0, Math.cos(t));
      const lift2 = Math.max(0, Math.cos(t + Math.PI));

      p.hipDrop = Math.abs(Math.cos(t)) * 1.1;
      p.torsoLean = 0.04;
      p.headTilt = 0.02;

      p.frontHip = s1 * 0.44 - 0.03;
      p.frontKnee = 0.08 + lift1 * 0.44;
      p.backHip = s2 * 0.44 - 0.03;
      p.backKnee = 0.08 + lift2 * 0.44;

      if (opts.carryingLantern) {
        p.frontShoulder = -0.78 + Math.sin(t) * 0.03;
        p.frontElbow = -0.78;
      } else {
        p.frontShoulder = -s1 * 0.32;
        p.frontElbow = -0.26 - Math.max(0, -s1) * 0.15;
      }
      p.backShoulder = -s2 * 0.28;
      p.backElbow = -0.22;
    } else if (opts.mode === 'run') {
      // Prince-of-Persia rotoscoped stride: sharp knee recovery + heel reach + counter-arm swing
      const t = opts.phase;
      const s1 = Math.sin(t);
      const s2 = Math.sin(t + Math.PI);
      const lift1 = Math.max(0, Math.cos(t));
      const lift2 = Math.max(0, Math.cos(t + Math.PI));

      p.hipDrop = Math.abs(Math.cos(t)) * 3.2;
      p.torsoLean = 0.25;
      p.headTilt = -0.1;

      p.frontHip = s1 * 0.85 - 0.12;
      p.frontKnee = 0.18 + lift1 * 1.15;
      p.backHip = s2 * 0.85 - 0.12;
      p.backKnee = 0.18 + lift2 * 1.15;

      p.frontShoulder = -s1 * 0.78;
      p.frontElbow = -0.75 - Math.max(0, -s1) * 0.35;
      p.backShoulder = -s2 * 0.78;
      p.backElbow = -0.75 - Math.max(0, -s2) * 0.35;
    } else if (opts.mode === 'jump') {
      p.torsoLean = 0.22;
      p.frontHip = 0.98;
      p.frontKnee = 1.25;
      p.backHip = -0.58;
      p.backKnee = 0.42;
      p.frontShoulder = -1.35;
      p.frontElbow = -0.45;
      p.backShoulder = 0.55;
      p.backElbow = -0.4;
    } else if (opts.mode === 'fall') {
      p.torsoLean = 0.14;
      p.frontHip = 0.58;
      p.frontKnee = 0.88;
      p.backHip = -0.34;
      p.backKnee = 0.65;
      p.frontShoulder = -1.85;
      p.frontElbow = -0.3;
      p.backShoulder = -1.45;
      p.backElbow = -0.45;
    } else if (opts.mode === 'hang') {
      const sway = Math.sin(this.worldTime * 3.2) * 0.1;
      p.torsoLean = 0.06 + sway * 0.3;
      p.frontShoulder = -2.85;
      p.frontElbow = -0.18;
      p.backShoulder = -2.72;
      p.backElbow = -0.22;
      p.frontHip = 0.12 + sway;
      p.frontKnee = 0.25;
      p.backHip = -0.06 + sway;
      p.backKnee = 0.45;
    } else if (opts.mode === 'climb') {
      const c = opts.climbProgress ?? 0.5;
      p.torsoLean = 0.35 * (1 - c) + 0.12;
      p.frontShoulder = -2.4 + c * 1.6;
      p.frontElbow = -1.4 + c * 0.6;
      p.backShoulder = -2.2 + c * 1.5;
      p.backElbow = -1.3 + c * 0.5;
      p.frontHip = 1.1 - c * 0.7;
      p.frontKnee = 1.5 - c * 1.1;
      p.backHip = -0.25 + c * 0.2;
      p.backKnee = 0.65 - c * 0.4;
    } else if (opts.mode === 'crouch') {
      // One-knee-down kneeling crouch: back knee on the cobblestones, front foot planted at ~90 deg
      const creep = opts.creeping ? Math.sin(opts.phase) * 0.18 : 0;
      p.hipDrop = 14.5;
      p.torsoLean = 0.32;
      p.headTilt = -0.18;
      p.frontHip = 1.46 + creep;
      p.frontKnee = 1.42;
      p.backHip = -0.14 - creep;
      p.backKnee = 1.38;
      p.frontShoulder = -0.35 + creep;
      p.frontElbow = -0.95;
      p.backShoulder = 0.28 - creep;
      p.backElbow = -0.65;
    } else if (opts.mode === 'stun') {
      const wobble = Math.sin(this.worldTime * 11) * 0.08;
      p.hipDrop = 14.5;
      p.torsoLean = 0.45 + wobble;
      p.headTilt = 0.24;
      p.frontHip = 1.42;
      p.frontKnee = 1.38;
      p.backHip = -0.14;
      p.backKnee = 1.38;
      p.frontShoulder = -1.2;
      p.frontElbow = -1.45;
      p.backShoulder = -1.0;
      p.backElbow = -1.4;
    }

    // Overlay 3-stage Prince-of-Persia Melee Lunge
    if (opts.meleeTimer && opts.meleeTimer > 0) {
      const t = opts.meleeTimer;
      if (t > 0.23) {
        // Stage 1: Windup coil
        p.torsoLean = -0.24;
        p.frontHip = -0.35;
        p.frontKnee = 0.45;
        p.frontShoulder = 0.85;
        p.frontElbow = -1.35;
      } else if (t > 0.1) {
        // Stage 2: Explosive forward lunge punch/shove
        p.hipDrop = 6;
        p.torsoLean = 0.42;
        p.headTilt = -0.15;
        p.frontHip = 0.85;
        p.frontKnee = 0.85;
        p.backHip = -0.68;
        p.backKnee = 0.16;
        p.frontShoulder = -1.52;
        p.frontElbow = -0.05;
        p.backShoulder = 0.72;
        p.backElbow = -0.85;
      } else {
        // Stage 3: Follow-through recovery
        p.hipDrop = 3;
        p.torsoLean = 0.22;
        p.frontShoulder = -1.05;
        p.frontElbow = -0.35;
      }
    }

    // Overlay Stone Pitching / Throw animation
    if (opts.throwTimer && opts.throwTimer > 0) {
      const wt = opts.throwTimer / 0.26;
      if (wt > 0.6) {
        p.torsoLean = -0.22;
        p.frontShoulder = -2.45;
        p.frontElbow = -0.95;
      } else {
        p.torsoLean = 0.34;
        p.frontShoulder = -0.45 - wt * 1.4;
        p.frontElbow = -0.15;
      }
    }

    if (opts.hasFlag) {
      p.frontShoulder = -1.48;
      p.frontElbow = -0.55;
    }

    if (opts.batonWindup && opts.batonWindup > 0) {
      p.torsoLean = -0.18;
      p.frontShoulder = -2.35;
      p.frontElbow = -0.45;
    }

    if (opts.aiming) {
      const pitch = opts.aimAngle ?? 0;
      p.torsoLean = 0.08 + pitch * 0.14;
      p.headTilt = pitch * 0.45;
      p.frontShoulder = -1.42 + pitch;
      p.frontElbow = -0.12;
      p.backShoulder = -1.05 + pitch * 0.88;
      p.backElbow = -0.55;
    }

    return p;
  }

  private render(): void {
    const ctx = this.ctx;
    const cw = this.canvas.width;
    const ch = this.canvas.height;
    if (cw === 0 || ch === 0) return;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cw, ch);

    const { scale, viewW, viewH, offsetY } = this.getRenderTransform();

    ctx.save();
    ctx.scale(scale, scale);

    let sx = 0;
    let sy = 0;
    if (this.shakeTimer > 0 && !this.ended && !this.paused) {
      const decay = this.shakeTimer * 2;
      sx = (Math.random() - 0.5) * this.shakePower * Math.min(1, decay);
      sy = (Math.random() - 0.5) * this.shakePower * Math.min(1, decay);
    }

    this.renderBackdrop(ctx, viewW, viewH, offsetY);

    ctx.save();
    ctx.translate(-this.camX + sx, offsetY + sy);

    this.renderAct4BackgroundEscort(ctx);
    this.renderShadows(ctx);
    this.renderAct1StrikeAtmosphere(ctx);
    this.renderAct5LaCatalana(ctx);
    this.renderAct6FitzRoy(ctx);
    this.renderCheckpoints(ctx);
    this.renderPlatforms(ctx);
    this.renderHazards(ctx);
    this.renderGates(ctx);
    this.renderInteractables(ctx);
    this.renderLooseStones(ctx);
    this.renderKeyDrops(ctx);
    this.renderPamphlets(ctx);
    this.renderCarriage(ctx);
    this.renderCivilians(ctx);
    this.renderAllies(ctx);
    this.renderGuards(ctx);
    this.renderAct3MachineGunPost(ctx);
    this.renderCavalry(ctx);
    this.renderMountedPatrols(ctx);
    this.renderLigaCar(ctx);
    if (this.horse && !this.horse.mounted) {
      this.renderHorseEntity(ctx, false);
    }
    this.renderPlayer(ctx);
    this.renderCoverForeground(ctx);
    this.renderAimTrajectory(ctx);
    this.renderThrownStones(ctx);
    this.renderBombProjectile(ctx);
    this.renderTrainBurstTelegraph(ctx);
    this.renderBullets(ctx);
    this.renderParticles(ctx);
    this.renderSearchlights(ctx);
    this.renderAct4DitchGuardBubble(ctx);
    this.renderCallouts(ctx);

    ctx.restore();

    this.renderAmbient(ctx, viewW, viewH, offsetY);
    this.renderVignette(ctx, viewW, viewH);

    ctx.restore();
  }

  private renderBackdrop(ctx: CanvasRenderingContext2D, viewW: number, viewH: number, offsetY: number): void {
    const grad = ctx.createLinearGradient(0, 0, 0, offsetY + LOGICAL_HEIGHT);
    grad.addColorStop(0, this.act.palette.skyTop);
    grad.addColorStop(1, this.act.palette.skyBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, viewW, viewH);

    if (this.backdropLoaded && this.backdropImg) {
      const img = this.backdropImg;
      // En Acto III y Acto Extra I recortamos los márgenes claros externos de las láminas
      const sx =
        this.act.id === 3
          ? Math.round(img.width * 0.05)
          : this.act.id === 5
            ? Math.round(img.width * 0.015)
            : 0;
      const sy =
        this.act.id === 3
          ? Math.round(img.height * 0.055)
          : this.act.id === 5
            ? Math.round(img.height * 0.195)
            : 0;
      const sw =
        this.act.id === 3
          ? Math.round(img.width * 0.90)
          : this.act.id === 5
            ? Math.round(img.width * 0.97)
            : img.width;
      const sh =
        this.act.id === 3
          ? Math.round(img.height * 0.89)
          : this.act.id === 5
            ? Math.round(img.height * 0.59)
            : img.height;
      const aspect = sw / sh;

      ctx.save();
      if (
        this.act.id === 1 ||
        this.act.id === 2 ||
        this.act.id === 3 ||
        this.act.id === 4 ||
        this.act.id === 5 ||
        this.act.id === 6
      ) {
        // Paneo panorámico continuo sin espejo duro para que nubes y horizonte no se vean simétricos
        const minW = Math.max(viewW * 1.24, LOGICAL_HEIGHT * aspect * 1.22);
        const drawW = minW;
        const drawH = drawW / aspect;
        const drawY = offsetY + Math.min(0, (LOGICAL_HEIGHT - drawH) * 0.42);
        const maxCam = Math.max(1, this.act.worldWidth - viewW);
        const progress = Math.max(0, Math.min(1, this.camX / maxCam));
        const panX = -(drawW - viewW) * progress;
        ctx.globalAlpha = 0.88;
        ctx.drawImage(img, sx, sy, sw, sh, panX, drawY, drawW, drawH);
      } else {
        const drawH = LOGICAL_HEIGHT;
        const drawW = drawH * aspect;
        const parallaxOffset = -(this.camX * 0.22) % drawW;
        ctx.globalAlpha = 0.78;
        for (let x = parallaxOffset; x < viewW + drawW; x += drawW) {
          const tileIndex = Math.floor((x - parallaxOffset) / drawW);
          if (tileIndex % 2 === 1) {
            ctx.save();
            ctx.translate(x + drawW, offsetY);
            ctx.scale(-1, 1);
            ctx.drawImage(img, 0, 0, drawW, drawH);
            ctx.restore();
          } else {
            ctx.drawImage(img, x, offsetY, drawW, drawH);
          }
        }
      }
      ctx.restore();

      // Seamless top sky fade & bottom ground extension on tall portrait screens
      if (offsetY > 0) {
        const topFade = ctx.createLinearGradient(0, offsetY - 2, 0, offsetY + 90);
        topFade.addColorStop(0, this.act.palette.skyTop);
        topFade.addColorStop(1, 'rgba(14, 12, 11, 0)');
        ctx.fillStyle = topFade;
        ctx.fillRect(0, offsetY - 2, viewW, 92);
      }

      const scrim = ctx.createLinearGradient(0, offsetY, 0, offsetY + LOGICAL_HEIGHT);
      if (this.act.id === 1) {
        // Luz diurna nublada austral en Río Gallegos (deja lucir limpia la ilustración)
        scrim.addColorStop(0, 'rgba(18, 22, 26, 0.16)');
        scrim.addColorStop(0.65, 'rgba(18, 17, 15, 0.1)');
        scrim.addColorStop(1, 'rgba(18, 15, 13, 0.34)');
      } else if (this.act.id === 2) {
        // Atardecer austral ocre y frío sobre la estepa de Santa Cruz (octubre–noviembre de 1921)
        scrim.addColorStop(0, 'rgba(24, 28, 34, 0.14)');
        scrim.addColorStop(0.65, 'rgba(26, 22, 16, 0.08)');
        scrim.addColorStop(1, 'rgba(22, 18, 14, 0.30)');
      } else if (this.act.id === 3) {
        // Cielo gris-ocre de diciembre sobre las vías de Tehuelches y Jaramillo (1921)
        scrim.addColorStop(0, 'rgba(22, 26, 30, 0.16)');
        scrim.addColorStop(0.65, 'rgba(24, 20, 16, 0.10)');
        scrim.addColorStop(1, 'rgba(22, 18, 14, 0.32)');
      } else if (this.act.id === 4) {
        // Aire frío cordillerano y cielo austral sobre Lago Argentino y los Andes (diciembre de 1921)
        scrim.addColorStop(0, 'rgba(16, 24, 34, 0.16)');
        scrim.addColorStop(0.65, 'rgba(22, 24, 28, 0.10)');
        scrim.addColorStop(1, 'rgba(18, 20, 24, 0.30)');
      } else if (this.act.id === 5) {
        // Atardecer frío en Puerto San Julián (17 de febrero de 1922)
        scrim.addColorStop(0, 'rgba(16, 20, 28, 0.20)');
        scrim.addColorStop(0.65, 'rgba(20, 18, 16, 0.12)');
        scrim.addColorStop(1, 'rgba(16, 14, 12, 0.34)');
      } else if (this.act.id === 6) {
        // Mañana de enero en Palermo, Buenos Aires (27 de enero de 1923)
        scrim.addColorStop(0, 'rgba(34, 28, 20, 0.12)');
        scrim.addColorStop(0.65, 'rgba(30, 24, 18, 0.06)');
        scrim.addColorStop(1, 'rgba(22, 18, 14, 0.26)');
      } else {
        scrim.addColorStop(0, 'rgba(14, 12, 11, 0.36)');
        scrim.addColorStop(0.65, 'rgba(14, 12, 11, 0.22)');
        scrim.addColorStop(1, 'rgba(14, 12, 11, 0.54)');
      }
      ctx.fillStyle = scrim;
      ctx.fillRect(0, offsetY, viewW, LOGICAL_HEIGHT);
    }

    const groundFillStart = this.act.id === 4 ? offsetY + 634 : offsetY + 600;
    if (viewH > groundFillStart) {
      ctx.fillStyle = this.act.palette.ground;
      ctx.fillRect(0, groundFillStart, viewW, viewH - groundFillStart);
    }
  }

  private renderAct5LaCatalana(ctx: CanvasRenderingContext2D): void {
    if (this.act.id !== 5) return;
    const viewW = this.getViewWidth();
    if (this.camX + viewW < 1300 || this.camX > 2200) return;

    ctx.save();
    const groundY = 600;
    const ink = '#120e0b';

    // Fachada principal amplia de La Catalana (x: 1365 .. 1835, 470 px) + galería y patio hasta 2120 (~755 px totales)
    const bx = 1365;
    const bw = 470;
    const wallH = 142;
    const wallTop = groundY - wallH;
    const cx = bx + bw / 2; // 1600 (centro del zaguán principal)
    const peakY = wallTop - 44;

    // Sombra de contacto sobre la vereda de ripio
    ctx.fillStyle = 'rgba(12, 10, 8, 0.42)';
    ctx.beginPath();
    ctx.ellipse(1742, groundY - 1, 390, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Chimenea de ladrillo oscuro sobre el faldón izquierdo
    ctx.fillStyle = '#362724';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.fillRect(bx + 54, peakY - 12, 22, 42);
    ctx.strokeRect(bx + 54, peakY - 12, 22, 42);
    ctx.fillStyle = '#281d1a';
    ctx.fillRect(bx + 51, peakY - 16, 28, 5);
    ctx.strokeRect(bx + 51, peakY - 16, 28, 5);

    // Fachada de madera pintada y chapa acanalada de La Catalana
    const wallGrad = ctx.createLinearGradient(0, wallTop, 0, groundY);
    wallGrad.addColorStop(0, '#4c3636');
    wallGrad.addColorStop(0.55, '#3a292a');
    wallGrad.addColorStop(1, '#281c1d');
    ctx.fillStyle = wallGrad;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(bx, groundY);
    ctx.lineTo(bx, wallTop);
    ctx.lineTo(cx, peakY);
    ctx.lineTo(bx + bw, wallTop);
    ctx.lineTo(bx + bw, groundY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Listones horizontales de madera
    ctx.strokeStyle = 'rgba(18, 12, 12, 0.42)';
    ctx.lineWidth = 1;
    for (let ly = wallTop + 14; ly < groundY - 10; ly += 13) {
      ctx.beginPath();
      ctx.moveTo(bx + 2, ly);
      ctx.lineTo(bx + bw - 2, ly);
      ctx.stroke();
    }

    // Zócalo inferior de tablones oscuros
    ctx.fillStyle = '#241a18';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.fillRect(bx - 3, groundY - 14, bw + 6, 14);
    ctx.strokeRect(bx - 3, groundY - 14, bw + 6, 14);

    // Techo a dos aguas de chapa acanalada patagónica
    ctx.fillStyle = '#333b42';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(bx - 16, wallTop + 5);
    ctx.lineTo(cx, peakY - 9);
    ctx.lineTo(bx + bw + 16, wallTop + 5);
    ctx.lineTo(bx + bw + 11, wallTop + 12);
    ctx.lineTo(cx, peakY);
    ctx.lineTo(bx - 11, wallTop + 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ventanas laterales repartidas con postigos y luz cálida
    for (const wx of [bx + 36, bx + 112, bx + bw - 154, bx + bw - 78]) {
      const wy = groundY - 96;
      ctx.fillStyle = '#221714';
      ctx.fillRect(wx, wy, 44, 38);
      const wg = ctx.createRadialGradient(wx + 22, wy + 19, 2, wx + 22, wy + 19, 28);
      wg.addColorStop(0, 'rgba(232, 168, 72, 0.65)');
      wg.addColorStop(1, 'rgba(140, 62, 38, 0.16)');
      ctx.fillStyle = wg;
      ctx.fillRect(wx + 2, wy + 2, 40, 34);
      ctx.strokeStyle = '#523b2c';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(wx + 22, wy);
      ctx.lineTo(wx + 22, wy + 38);
      ctx.moveTo(wx, wy + 19);
      ctx.lineTo(wx + 44, wy + 19);
      ctx.stroke();
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(wx, wy, 44, 38);
      // Postigos abiertos
      ctx.fillStyle = '#362620';
      ctx.fillRect(wx - 7, wy, 7, 38);
      ctx.strokeRect(wx - 7, wy, 7, 38);
      ctx.fillRect(wx + 44, wy, 7, 38);
      ctx.strokeRect(wx + 44, wy, 7, 38);
    }

    // Zaguán principal amplio al centro (x: 1560 .. 1640) con hojas rebatidas
    const doorW = 80;
    const doorH = 96;
    const doorX = cx - doorW / 2;
    const doorY = groundY - doorH;
    ctx.fillStyle = '#1b1210';
    ctx.fillRect(doorX, doorY, doorW, doorH);
    const doorGlow = ctx.createRadialGradient(cx, doorY + 32, 4, cx, doorY + 46, 68);
    doorGlow.addColorStop(0, 'rgba(232, 162, 72, 0.5)');
    doorGlow.addColorStop(1, 'rgba(28, 18, 16, 0)');
    ctx.fillStyle = doorGlow;
    ctx.fillRect(doorX, doorY, doorW, doorH);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(doorX, doorY, doorW, doorH);

    // Hojas de puerta de madera abiertas a ambos lados
    ctx.fillStyle = '#473024';
    ctx.fillRect(doorX - 18, doorY + 2, 18, doorH - 2);
    ctx.strokeRect(doorX - 18, doorY + 2, 18, doorH - 2);
    ctx.fillRect(doorX + doorW, doorY + 2, 18, doorH - 2);
    ctx.strokeRect(doorX + doorW, doorY + 2, 18, doorH - 2);

    // Faroles sobrios de vidrio rojizo/ámbar en el umbral del zaguán
    for (const lx of [doorX - 11, doorX + doorW + 11]) {
      const ly = doorY + 14;
      const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 28);
      lg.addColorStop(0, 'rgba(224, 96, 58, 0.65)');
      lg.addColorStop(1, 'rgba(224, 96, 58, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, ly, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1b1513';
      ctx.fillRect(lx - 3.5, ly - 5, 7, 11);
      ctx.fillStyle = '#df603a';
      ctx.fillRect(lx - 2, ly - 3, 4, 7);
    }

    // Cartel amplio en el dintel: "LA CATALANA"
    ctx.fillStyle = '#1d1512';
    ctx.strokeStyle = '#e09f3e';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(cx - 82, wallTop + 6, 164, 25, 2.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f3ece2';
    ctx.font = '700 12.5px "Fraunces", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('LA CATALANA', cx, wallTop + 23);

    // Galería lateral de madera (x: 1656 .. 1852) con alero de chapa, postes y farol de patio
    const galX = 1656;
    const galW = 196;
    const galRoofY = groundY - 116;
    ctx.fillStyle = '#333b42';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(galX - 4, galRoofY - 10);
    ctx.lineTo(galX + galW + 10, galRoofY + 6);
    ctx.lineTo(galX + galW + 6, galRoofY + 13);
    ctx.lineTo(galX - 4, galRoofY - 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Postes de madera de la galería y baranda baja
    for (const gpx of [galX + 10, galX + 98, galX + galW - 10]) {
      ctx.fillStyle = '#473324';
      ctx.fillRect(gpx - 3.5, galRoofY + 4, 7, groundY - (galRoofY + 4));
      ctx.strokeRect(gpx - 3.5, galRoofY + 4, 7, groundY - (galRoofY + 4));
    }
    const galLanternX = galX + galW - 22;
    const galLanternY = galRoofY + 20;
    const galGlow = ctx.createRadialGradient(galLanternX, galLanternY, 2, galLanternX, galLanternY, 32);
    galGlow.addColorStop(0, 'rgba(232, 168, 72, 0.56)');
    galGlow.addColorStop(1, 'rgba(232, 168, 72, 0)');
    ctx.fillStyle = galGlow;
    ctx.beginPath();
    ctx.arc(galLanternX, galLanternY, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd584';
    ctx.fillRect(galLanternX - 2, galLanternY - 3, 4, 6);

    // Verja y patio delantero amplio hasta el portón abierto (x: 1835 .. 2120)
    const fenceStart = bx + bw;
    const fenceEnd = 2075;
    ctx.fillStyle = '#3d2c20';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.fillRect(fenceStart, groundY - 46, fenceEnd - fenceStart, 5);
    ctx.strokeRect(fenceStart, groundY - 46, fenceEnd - fenceStart, 5);
    ctx.fillRect(fenceStart, groundY - 25, fenceEnd - fenceStart, 5);
    ctx.strokeRect(fenceStart, groundY - 25, fenceEnd - fenceStart, 5);
    for (let px = fenceStart + 16; px <= fenceEnd; px += 46) {
      ctx.fillStyle = '#332419';
      ctx.fillRect(px - 3, groundY - 54, 6, 54);
      ctx.strokeRect(px - 3, groundY - 54, 6, 54);
    }

    // Pilares del portón abierto de La Catalana (x: 2075 y 2118) + farol del portón
    for (const postX of [2075, 2118]) {
      ctx.fillStyle = '#36261a';
      ctx.fillRect(postX - 5, groundY - 78, 10, 78);
      ctx.strokeRect(postX - 5, groundY - 78, 10, 78);
      ctx.fillStyle = '#251a12';
      ctx.fillRect(postX - 7, groundY - 83, 14, 6);
      ctx.strokeRect(postX - 7, groundY - 83, 14, 6);
    }
    const gateGlow = ctx.createRadialGradient(2118, groundY - 90, 2, 2118, groundY - 90, 36);
    gateGlow.addColorStop(0, 'rgba(232, 168, 72, 0.58)');
    gateGlow.addColorStop(1, 'rgba(232, 168, 72, 0)');
    ctx.fillStyle = gateGlow;
    ctx.beginPath();
    ctx.arc(2118, groundY - 90, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1b1513';
    ctx.fillRect(2115, groundY - 95, 6, 10);
    ctx.fillStyle = '#e8a848';
    ctx.fillRect(2116.5, groundY - 93, 3, 6);

    // Banco de madera y barril de agua en el patio delantero
    ctx.fillStyle = '#4b3424';
    ctx.fillRect(1862, groundY - 22, 58, 6);
    ctx.strokeRect(1862, groundY - 22, 58, 6);
    ctx.fillRect(1868, groundY - 16, 6, 16);
    ctx.strokeRect(1868, groundY - 16, 6, 16);
    ctx.fillRect(1908, groundY - 16, 6, 16);
    ctx.strokeRect(1908, groundY - 16, 6, 16);

    ctx.fillStyle = '#443225';
    ctx.beginPath();
    ctx.roundRect(1648, groundY - 32, 24, 32, 4);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#1e2124';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(1649, groundY - 23);
    ctx.lineTo(1671, groundY - 23);
    ctx.moveTo(1649, groundY - 11);
    ctx.lineTo(1671, groundY - 11);
    ctx.stroke();

    // Paulina Rovira junto al zaguán de La Catalana
    const paulinaPose = this.computePose({
      mode: 'idle',
      phase: this.worldTime * 2.0,
    });
    this.drawRotoscopedHuman(ctx, 1584, groundY, 1, paulinaPose, {
      coat: '#34262b',
      coatHighlight: '#503b42',
      trousers: '#1a1316',
      hat: '#1f1816',
      hatStyle: 'none',
      hairBun: true,
      longSkirt: true,
      scarf: '#965d38',
      rimColor: this.act5BriefingDone ? '#9c8a78' : '#e09f3e',
    });
    if (!this.act5BriefingDone) {
      this.drawFloatingBeacon(ctx, 1584, groundY - 72, '#e09f3e');
    }

    // Tranca de mesa y tablones en el umbral del portón (solo cuando se elige Opción 1)
    if (this.act5BriefingDone && this.act5DefenseMode === 'barricade') {
      if (this.act5BarricadeHp > 0) {
        const barMax = this.getAct5BarricadeMaxHp();
        const flash = this.act5BarricadeFlash > 0.1;
        const dmgRatio = 1 - this.act5BarricadeHp / barMax;
        ctx.fillStyle = flash ? '#9c7852' : '#583d28';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.6;
        // Mesa volcada apoyada entre pilares del portón (2075..2118)
        ctx.fillRect(2074, groundY - 46, 46, 10);
        ctx.strokeRect(2074, groundY - 46, 46, 10);
        ctx.fillStyle = '#432e1e';
        ctx.fillRect(2078, groundY - 36, 7, 36);
        ctx.strokeRect(2078, groundY - 36, 7, 36);
        ctx.fillRect(2109, groundY - 36, 7, 36);
        ctx.strokeRect(2109, groundY - 36, 7, 36);
        // Tablones cruzados
        ctx.save();
        ctx.translate(2097, groundY - 26);
        ctx.rotate(-0.28);
        ctx.fillStyle = flash ? '#ad875d' : '#6c4b32';
        ctx.fillRect(-23, -4.5, 46, 9);
        ctx.strokeRect(-23, -4.5, 46, 9);
        ctx.restore();
        ctx.save();
        ctx.translate(2097, groundY - 22);
        ctx.rotate(0.24);
        ctx.fillStyle = flash ? '#9c7852' : '#5b3e29';
        ctx.fillRect(-22, -4, 44, 8);
        ctx.strokeRect(-22, -4, 44, 8);
        ctx.restore();
        if (dmgRatio > 0.35) {
          ctx.strokeStyle = '#1b120d';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(2086, groundY - 46);
          ctx.lineTo(2094, groundY - 38);
          ctx.lineTo(2089, groundY - 24);
          ctx.stroke();
        }
        // Barra compacta de resistencia de la tranca
        const ratio = Math.max(0, Math.min(1, this.act5BarricadeHp / barMax));
        ctx.fillStyle = 'rgba(16, 12, 10, 0.85)';
        ctx.fillRect(2076, groundY - 62, 42, 6);
        ctx.fillStyle = ratio > 0.5 ? '#c89b54' : ratio > 0.25 ? '#e07a3e' : '#d63e3e';
        ctx.fillRect(2077, groundY - 61, Math.round(40 * ratio), 4);
      } else {
        // Maderas partidas tras ceder la tranca
        ctx.fillStyle = '#473020';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.2;
        ctx.fillRect(2074, groundY - 6, 19, 6);
        ctx.strokeRect(2074, groundY - 6, 19, 6);
        ctx.fillRect(2098, groundY - 5, 22, 5);
        ctx.strokeRect(2098, groundY - 5, 22, 5);
      }
    }

    ctx.restore();
  }

  private drawPalermoTree(
    ctx: CanvasRenderingContext2D,
    centerX: number,
    groundY: number,
    scale = 1
  ): void {
    const ink = '#120e0b';
    ctx.save();
    ctx.translate(centerX, groundY);
    ctx.scale(scale, scale);

    // Sombra de contacto y cazuela empedrada de vereda porteña
    ctx.fillStyle = 'rgba(14, 11, 9, 0.34)';
    ctx.beginPath();
    ctx.ellipse(0, -1, 34, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3c342d';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.fillRect(-20, -5, 40, 5);
    ctx.strokeRect(-20, -5, 40, 5);

    // Tronco nudoso de tipa porteña con horqueta alta
    ctx.fillStyle = '#473628';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-12, -3);
    ctx.quadraticCurveTo(-8, -44, -7, -96);
    ctx.lineTo(-22, -138);
    ctx.lineTo(-14, -142);
    ctx.lineTo(-1, -110);
    ctx.lineTo(15, -144);
    ctx.lineTo(23, -139);
    ctx.lineTo(8, -96);
    ctx.quadraticCurveTo(9, -44, 13, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Relieve sombreado y grietas verticales de corteza
    ctx.fillStyle = '#302319';
    ctx.beginPath();
    ctx.moveTo(2, -3);
    ctx.quadraticCurveTo(3, -48, 2, -104);
    ctx.lineTo(8, -96);
    ctx.quadraticCurveTo(9, -44, 13, -3);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    for (const [bx, y1, y2] of [
      [-5, -14, -46],
      [0, -32, -84],
      [4, -10, -40],
    ] as const) {
      ctx.beginPath();
      ctx.moveTo(bx, y1);
      ctx.quadraticCurveTo(bx - 1.5, (y1 + y2) * 0.5, bx + 1, y2);
      ctx.stroke();
    }

    // Copa frondosa de hojas en capas con tinta oscura
    const canopyClusters: Array<[number, number, number, number, string]> = [
      [-28, -146, 30, 22, '#2d3924'],
      [26, -144, 32, 23, '#2d3924'],
      [0, -162, 42, 26, '#39482e'],
      [-18, -152, 26, 19, '#495a38'],
      [18, -154, 28, 20, '#495a38'],
      [0, -172, 28, 17, '#586b43'],
    ];
    for (const [cx, cy, rx, ry, col] of canopyClusters) {
      ctx.fillStyle = col;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Toques suaves de sol de mañana porteña en el borde superior de la copa
    ctx.strokeStyle = 'rgba(222, 202, 148, 0.38)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, -170, 22, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    ctx.restore();
  }

  private renderAct6FitzRoy(ctx: CanvasRenderingContext2D): void {
    if (this.act.id !== 6) return;
    const viewW = this.getViewWidth();
    if (this.camX + viewW < 2080 || this.camX > 3420) return;

    const groundY = 600;
    const ink = '#120e0b';
    const houseX = 2520;
    const houseW = 370;
    const houseTop = 348;

    ctx.save();
    // 1. Fachada porteña artesanal de 1923 (Calle Fitz Roy 2461)
    ctx.fillStyle = '#9d8c76';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.fillRect(houseX, houseTop, houseW, groundY - houseTop);
    ctx.strokeRect(houseX, houseTop, houseW, groundY - houseTop);

    // Paño vertical ligeramente resaltado en torno al portal central
    ctx.fillStyle = '#a89780';
    ctx.fillRect(houseX + 126, houseTop + 18, 118, groundY - (houseTop + 18));

    // Líneas horizontales de almohadillado en el revoque
    ctx.strokeStyle = 'rgba(18, 14, 11, 0.22)';
    ctx.lineWidth = 1;
    for (let ry = houseTop + 34; ry < groundY - 46; ry += 18) {
      ctx.beginPath();
      ctx.moveTo(houseX + 4, ry);
      ctx.lineTo(houseX + houseW - 4, ry);
      ctx.stroke();
    }

    // Pilastras laterales y enmarcando el portal
    ctx.fillStyle = '#8b7a64';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    for (const px of [houseX, houseX + 122, houseX + 236, houseX + houseW - 14]) {
      ctx.fillRect(px, houseTop + 18, 14, groundY - (houseTop + 18) - 42);
      ctx.strokeRect(px, houseTop + 18, 14, groundY - (houseTop + 18) - 42);
    }

    // Cornisa moldurada superior, friso y ménsulas
    ctx.fillStyle = '#b9a78f';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.7;
    ctx.fillRect(houseX - 7, houseTop - 12, houseW + 14, 15);
    ctx.strokeRect(houseX - 7, houseTop - 12, houseW + 14, 15);
    ctx.fillStyle = '#a6957e';
    ctx.fillRect(houseX - 3, houseTop + 3, houseW + 6, 15);
    ctx.strokeRect(houseX - 3, houseTop + 3, houseW + 6, 15);
    // Dentículos bajo cornisa
    ctx.fillStyle = '#6f6151';
    for (let dx = houseX + 6; dx < houseX + houseW - 8; dx += 16) {
      ctx.fillRect(dx, houseTop + 1, 7, 5);
      ctx.strokeRect(dx, houseTop + 1, 7, 5);
    }

    // Zócalo inferior de piedra gris-parda con juntas
    ctx.fillStyle = '#6c5f50';
    ctx.fillRect(houseX, groundY - 42, houseW, 42);
    ctx.strokeRect(houseX, groundY - 42, houseW, 42);
    ctx.strokeStyle = 'rgba(18, 14, 11, 0.38)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(houseX, groundY - 21);
    ctx.lineTo(houseX + houseW, groundY - 21);
    for (let sx = houseX + 34; sx < houseX + houseW - 10; sx += 38) {
      ctx.moveTo(sx, groundY - 42);
      ctx.lineTo(sx, groundY - 21);
      ctx.moveTo(sx - 18, groundY - 21);
      ctx.lineTo(sx - 18, groundY);
    }
    ctx.stroke();

    // Puerta doble tablerada alta con umbral de piedra y banderola semicircular de hierro
    const doorX = 2678;
    const doorW = 54;
    const doorTop = 472;
    // Marco de mampostería del portal
    ctx.fillStyle = '#7e6e5c';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.fillRect(doorX - 6, doorTop - 26, doorW + 12, groundY - (doorTop - 26));
    ctx.strokeRect(doorX - 6, doorTop - 26, doorW + 12, groundY - (doorTop - 26));

    // Escalón de entrada (umbral de granito)
    ctx.fillStyle = '#8b8378';
    ctx.fillRect(doorX - 8, groundY - 8, doorW + 16, 8);
    ctx.strokeRect(doorX - 8, groundY - 8, doorW + 16, 8);

    // Banderola superior con vidrio oscuro y abanico de hierro forjado
    ctx.fillStyle = '#201b18';
    ctx.fillRect(doorX, doorTop - 20, doorW, 18);
    ctx.strokeRect(doorX, doorTop - 20, doorW, 18);
    ctx.strokeStyle = '#6f6559';
    ctx.lineWidth = 1.1;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(doorX + doorW / 2, doorTop - 2);
      ctx.lineTo(doorX + doorW / 2 + i * 11, doorTop - 19);
      ctx.stroke();
    }

    // Dintel entre banderola y hojas
    ctx.fillStyle = '#5a4a3c';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.fillRect(doorX - 2, doorTop - 4, doorW + 4, 6);
    ctx.strokeRect(doorX - 2, doorTop - 4, doorW + 4, 6);

    // Hojas dobles de madera tallada
    ctx.fillStyle = '#38261a';
    ctx.fillRect(doorX, doorTop + 2, doorW, groundY - 8 - (doorTop + 2));
    ctx.strokeRect(doorX, doorTop + 2, doorW, groundY - 8 - (doorTop + 2));
    ctx.beginPath();
    ctx.moveTo(doorX + doorW / 2, doorTop + 2);
    ctx.lineTo(doorX + doorW / 2, groundY - 8);
    ctx.stroke();
    // Cuarterones moldurados en cada hoja y picaportes de bronce
    for (const leafX of [doorX + 4, doorX + doorW / 2 + 4]) {
      ctx.fillStyle = '#2b1c13';
      ctx.strokeStyle = '#583d29';
      ctx.lineWidth = 1.1;
      ctx.fillRect(leafX, doorTop + 10, 19, 34);
      ctx.strokeRect(leafX, doorTop + 10, 19, 34);
      ctx.fillRect(leafX, doorTop + 52, 19, 44);
      ctx.strokeRect(leafX, doorTop + 52, 19, 44);
    }
    ctx.fillStyle = '#c89e4c';
    ctx.fillRect(doorX + doorW / 2 - 5, doorTop + 62, 3, 7);
    ctx.fillRect(doorX + doorW / 2 + 2, doorTop + 62, 3, 7);

    // Ventanas altas con dintel, antepecho, postigos de madera y reja forjada trabajada
    for (const wx of [2556, 2784]) {
      const wy = 418;
      const ww = 66;
      const wh = 108;
      // Dintel y antepecho moldurados
      ctx.fillStyle = '#b4a38c';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.fillRect(wx - 5, wy - 8, ww + 10, 8);
      ctx.strokeRect(wx - 5, wy - 8, ww + 10, 8);
      ctx.fillRect(wx - 4, wy + wh, ww + 8, 7);
      ctx.strokeRect(wx - 4, wy + wh, ww + 8, 7);

      // Vano oscuro y vidrios repartidos
      ctx.fillStyle = '#1f1a17';
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeRect(wx, wy, ww, wh);
      ctx.strokeStyle = '#3f352d';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(wx + ww / 2, wy);
      ctx.lineTo(wx + ww / 2, wy + wh);
      ctx.moveTo(wx, wy + wh * 0.42);
      ctx.lineTo(wx + ww, wy + wh * 0.42);
      ctx.stroke();

      // Postigos laterales de madera abiertos con celosías
      for (const sx of [wx - 13, wx + ww + 1]) {
        ctx.fillStyle = '#473425';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.3;
        ctx.fillRect(sx, wy, 12, wh);
        ctx.strokeRect(sx, wy, 12, wh);
        ctx.strokeStyle = '#291d14';
        ctx.lineWidth = 0.9;
        for (let ly = wy + 6; ly < wy + wh - 4; ly += 6) {
          ctx.beginPath();
          ctx.moveTo(sx + 2, ly);
          ctx.lineTo(sx + 10, ly + 1.5);
          ctx.stroke();
        }
      }

      // Reja de hierro forjado con barrotes y volutas
      ctx.strokeStyle = '#161311';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(wx, wy + 18);
      ctx.lineTo(wx + ww, wy + 18);
      ctx.moveTo(wx, wy + wh - 18);
      ctx.lineTo(wx + ww, wy + wh - 18);
      for (let bx = wx + 10; bx < wx + ww - 4; bx += 11) {
        ctx.moveTo(bx, wy + 2);
        ctx.lineTo(bx, wy + wh - 2);
      }
      ctx.stroke();
      ctx.lineWidth = 1.2;
      for (const cx of [wx + 16, wx + ww - 16]) {
        ctx.beginPath();
        ctx.arc(cx, wy + 10, 5, 0, Math.PI * 2);
        ctx.arc(cx, wy + wh - 10, 5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Chapa esmaltada "2461" sobre el portal
    ctx.fillStyle = '#192738';
    ctx.strokeStyle = '#dfd3be';
    ctx.lineWidth = 1.4;
    ctx.fillRect(doorX + 5, doorTop - 46, 44, 18);
    ctx.strokeRect(doorX + 5, doorTop - 46, 44, 18);
    ctx.fillStyle = '#f3ece2';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('2461', doorX + 27, doorTop - 33);

    // Verja frontal de hierro forjado con puntas de lanza y murete de piedra
    ctx.fillStyle = '#6c5f50';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    for (const [fx1, fx2] of [
      [houseX + 4, doorX - 10],
      [doorX + doorW + 10, houseX + houseW - 4],
    ]) {
      ctx.fillRect(fx1, groundY - 12, fx2 - fx1, 12);
      ctx.strokeRect(fx1, groundY - 12, fx2 - fx1, 12);
      ctx.strokeStyle = '#161311';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(fx1, groundY - 46);
      ctx.lineTo(fx2, groundY - 46);
      ctx.moveTo(fx1, groundY - 22);
      ctx.lineTo(fx2, groundY - 22);
      ctx.stroke();
      for (let bx = fx1 + 6; bx < fx2 - 4; bx += 11) {
        ctx.beginPath();
        ctx.moveTo(bx, groundY - 12);
        ctx.lineTo(bx, groundY - 54);
        ctx.stroke();
        ctx.fillStyle = '#161311';
        ctx.beginPath();
        ctx.moveTo(bx, groundY - 58);
        ctx.lineTo(bx - 2.2, groundY - 52);
        ctx.lineTo(bx + 2.2, groundY - 52);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#6c5f50';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
    }

    // 2. Árboles de vereda en la cuadra de Fitz Roy (uno de ellos recibe a Varela herido)
    for (const tx of this.getAct6TreePositions()) {
      this.drawPalermoTree(ctx, tx, groundY, tx === 2500 ? 0.94 : 1.0);
    }

    // 3. Héctor Benigno Varela (caminando hacia Santa Fe, o abrazado al tronco / caído sin cilindros)
    const varelaX = this.getAct6VarelaCurrentX();
    if (this.act6Phase === 'approach') {
      const varelaPose = this.computePose({
        mode: this.act6VarelaWalking ? 'walk' : 'idle',
        phase: this.worldTime * (this.act6VarelaWalking ? 4.6 : 1.4),
      });
      this.drawRotoscopedHuman(ctx, varelaX, groundY, this.act6VarelaWalking ? 1 : -1, varelaPose, {
        coat: '#343929',
        coatHighlight: '#4b523b',
        trousers: '#25291e',
        hat: '#2c3123',
        hatStyle: 'military_cap',
        scarf: null,
        brassButtons: true,
        mustache: true,
        rimColor: '#e09f3e',
        coatFlow: this.act6VarelaWalking ? 1.1 : 0,
      });
      if (!this.isAct6GirlInDangerZone()) {
        this.drawFloatingBeacon(ctx, varelaX, groundY - 76, '#e09f3e');
      }
    } else if (this.act6Phase === 'after_blast') {
      // Gorra caída sobre la vereda donde estalló el paquete
      ctx.fillStyle = '#2c3123';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.fillRect(this.act6BlastCenterX - 20, groundY - 5, 11, 5);
      ctx.strokeRect(this.act6BlastCenterX - 20, groundY - 5, 11, 5);

      const maxHp = this.difficulty.id === 'easy' ? 2 : 3;
      const damageRatio = Math.max(0, Math.min(1, (maxHp - this.act6VarelaHp) / maxHp));
      const staggering = this.act6VarelaStaggerTimer > 0;
      const clingFacing: 1 | -1 = staggering
        ? this.act6TreeTargetX >= varelaX
          ? 1
          : -1
        : 1;
      const clingPose = staggering
        ? {
            ...this.computePose({ mode: 'walk', phase: this.worldTime * 8.5 }),
            hipDrop: 5,
            torsoLean: 0.34,
            frontShoulder: -1.15,
            frontElbow: -0.55,
            backShoulder: -0.95,
            backElbow: -0.5,
          }
        : {
            hipDrop: 5 + damageRatio * 14,
            torsoLean: 0.22 + damageRatio * 0.28,
            frontHip: 0.35 + damageRatio * 0.72,
            frontKnee: 0.48 + damageRatio * 0.85,
            backHip: -0.16 + damageRatio * 0.34,
            backKnee: 0.42 + damageRatio * 0.8,
            frontShoulder: -1.28 + damageRatio * 0.35,
            frontElbow: -0.82,
            backShoulder: -1.12 + damageRatio * 0.3,
            backElbow: -0.76,
            headTilt: -0.22 - damageRatio * 0.22,
          };

      this.drawRotoscopedHuman(ctx, varelaX, groundY, clingFacing, clingPose, {
        coat: this.act6VarelaHurtFlash > 0.2 ? '#a82c2c' : '#343929',
        coatHighlight: this.act6VarelaHurtFlash > 0.2 ? '#c94c4c' : '#4b523b',
        trousers: '#25291e',
        hat: '#2c3123',
        hatStyle: 'none',
        scarf: null,
        brassButtons: true,
        mustache: true,
        rimColor: '#e09f3e',
      });

      if (this.act6VarelaHp > 0) {
        for (let i = 0; i < maxHp; i++) {
          ctx.fillStyle = i < this.act6VarelaHp ? '#c82828' : 'rgba(24,20,18,0.6)';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(
            varelaX + (i - (maxHp - 1) / 2) * 11,
            groundY - 72 + damageRatio * 14,
            3.6,
            0,
            Math.PI * 2
          );
          ctx.fill();
          ctx.stroke();
        }
      }
    } else {
      // Fase 'arrest': Varela desplomado al pie del árbol (silueta rotoscopiada, sin óvalos abstractos)
      ctx.fillStyle = '#2c3123';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.fillRect(this.act6BlastCenterX - 20, groundY - 5, 11, 5);
      ctx.strokeRect(this.act6BlastCenterX - 20, groundY - 5, 11, 5);

      const collapsedPose: SkeletalPose = {
        hipDrop: 21.5,
        torsoLean: 0.72,
        frontHip: 1.32,
        frontKnee: 1.35,
        backHip: 0.96,
        backKnee: 1.48,
        frontShoulder: 0.45,
        frontElbow: -0.52,
        backShoulder: 0.65,
        backElbow: -0.44,
        headTilt: -0.42,
      };
      this.drawRotoscopedHuman(ctx, this.act6TreeTargetX - 11, groundY, 1, collapsedPose, {
        coat: '#343929',
        coatHighlight: '#4b523b',
        trousers: '#25291e',
        hat: '#2c3123',
        hatStyle: 'none',
        scarf: null,
        brassButtons: true,
        mustache: true,
        rimColor: '#9e8f7a',
      });
    }

    // 4. Niña del barrio cruzando la vereda (con canastita)
    const girlWalking =
      this.act6Phase === 'approach'
        ? this.act6GirlPauseTimer <= 0
        : this.act6GirlX > 2180;
    const girlPose = this.computePose({
      mode: girlWalking ? (this.act6Phase === 'after_blast' ? 'run' : 'walk') : 'idle',
      phase: girlWalking ? this.worldTime * 5.2 : this.worldTime * 1.8,
    });
    ctx.save();
    ctx.translate(this.act6GirlX, groundY);
    ctx.scale(0.68, 0.68);
    this.drawRotoscopedHuman(ctx, 0, 0, this.act6GirlDir, girlPose, {
      coat: '#8a5d48',
      coatHighlight: '#aa775f',
      trousers: '#2d2320',
      hat: '#3b281f',
      hatStyle: 'none',
      scarf: '#d9be8c',
      rimColor: '#f2dec0',
      skirtHem: true,
      coatFlow: girlWalking ? 1.5 : 0,
    });
    // Canastita de compras en mano
    ctx.fillStyle = '#b88f52';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.fillRect(this.act6GirlDir * 8 - 4, -27, 9, 8);
    ctx.strokeRect(this.act6GirlDir * 8 - 4, -27, 9, 8);
    ctx.restore();

    ctx.restore();
  }

  private renderAct1StrikeAtmosphere(ctx: CanvasRenderingContext2D): void {
    if (this.act.id !== 1) return;
    const viewW = this.getViewWidth();
    const minVis = this.camX - 240;
    const maxVis = this.camX + viewW + 240;

    // 1. Alambrado rural bajo a ras del suelo (sin siluetas semitransparentes de galpones ni postes que ensucien el fondo ilustrado)
    ctx.save();
    ctx.globalAlpha = 0.42;
    const fenceStep = 96;
    const fStart = Math.max(0, Math.floor(minVis / fenceStep) * fenceStep);
    const fEnd = Math.min(this.act.worldWidth - 360, maxVis);
    ctx.strokeStyle = '#1b1815';
    ctx.lineWidth = 0.85;
    for (const wy of [576, 586, 594]) {
      ctx.beginPath();
      ctx.moveTo(fStart, wy);
      ctx.lineTo(fEnd, wy);
      ctx.stroke();
    }
    for (let fx = fStart; fx <= fEnd; fx += fenceStep) {
      const lean = (fx / fenceStep) % 3 === 0 ? -1.8 : -0.9;
      ctx.strokeStyle = '#2d231a';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(fx, 600);
      ctx.lineTo(fx + lean, 570);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Carteles de madera y lienzos rurales de la huelga de Río Gallegos (noviembre de 1920)
    const streetSigns: Array<{
      x: number;
      kind: 'board' | 'banner';
      tilt: number;
      head: string;
      sub: string;
    }> = [
      { x: 255, kind: 'board', tilt: -0.025, head: 'NOV. 1920', sub: 'HUELGA EN EL SUR' },
      { x: 1625, kind: 'banner', tilt: 0.015, head: 'SOC. OBRERA', sub: 'F.O.R.A. SANTA CRUZ' },
      { x: 3175, kind: 'board', tilt: 0.02, head: 'PLIEGO OBRERO', sub: 'VELAS Y BOTIQUÍN' },
      { x: 4775, kind: 'banner', tilt: -0.02, head: 'SOLIDARIDAD', sub: 'PRESOS EN LIBERTAD' },
    ];

    for (const s of streetSigns) {
      if (s.x + 150 < this.camX || s.x - 60 > this.camX + viewW) continue;
      ctx.save();
      ctx.globalAlpha = 0.88;

      if (s.kind === 'board') {
        ctx.fillStyle = '#2d2117';
        ctx.strokeStyle = '#120d09';
        ctx.lineWidth = 1.5;
        ctx.fillRect(s.x + 36, 526, 6, 74);
        ctx.strokeRect(s.x + 36, 526, 6, 74);

        ctx.translate(s.x + 39, 502);
        ctx.rotate(s.tilt);

        ctx.fillStyle = '#382a1e';
        ctx.fillRect(-43, -27, 86, 54);
        ctx.strokeRect(-43, -27, 86, 54);

        const paperGrad = ctx.createLinearGradient(-37, -22, 37, 22);
        paperGrad.addColorStop(0, '#ab9372');
        paperGrad.addColorStop(0.6, '#937b5b');
        paperGrad.addColorStop(1, '#756045');
        ctx.fillStyle = paperGrad;
        ctx.strokeStyle = '#1a130d';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-37, -22);
        ctx.lineTo(37, -21);
        ctx.lineTo(36, 17);
        ctx.lineTo(27, 22);
        ctx.lineTo(-35, 21);
        ctx.lineTo(-38, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#6f261e';
        ctx.fillRect(-31, -16, 62, 2.5);
        ctx.fillRect(-31, 13, 62, 1.5);

        ctx.fillStyle = '#1f160f';
        ctx.font = '700 8px "Fraunces", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(s.head, 0, -4);
        ctx.font = '600 6.5px "Fraunces", Georgia, serif';
        ctx.fillStyle = '#2d2016';
        ctx.fillText(s.sub, 0, 7);
      } else {
        ctx.fillStyle = '#2a1f16';
        ctx.strokeStyle = '#120d09';
        ctx.lineWidth = 1.4;
        ctx.fillRect(s.x, 480, 5, 120);
        ctx.strokeRect(s.x, 480, 5, 120);
        ctx.fillRect(s.x + 88, 482, 5, 118);
        ctx.strokeRect(s.x + 88, 482, 5, 118);

        const sway = Math.sin(this.worldTime * 2.6 + s.x * 0.02) * 2.2;
        const clothGrad = ctx.createLinearGradient(s.x, 484, s.x + 90, 526);
        clothGrad.addColorStop(0, '#998264');
        clothGrad.addColorStop(0.55, '#826b4f');
        clothGrad.addColorStop(1, '#66523b');
        ctx.fillStyle = clothGrad;
        ctx.strokeStyle = '#18120c';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(s.x + 3, 486);
        ctx.quadraticCurveTo(s.x + 46, 491 + sway, s.x + 90, 487);
        ctx.lineTo(s.x + 89, 523);
        ctx.quadraticCurveTo(s.x + 46, 527 + sway, s.x + 4, 522);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(110, 35, 28, 0.72)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x + 8, 491);
        ctx.quadraticCurveTo(s.x + 46, 495 + sway, s.x + 85, 491);
        ctx.stroke();

        ctx.fillStyle = '#241810';
        ctx.font = '700 8px "Fraunces", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(s.head, s.x + 46, 504 + sway * 0.5);
        ctx.font = '600 6.2px "Fraunces", Georgia, serif';
        ctx.fillStyle = '#5c221b';
        ctx.fillText(s.sub, s.x + 46, 515 + sway * 0.5);
      }

      ctx.restore();
    }
  }

  private renderAct4BackgroundEscort(ctx: CanvasRenderingContext2D): void {
    if (this.act.id !== 4) return;
    const viewW = this.getViewWidth();
    if (this.camX + viewW < 2920 || this.camX > 3360) return;

    const groundY = 600;
    const ditchStartX = 3015;
    const ditchEndX = 3265;
    const ditchCx = (ditchStartX + ditchEndX) / 2;
    const ink = '#120e0b';

    // 1. Zanja oscura hundida + montículo claro de tierra recién paleada/removida detrás del alambrado cerrado
    ctx.save();
    // Depresión oscura de la zanja excavada al ras del suelo
    ctx.fillStyle = '#15100c';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ditchStartX + 14, groundY);
    ctx.quadraticCurveTo(ditchStartX + 46, groundY - 9, ditchCx, groundY - 8);
    ctx.quadraticCurveTo(ditchEndX - 46, groundY - 9, ditchEndX - 14, groundY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Montículo claro de tierra recién paleada/removida detrás y al borde de la zanja
    const moundGrad = ctx.createLinearGradient(0, groundY - 26, 0, groundY);
    moundGrad.addColorStop(0, '#8d714f');
    moundGrad.addColorStop(0.55, '#6b5338');
    moundGrad.addColorStop(1, '#483725');
    ctx.fillStyle = moundGrad;
    ctx.beginPath();
    ctx.moveTo(ditchStartX + 26, groundY - 4);
    ctx.quadraticCurveTo(ditchStartX + 78, groundY - 25, ditchCx - 10, groundY - 21);
    ctx.quadraticCurveTo(ditchEndX - 72, groundY - 27, ditchEndX - 28, groundY - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Terrones sueltos y textura de tierra removida sobre el montículo
    const clods: Array<[number, number, number, number, string]> = [
      [3066, groundY - 8, 12, 4.5, '#7a6042'],
      [3106, groundY - 12, 16, 5.5, '#8c6f4d'],
      [3148, groundY - 9, 15, 5, '#644d34'],
      [3188, groundY - 13, 17, 5.5, '#866b4a'],
      [3222, groundY - 7, 11, 4, '#6f573b'],
    ];
    for (const [cx, cy, rx, ry, fill] of clods) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 2. Pala de hierro y mango de madera clavada oblicuamente en el montículo de tierra removida
    ctx.save();
    ctx.translate(3166, groundY - 15);
    ctx.rotate(0.28);
    // Hoja de hierro clavada en el montículo
    ctx.fillStyle = '#4c545c';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-7, -6);
    ctx.lineTo(7, -6);
    ctx.lineTo(5, 11);
    ctx.lineTo(0, 15);
    ctx.lineTo(-5, 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Brillo lateral de hierro gastado
    ctx.fillStyle = '#7e8891';
    ctx.fillRect(1, -5, 3, 13);
    // Virola metálica y mango largo de madera
    ctx.fillStyle = '#32373c';
    ctx.fillRect(-2.5, -13, 5, 8);
    ctx.strokeRect(-2.5, -13, 5, 8);
    ctx.fillStyle = '#6d4d31';
    ctx.fillRect(-2.2, -46, 4.4, 34);
    ctx.strokeRect(-2.2, -46, 4.4, 34);
    // Empuñadura superior en T
    ctx.fillStyle = '#533922';
    ctx.fillRect(-7, -50, 14, 4.5);
    ctx.strokeRect(-7, -50, 14, 4.5);
    ctx.restore();

    // Matas bajas de coirón aplastadas al borde
    ctx.strokeStyle = '#6d5b3b';
    ctx.lineWidth = 1.6;
    for (const tx of [3028, 3118, 3202, 3250]) {
      ctx.beginPath();
      ctx.moveTo(tx, groundY - 1);
      ctx.lineTo(tx - 6, groundY - 12);
      ctx.moveTo(tx + 2, groundY - 1);
      ctx.lineTo(tx + 5, groundY - 11);
      ctx.stroke();
    }

    // 3. Sombreros/boinas criollas y pañuelos rojos claramente visibles sobre la tierra al costado
    // Sombrero criollo de fieltro oscuro caído (x = 3052)
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.fillStyle = '#4e4033';
    ctx.beginPath();
    ctx.ellipse(3052, groundY - 3, 14, 3.8, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#362b21';
    ctx.beginPath();
    ctx.arc(3052, groundY - 4, 7.2, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1b1510';
    ctx.fillRect(3045, groundY - 5.5, 14, 2);

    // Pañuelo rojo obrero extendido sobre el pasto (x = 3098)
    ctx.fillStyle = '#c82828';
    ctx.beginPath();
    ctx.moveTo(3084, groundY - 1);
    ctx.quadraticCurveTo(3097, groundY - 11, 3112, groundY - 2);
    ctx.lineTo(3104, groundY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#191512';
    ctx.beginPath();
    ctx.moveTo(3092, groundY - 1);
    ctx.lineTo(3112, groundY - 2);
    ctx.lineTo(3104, groundY);
    ctx.closePath();
    ctx.fill();

    // Boina criolla caída al pie del montículo (x = 3144)
    ctx.fillStyle = '#2a241f';
    ctx.beginPath();
    ctx.ellipse(3144, groundY - 3.2, 11.5, 4.4, 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#433930';
    ctx.beginPath();
    ctx.ellipse(3143, groundY - 4.4, 7, 2.2, 0.12, 0, Math.PI * 2);
    ctx.fill();

    // Sombrero de ala caída junto al otro extremo (x = 3206)
    ctx.fillStyle = '#5c4b3a';
    ctx.beginPath();
    ctx.ellipse(3206, groundY - 2.8, 13.5, 3.6, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3f3226';
    ctx.beginPath();
    ctx.arc(3206, groundY - 3.8, 6.8, Math.PI, 0);
    ctx.fill();
    ctx.stroke();

    // Segundo pañuelo rojo caído sobre la tierra al costado derecho (x = 3238)
    ctx.fillStyle = '#c22626';
    ctx.beginPath();
    ctx.moveTo(3226, groundY - 1);
    ctx.quadraticCurveTo(3238, groundY - 9.5, 3250, groundY - 1.5);
    ctx.lineTo(3242, groundY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 4. Alambrado cerrado frente a la zanja, firmemente plantado en groundY = 600
    ctx.save();
    const fenceX1 = 2995;
    const fenceX2 = 3285;
    ctx.strokeStyle = '#181410';
    ctx.lineWidth = 1.25;
    for (const wy of [570, 580, 590]) {
      ctx.beginPath();
      ctx.moveTo(fenceX1, wy);
      ctx.lineTo(fenceX2, wy);
      ctx.stroke();
      for (let bx = fenceX1 + 22; bx < fenceX2 - 12; bx += 36) {
        ctx.beginPath();
        ctx.moveTo(bx - 2, wy - 2.5);
        ctx.lineTo(bx + 2, wy + 2.5);
        ctx.stroke();
      }
    }
    for (let px = fenceX1; px <= fenceX2; px += 72) {
      ctx.fillStyle = '#3c2d1f';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.fillRect(px - 2.5, 563, 5, groundY - 563);
      ctx.strokeRect(px - 2.5, 563, 5, groundY - 563);
    }
    ctx.restore();
  }

  private renderAct4DitchGuardBubble(ctx: CanvasRenderingContext2D): void {
    if (this.act.id !== 4 || this.act4EscortOrderTimer <= 0) return;
    const ditchGuard = this.guards.find((g) => g.id === 's4_3');
    if (!ditchGuard || ditchGuard.defeated || ditchGuard.stunTimer > 0) return;

    const viewW = this.getViewWidth();
    const alpha = Math.min(
      1,
      this.act4EscortOrderTimer / 0.65,
      (4.6 - this.act4EscortOrderTimer) / 0.35
    );
    const label = '«Ahora sí se acabó la huelga. Llévenlos a las zanjas.»';
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    const padX = 11;
    const boxW = Math.ceil(ctx.measureText(label).width) + padX * 2;
    const tailX = ditchGuard.x;
    const anchorX = Math.max(
      this.camX + boxW / 2 + 12,
      Math.min(this.camX + viewW - boxW / 2 - 12, tailX)
    );
    const boxY = ditchGuard.y - 108;
    ctx.fillStyle = 'rgba(18, 15, 13, 0.88)';
    ctx.strokeStyle = 'rgba(224, 159, 62, 0.65)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.roundRect(anchorX - boxW / 2, boxY, boxW, 24, 4);
    ctx.fill();
    ctx.stroke();

    // Puntero sutil uniendo el globo al guardia militar apostado junto al cerco
    const clampedTailX = Math.max(anchorX - boxW / 2 + 14, Math.min(anchorX + boxW / 2 - 14, tailX));
    ctx.fillStyle = 'rgba(18, 15, 13, 0.88)';
    ctx.beginPath();
    ctx.moveTo(clampedTailX - 5, boxY + 23.5);
    ctx.lineTo(clampedTailX + 5, boxY + 23.5);
    ctx.lineTo(clampedTailX, boxY + 30);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(224, 159, 62, 0.65)';
    ctx.beginPath();
    ctx.moveTo(clampedTailX - 5, boxY + 24);
    ctx.lineTo(clampedTailX, boxY + 30);
    ctx.lineTo(clampedTailX + 5, boxY + 24);
    ctx.stroke();

    ctx.fillStyle = '#f2e6cf';
    ctx.textAlign = 'center';
    ctx.fillText(label, anchorX, boxY + 15.5);
    ctx.restore();
  }

  private renderShadows(ctx: CanvasRenderingContext2D): void {
    for (const s of this.act.shadows) {
      ctx.save();
      const kind = s.coverKind || 'shadow';

      if (kind === 'column') {
        // Morning portico & classical fluted stone column to duck behind
        ctx.fillStyle = 'rgba(28, 25, 22, 0.24)';
        ctx.fillRect(s.x + 8, s.y + 8, s.w - 16, s.h - 8);

        const colW = 34;
        const colX = s.x + s.w / 2 - colW / 2;
        const stoneGrad = ctx.createLinearGradient(colX, s.y, colX + colW, s.y);
        stoneGrad.addColorStop(0, '#cfc3ae');
        stoneGrad.addColorStop(0.55, '#b8ab94');
        stoneGrad.addColorStop(1, '#847864');
        ctx.fillStyle = stoneGrad;
        ctx.strokeStyle = '#241f1b';
        ctx.lineWidth = 1.6;
        ctx.fillRect(colX, s.y + 12, colW, s.h - 22);
        ctx.strokeRect(colX, s.y + 12, colW, s.h - 22);

        // Fluting lines
        ctx.strokeStyle = 'rgba(42, 36, 30, 0.35)';
        ctx.lineWidth = 1;
        for (let fx = colX + 7; fx < colX + colW - 4; fx += 7) {
          ctx.beginPath();
          ctx.moveTo(fx, s.y + 16);
          ctx.lineTo(fx, s.y + s.h - 14);
          ctx.stroke();
        }

        // Capital & plinth
        ctx.fillStyle = '#c4b7a1';
        ctx.strokeStyle = '#241f1b';
        ctx.fillRect(colX - 7, s.y + 4, colW + 14, 10);
        ctx.strokeRect(colX - 7, s.y + 4, colW + 14, 10);
        ctx.fillRect(colX - 8, s.y + s.h - 12, colW + 16, 12);
        ctx.strokeRect(colX - 8, s.y + s.h - 12, colW + 16, 12);
      } else if (kind === 'carriage') {
        // Parked 1909 horse-drawn cab / victoria on morning Recoleta curb
        const bodyY = s.y + 24;
        const bodyH = s.h - 42;
        ctx.fillStyle = 'rgba(20, 18, 16, 0.25)';
        ctx.beginPath();
        ctx.ellipse(s.x + s.w / 2, s.y + s.h - 2, s.w * 0.46, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Coachwork body
        ctx.fillStyle = '#23201e';
        ctx.strokeStyle = '#0e0c0a';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(s.x + 10, bodyY + 12, s.w - 20, bodyH - 8, 6);
        ctx.fill();
        ctx.stroke();

        // Folded leather hood / cab window
        ctx.fillStyle = '#332c27';
        ctx.beginPath();
        ctx.roundRect(s.x + 18, bodyY - 8, s.w - 46, 26, [8, 8, 2, 2]);
        ctx.fill();
        ctx.stroke();

        // Brass trim & unlit coach lamp
        ctx.fillStyle = '#b48a46';
        ctx.fillRect(s.x + s.w - 22, bodyY + 4, 5, 8);
        ctx.fillRect(s.x + 22, bodyY + 16, s.w - 44, 2);

        // Spoked wheels
        [s.x + 28, s.x + s.w - 28].forEach((wx) => {
          const wy = s.y + s.h - 17;
          ctx.strokeStyle = '#181411';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(wx, wy, 15, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#735b43';
          ctx.lineWidth = 1.3;
          for (let sp = 0; sp < 6; sp++) {
            const ang = (sp * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(wx - Math.cos(ang) * 13, wy - Math.sin(ang) * 13);
            ctx.lineTo(wx + Math.cos(ang) * 13, wy + Math.sin(ang) * 13);
            ctx.stroke();
          }
        });
      } else if (kind === 'kiosk') {
        if (this.act.id !== 6) {
          // 1909 Buenos Aires green wrought-iron corner newspaper kiosk
          ctx.fillStyle = '#243a31';
          ctx.strokeStyle = '#111a16';
          ctx.lineWidth = 1.7;
          ctx.fillRect(s.x + 12, s.y + 18, s.w - 24, s.h - 18);
          ctx.strokeRect(s.x + 12, s.y + 18, s.w - 24, s.h - 18);

          // Copper/slate pitched roof
          ctx.fillStyle = '#3b4e48';
          ctx.beginPath();
          ctx.moveTo(s.x + 4, s.y + 20);
          ctx.lineTo(s.x + s.w / 2, s.y + 2);
          ctx.lineTo(s.x + s.w - 4, s.y + 20);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Hanging broadsheets
          ctx.fillStyle = '#d9cfb9';
          ctx.fillRect(s.x + 22, s.y + 34, 18, 24);
          ctx.fillRect(s.x + 46, s.y + 34, 18, 24);
          ctx.fillRect(s.x + 70, s.y + 34, 16, 24);
        }
      } else if (kind === 'coiron') {
        // Matas altas y orgánicas de coirón seco patagónico ondeando con el viento
        const baseY = s.y + s.h;
        ctx.fillStyle = 'rgba(18, 15, 11, 0.34)';
        ctx.beginPath();
        ctx.ellipse(s.x + s.w / 2, baseY - 2, s.w * 0.48, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        const blades = 18;
        for (let i = 0; i < blades; i++) {
          const t = i / (blades - 1);
          const bx = s.x + 8 + t * (s.w - 16);
          const archH = Math.sin(t * Math.PI) * 0.42 + 0.58;
          const bh = (s.h - 10) * archH * (0.86 + ((i * 7) % 5) * 0.04);
          const sway = Math.sin(this.worldTime * 3.2 + i * 0.65 + s.x * 0.01) * 4 - 5;
          ctx.strokeStyle = i % 3 === 0 ? '#6e5c3a' : i % 2 === 0 ? '#8c7549' : '#574a30';
          ctx.lineWidth = i % 2 === 0 ? 3.2 : 2.3;
          ctx.beginPath();
          ctx.moveTo(bx, baseY);
          ctx.quadraticCurveTo(bx + sway * 0.5, baseY - bh * 0.58, bx + sway, baseY - bh);
          ctx.stroke();
        }
      } else if (kind === 'wool_bales') {
        // Cobertura baja de fardos prensados en arpillera/paja seca con sombra de contacto
        const baseY = s.y + s.h;
        ctx.fillStyle = 'rgba(12, 10, 8, 0.38)';
        ctx.beginPath();
        ctx.ellipse(s.x + s.w * 0.5, baseY - 1, s.w * 0.48, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        const bales = [
          { x: s.x + 3, y: baseY - 34, w: s.w * 0.47, h: 34, tone: 0, stamp: 'S.C.' },
          { x: s.x + s.w * 0.5, y: baseY - 34, w: s.w * 0.47, h: 34, tone: 1, stamp: undefined },
          { x: s.x + s.w * 0.21, y: baseY - 64, w: s.w * 0.56, h: 31, tone: 2, stamp: 'II' },
        ];
        // Sombra de contacto entre la fila inferior y el fardo superior
        ctx.fillStyle = 'rgba(14, 10, 7, 0.36)';
        ctx.fillRect(bales[2].x + 4, bales[2].y + bales[2].h - 3, bales[2].w - 8, 5);
        for (const b of bales) {
          this.drawEditorialBale(ctx, b.x, b.y, b.w, b.h, { tone: b.tone, stamp: b.stamp });
        }
      } else if (kind === 'wool_cart') {
        // Carro rural de lana detenido a ras del suelo para agacharse detrás
        const baseY = s.y + s.h;
        ctx.fillStyle = 'rgba(12, 10, 8, 0.36)';
        ctx.beginPath();
        ctx.ellipse(s.x + s.w / 2, baseY - 2, s.w * 0.48, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Fardos cargados sobre la chata
        this.drawEditorialBale(ctx, s.x + 14, baseY - 68, 42, 25, { tone: 2, compact: true });
        this.drawEditorialBale(ctx, s.x + 56, baseY - 65, 46, 23, { tone: 0, compact: true });
        // Caja de madera rústica
        ctx.fillStyle = '#4a3423';
        ctx.fillRect(s.x + 8, baseY - 46, s.w - 16, 26);
        ctx.strokeRect(s.x + 8, baseY - 46, s.w - 16, 26);
        // Ruedas de carro
        for (const wx of [s.x + 28, s.x + s.w - 28]) {
          ctx.strokeStyle = '#18130e';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(wx, baseY - 16, 15, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#6c5138';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(wx - 13, baseY - 16);
          ctx.lineTo(wx + 13, baseY - 16);
          ctx.moveTo(wx, baseY - 29);
          ctx.lineTo(wx, baseY - 3);
          ctx.stroke();
        }
      } else if (kind === 'iron_shed') {
        // Cobertizo/galpón bajo de chapa acanalada patagónica
        const baseY = s.y + s.h;
        ctx.fillStyle = '#323a40';
        ctx.strokeStyle = '#121518';
        ctx.lineWidth = 1.5;
        ctx.fillRect(s.x + 6, s.y + 18, s.w - 12, s.h - 18);
        ctx.strokeRect(s.x + 6, s.y + 18, s.w - 12, s.h - 18);
        // Acanalado vertical
        ctx.strokeStyle = 'rgba(205, 214, 220, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let rx = s.x + 14; rx < s.x + s.w - 8; rx += 9) {
          ctx.moveTo(rx, s.y + 19);
          ctx.lineTo(rx, baseY - 1);
        }
        ctx.stroke();
        // Techo de chapa inclinada con óxido ocre
        ctx.fillStyle = '#4e4135';
        ctx.strokeStyle = '#121518';
        ctx.beginPath();
        ctx.moveTo(s.x, s.y + 22);
        ctx.lineTo(s.x + s.w * 0.5, s.y + 4);
        ctx.lineTo(s.x + s.w, s.y + 22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Puerta abierta en penumbra
        ctx.fillStyle = 'rgba(10, 10, 12, 0.62)';
        ctx.fillRect(s.x + s.w * 0.3, baseY - 56, s.w * 0.4, 56);
      } else if (kind === 'overturned_cart') {
        // Chata o carro de campamento volcado de costado sobre la estepa (cobertura opaca en tinta)
        const baseY = s.y + s.h;
        ctx.fillStyle = 'rgba(12, 10, 8, 0.36)';
        ctx.beginPath();
        ctx.ellipse(s.x + s.w / 2, baseY - 2, s.w * 0.48, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Caja volcada inclinada con tablas de madera oscura
        ctx.save();
        ctx.translate(s.x + s.w * 0.48, baseY - 28);
        ctx.rotate(-0.22);
        ctx.fillStyle = '#473322';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.6;
        ctx.fillRect(-s.w * 0.42, -24, s.w * 0.84, 42);
        ctx.strokeRect(-s.w * 0.42, -24, s.w * 0.84, 42);
        // Tablas y refuerzos de hierro
        ctx.strokeStyle = '#241a12';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-s.w * 0.42, -10);
        ctx.lineTo(s.w * 0.42, -10);
        ctx.moveTo(-s.w * 0.42, 4);
        ctx.lineTo(s.w * 0.42, 4);
        ctx.stroke();
        ctx.fillStyle = '#23282e';
        ctx.fillRect(-s.w * 0.22, -24, 5, 42);
        ctx.fillRect(s.w * 0.16, -24, 5, 42);
        ctx.restore();

        // Rueda caída apoyada delante + eje asomando
        const wx = s.x + s.w * 0.72;
        const wy = baseY - 19;
        ctx.strokeStyle = '#14100d';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(wx, wy, 17, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#684e36';
        ctx.lineWidth = 1.3;
        for (let r = 0; r < 6; r++) {
          const ang = (r * Math.PI) / 3 + 0.3;
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.lineTo(wx + Math.cos(ang) * 15, wy + Math.sin(ang) * 15);
          ctx.stroke();
        }
        ctx.fillStyle = '#8b6f47';
        ctx.beginPath();
        ctx.arc(wx, wy, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (kind === 'railway_crates') {
        // Pilas de cajones de madera de almacén/ferrocarril años 1920
        const baseY = s.y + s.h;
        ctx.fillStyle = 'rgba(12, 10, 8, 0.38)';
        ctx.beginPath();
        ctx.ellipse(s.x + s.w * 0.5, baseY - 1, s.w * 0.48, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        const leftW = Math.round(s.w * 0.48);
        const rightW = Math.round(s.w * 0.46);
        const topW = Math.round(s.w * 0.54);
        const topX = Math.round(s.x + s.w * 0.18);
        const topY = baseY - 72;

        this.drawEditorialCrate(ctx, s.x + 4, baseY - 42, leftW, 42, { tone: 0, diagDir: 1, stamp: 'F.C.' });
        this.drawEditorialCrate(ctx, s.x + Math.round(s.w * 0.5), baseY - 38, rightW, 38, { tone: 1, diagDir: -1 });
        // Sombra de apoyo del cajón superior sobre la fila inferior
        ctx.fillStyle = 'rgba(12, 9, 6, 0.36)';
        ctx.fillRect(topX + 2, topY + 30, topW - 4, 4);
        this.drawEditorialCrate(ctx, topX, topY, topW, 32, { tone: 2, diagDir: 1, stamp: '21' });
      } else if (kind === 'canadon_rock') {
        // Afloramiento de roca basáltica del cañadón/cordillera con facetas, grietas en tinta y matojos secos
        const baseY = s.y + s.h;
        const ink = '#120e0b';
        ctx.fillStyle = 'rgba(12, 10, 8, 0.42)';
        ctx.beginPath();
        ctx.ellipse(s.x + s.w / 2, baseY - 2, s.w * 0.49, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Peñasco principal tallado con facetas
        const peakX = s.x + s.w * 0.4;
        const peakY = s.y + 7;
        const rightShoulderX = s.x + s.w * 0.72;
        const rightShoulderY = s.y + 18;
        const midRidgeX = s.x + s.w * 0.54;
        const midRidgeY = s.y + 44;

        ctx.fillStyle = '#4c443c';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        ctx.moveTo(s.x + 5, baseY);
        ctx.lineTo(s.x + 11, s.y + 34);
        ctx.lineTo(s.x + s.w * 0.23, s.y + 20);
        ctx.lineTo(peakX, peakY);
        ctx.lineTo(rightShoulderX, rightShoulderY);
        ctx.lineTo(s.x + s.w - 8, s.y + 40);
        ctx.lineTo(s.x + s.w - 3, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Faceta en sombra izquierda/inferior
        ctx.fillStyle = '#332d27';
        ctx.beginPath();
        ctx.moveTo(s.x + 5, baseY);
        ctx.lineTo(s.x + 11, s.y + 34);
        ctx.lineTo(s.x + s.w * 0.23, s.y + 20);
        ctx.lineTo(peakX, peakY);
        ctx.lineTo(midRidgeX, midRidgeY);
        ctx.lineTo(s.x + s.w * 0.45, baseY);
        ctx.closePath();
        ctx.fill();

        // Facetas iluminadas derecha-superior
        ctx.fillStyle = '#6a6054';
        ctx.beginPath();
        ctx.moveTo(peakX, peakY);
        ctx.lineTo(rightShoulderX, rightShoulderY);
        ctx.lineTo(s.x + s.w - 10, s.y + 40);
        ctx.lineTo(midRidgeX, midRidgeY);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#7b7062';
        ctx.beginPath();
        ctx.moveTo(peakX, peakY);
        ctx.lineTo(s.x + s.w * 0.56, s.y + 14);
        ctx.lineTo(midRidgeX + 4, s.y + 28);
        ctx.lineTo(s.x + s.w * 0.44, s.y + 25);
        ctx.closePath();
        ctx.fill();

        // Aristas, grietas y trazos de sombreado en tinta artesanal
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(peakX, peakY);
        ctx.lineTo(midRidgeX, midRidgeY);
        ctx.lineTo(s.x + s.w * 0.45, baseY);
        ctx.moveTo(midRidgeX, midRidgeY);
        ctx.lineTo(s.x + s.w - 11, s.y + 43);
        ctx.moveTo(s.x + s.w * 0.23, s.y + 20);
        ctx.lineTo(s.x + s.w * 0.34, s.y + 42);
        ctx.lineTo(s.x + s.w * 0.26, s.y + 62);
        ctx.moveTo(rightShoulderX - 4, rightShoulderY + 4);
        ctx.lineTo(s.x + s.w * 0.65, s.y + 58);
        ctx.stroke();

        // Achurado fino en la cara sombreada izquierda
        ctx.strokeStyle = 'rgba(18, 14, 11, 0.52)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        for (let hy = s.y + 38; hy < baseY - 8; hy += 7) {
          ctx.moveTo(s.x + 14, hy);
          ctx.lineTo(s.x + 28, hy + 4);
        }
        ctx.stroke();

        // Motas minerales / liquen austral muy sutiles
        ctx.fillStyle = 'rgba(156, 147, 118, 0.38)';
        ctx.fillRect(s.x + s.w * 0.56, s.y + 22, 6, 3);
        ctx.fillRect(s.x + s.w * 0.62, s.y + 31, 4, 2.5);
        ctx.fillRect(s.x + s.w * 0.25, s.y + 46, 5, 2.5);

        // Bloque de piedra secundario apoyado en la base derecha
        ctx.fillStyle = '#3f3831';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(s.x + s.w * 0.56, baseY);
        ctx.lineTo(s.x + s.w * 0.64, baseY - 22);
        ctx.lineTo(s.x + s.w * 0.86, baseY - 19);
        ctx.lineTo(s.x + s.w - 1, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#5a5046';
        ctx.beginPath();
        ctx.moveTo(s.x + s.w * 0.64, baseY - 22);
        ctx.lineTo(s.x + s.w * 0.86, baseY - 19);
        ctx.lineTo(s.x + s.w * 0.92, baseY - 6);
        ctx.lineTo(s.x + s.w * 0.72, baseY - 8);
        ctx.closePath();
        ctx.fill();

        // Re-delinear contorno exterior principal para nitidez
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(s.x + 5, baseY);
        ctx.lineTo(s.x + 11, s.y + 34);
        ctx.lineTo(s.x + s.w * 0.23, s.y + 20);
        ctx.lineTo(peakX, peakY);
        ctx.lineTo(rightShoulderX, rightShoulderY);
        ctx.lineTo(s.x + s.w - 8, s.y + 40);
        ctx.lineTo(s.x + s.w - 3, baseY);
        ctx.stroke();

        // Matojos secos de coirón en la base de la roca
        ctx.lineCap = 'round';
        for (const [tx, count] of [
          [s.x + 10, 4],
          [s.x + s.w * 0.48, 3],
          [s.x + s.w - 9, 4],
        ] as const) {
          for (let b = 0; b < count; b++) {
            const spread = (b - (count - 1) / 2) * 3.8;
            ctx.strokeStyle = b % 2 === 0 ? '#8c7549' : '#655434';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(tx + spread * 0.35, baseY);
            ctx.quadraticCurveTo(tx + spread * 0.7, baseY - 8, tx + spread * 1.4, baseY - 13 - (b % 2) * 4);
            ctx.stroke();
          }
        }
      } else if (kind === 'palermo_tree') {
        this.drawPalermoTree(ctx, s.x + s.w / 2, s.y + s.h, 1.0);
      } else if (kind === 'zaguan_pillar') {
        // Pilares y zaguán porteño de mampostería y madera oscura para ocultarse de día
        const baseY = s.y + s.h;
        const ink = '#120e0b';
        ctx.fillStyle = 'rgba(14, 11, 9, 0.34)';
        ctx.beginPath();
        ctx.ellipse(s.x + s.w / 2, baseY - 1, s.w * 0.48, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Fondo del hueco de zaguán con puerta de madera tablerada
        const wallX = s.x + 10;
        const wallW = s.w - 20;
        const wallTop = s.y + 10;
        ctx.fillStyle = '#7e6e5c';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.6;
        ctx.fillRect(wallX, wallTop, wallW, baseY - wallTop);
        ctx.strokeRect(wallX, wallTop, wallW, baseY - wallTop);

        ctx.fillStyle = '#2d1f15';
        ctx.fillRect(wallX + 14, wallTop + 16, wallW - 28, baseY - (wallTop + 16));
        ctx.strokeRect(wallX + 14, wallTop + 16, wallW - 28, baseY - (wallTop + 16));
        ctx.strokeStyle = '#4f3827';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(s.x + s.w / 2, wallTop + 18);
        ctx.lineTo(s.x + s.w / 2, baseY - 2);
        ctx.stroke();

        // Pilares laterales con capitel y zócalo
        for (const px of [s.x + 4, s.x + s.w - 22]) {
          ctx.fillStyle = '#978772';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.5;
          ctx.fillRect(px, s.y + 12, 18, s.h - 12);
          ctx.strokeRect(px, s.y + 12, 18, s.h - 12);
          ctx.fillStyle = '#b4a38c';
          ctx.fillRect(px - 3, s.y + 4, 24, 9);
          ctx.strokeRect(px - 3, s.y + 4, 24, 9);
          ctx.fillStyle = '#65594a';
          ctx.fillRect(px - 2, baseY - 22, 22, 22);
          ctx.strokeRect(px - 2, baseY - 22, 22, 22);
        }

        // Dintel superior moldurado
        ctx.fillStyle = '#ab9a83';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.6;
        ctx.fillRect(s.x, s.y, s.w, 10);
        ctx.strokeRect(s.x, s.y, s.w, 10);
      } else {
        ctx.fillStyle = 'rgba(8, 8, 10, 0.72)';
        ctx.beginPath();
        ctx.roundRect(s.x, s.y, s.w, s.h, [s.w / 2, s.w / 2, 0, 0]);
        ctx.fill();

        ctx.strokeStyle = 'rgba(224, 159, 62, 0.28)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  private renderCoverForeground(ctx: CanvasRenderingContext2D): void {
    const cx = this.px + PLAYER_W / 2;
    const footY = this.py + this.currentHeight();

    // Pista mínima y discreta solo cuando el jugador está parado dentro de una cobertura sin agacharse
    if (!this.horse?.mounted && !this.crouching && this.grounded && this.stealthState !== 'hidden' && !this.ended) {
      const insideCover = this.act.shadows.some(
        (s) => cx >= s.x && cx <= s.x + s.w && footY >= s.y && footY <= s.y + s.h + 6
      );
      if (insideCover) {
        ctx.save();
        const hint = '[S] Ocultarse';
        ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
        const w = Math.ceil(ctx.measureText(hint).width) + 12;
        const hx = cx - w / 2;
        const hy = this.py - 22;
        ctx.fillStyle = 'rgba(16, 13, 11, 0.72)';
        ctx.strokeStyle = 'rgba(243, 236, 226, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(hx, hy, w, 16, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(243, 236, 226, 0.88)';
        ctx.textAlign = 'center';
        ctx.fillText(hint, cx, hy + 11.2);
        ctx.restore();
      }
    }
  }

  private drawEditorialBale(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    opts?: { tone?: number; stamp?: string; compact?: boolean }
  ): void {
    ctx.save();
    const ink = '#120e0b';
    const compact = opts?.compact ?? false;
    const tone = opts?.tone ?? Math.abs(Math.floor(x * 0.13 + y * 0.07)) % 3;
    const palettes = [
      { top: '#9e885d', mid: '#826d47', bot: '#604f32', strawLight: '#baa477', strawDark: '#473923' },
      { top: '#8f7b53', mid: '#74613f', bot: '#56462c', strawLight: '#ad976a', strawDark: '#3f321e' },
      { top: '#a79268', mid: '#8b764f', bot: '#675638', strawLight: '#c4ae82', strawDark: '#4e3f27' },
    ];
    const pal = palettes[tone % palettes.length];

    const tx1 = x + w * 0.28;
    const tx2 = x + w * 0.72;
    const cx = x + w * 0.5;
    const cy = y + h * 0.5;
    const r = Math.min(4.5, w * 0.1, h * 0.2);
    const bulge = compact ? 0.8 : 1.7;
    const cinch = compact ? 0.8 : 1.5;

    // Silueta orgánica abombada en costados y levemente hundida bajo cada atadura
    const traceBalePath = () => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.quadraticCurveTo((x + r + tx1) * 0.5, y - 0.5, tx1, y + cinch);
      ctx.quadraticCurveTo(cx, y - 0.6, tx2, y + cinch);
      ctx.quadraticCurveTo((tx2 + x + w - r) * 0.5, y - 0.5, x + w - r, y);
      ctx.quadraticCurveTo(x + w + bulge, cy, x + w - r, y + h);
      ctx.quadraticCurveTo((tx2 + x + w - r) * 0.5, y + h + 0.5, tx2, y + h - cinch * 0.7);
      ctx.quadraticCurveTo(cx, y + h + 0.6, tx1, y + h - cinch * 0.7);
      ctx.quadraticCurveTo((x + r + tx1) * 0.5, y + h + 0.5, x + r, y + h);
      ctx.quadraticCurveTo(x - bulge, cy, x + r, y);
      ctx.closePath();
    };

    const grad = ctx.createLinearGradient(0, y, 0, y + h);
    grad.addColorStop(0, pal.top);
    grad.addColorStop(0.55, pal.mid);
    grad.addColorStop(1, pal.bot);
    traceBalePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Textura interna de paja seca / arpillera entrecruzada dentro de la silueta
    ctx.save();
    traceBalePath();
    ctx.clip();

    // Borde superior iluminado y sombra de contacto inferior
    ctx.fillStyle = 'rgba(232, 212, 168, 0.22)';
    ctx.fillRect(x, y, w, Math.max(3, h * 0.16));
    ctx.fillStyle = 'rgba(18, 13, 9, 0.22)';
    ctx.fillRect(x, y + h - Math.max(3, h * 0.16), w, Math.max(3, h * 0.16));

    // Capas horizontales de heno prensado y trazos cortos entrecruzados
    const seedBase = Math.abs(Math.sin(x * 0.17 + y * 0.31) * 1000);
    const strokeStepX = compact ? 7 : 6;
    const strokeStepY = compact ? 5 : 4.5;
    for (let py = y + 3; py < y + h - 2; py += strokeStepY) {
      for (let px = x + 3; px < x + w - 4; px += strokeStepX) {
        const h1 = (Math.sin(px * 0.73 + py * 1.19 + seedBase) + 1) * 0.5;
        const h2 = (Math.cos(px * 1.37 - py * 0.61 + seedBase) + 1) * 0.5;
        const ang = (h1 - 0.5) * 0.55;
        const len = 3.2 + h2 * 4.2;
        ctx.strokeStyle = h2 > 0.52 ? pal.strawLight : pal.strawDark;
        ctx.globalAlpha = h2 > 0.52 ? 0.36 : 0.32;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + Math.cos(ang) * len, py + Math.sin(ang) * len);
        ctx.stroke();
        if (!compact && h1 > 0.72) {
          ctx.beginPath();
          ctx.moveTo(px + 2, py + 1.5);
          ctx.lineTo(px + 1 + Math.sin(ang) * 3.5, py - 2.2);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;

    // Sello tenue de estibaje o número desgastado en tinta oscura (sin rayas rojas)
    if (opts?.stamp && w >= 38 && h >= 22) {
      ctx.fillStyle = 'rgba(26, 18, 12, 0.44)';
      ctx.font = '700 7px "Fraunces", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(opts.stamp, cx, cy + 2.5);
    }
    ctx.restore();

    // Contorno principal en tinta
    traceBalePath();
    ctx.strokeStyle = ink;
    ctx.lineWidth = compact ? 1.2 : 1.45;
    ctx.stroke();

    // Dos sogas / flejes tensos atando verticalmente cada fardo (con surco sombreado y nudo)
    for (const tx of [tx1, tx2]) {
      ctx.strokeStyle = 'rgba(18, 13, 8, 0.42)';
      ctx.lineWidth = compact ? 2.1 : 2.8;
      ctx.beginPath();
      ctx.moveTo(tx, y + cinch);
      ctx.quadraticCurveTo(tx + (tx < cx ? -0.7 : 0.7), cy, tx, y + h - cinch * 0.7);
      ctx.stroke();

      ctx.strokeStyle = '#2d2217';
      ctx.lineWidth = compact ? 1.2 : 1.55;
      ctx.beginPath();
      ctx.moveTo(tx, y + cinch - 0.3);
      ctx.quadraticCurveTo(tx + (tx < cx ? -0.7 : 0.7), cy, tx, y + h - cinch * 0.7 + 0.3);
      ctx.stroke();

      if (!compact) {
        ctx.fillStyle = '#3d2f20';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(tx, y + h * 0.36, 1.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Briznas o fibras sueltas asomando por los bordes y esquinas
    if (!compact) {
      const wisps = [
        { wx: x + 0.5, wy: y + h * 0.28, dx: -4.2, dy: -1.8 },
        { wx: x + 0.5, wy: y + h * 0.68, dx: -3.6, dy: 1.5 },
        { wx: x + w - 0.5, wy: y + h * 0.32, dx: 4.4, dy: -1.4 },
        { wx: x + w - 0.5, wy: y + h * 0.72, dx: 3.8, dy: 1.8 },
        { wx: x + w * 0.14, wy: y + 0.5, dx: -2.2, dy: -3.4 },
        { wx: x + w * 0.84, wy: y + 0.5, dx: 2.5, dy: -3.1 },
      ];
      for (let i = 0; i < wisps.length; i++) {
        const ws = wisps[i];
        ctx.strokeStyle = i % 2 === 0 ? pal.strawLight : '#2a2015';
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(ws.wx, ws.wy);
        ctx.quadraticCurveTo(ws.wx + ws.dx * 0.55, ws.wy + ws.dy * 0.25, ws.wx + ws.dx, ws.wy + ws.dy);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  private drawEditorialCrate(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    opts?: { tone?: number; diagDir?: 1 | -1; stamp?: string }
  ): void {
    ctx.save();
    const ink = '#120e0b';
    const tone = opts?.tone ?? Math.abs(Math.floor(x * 0.11 + y * 0.09)) % 3;
    const diagDir = opts?.diagDir ?? (Math.floor(x * 0.05) % 2 === 0 ? 1 : -1);
    const frame = Math.max(4.5, Math.min(7, Math.min(w, h) * 0.14));
    const ix = x + frame;
    const iy = y + frame;
    const iw = Math.max(8, w - frame * 2);
    const ih = Math.max(8, h - frame * 2);

    const plankTones = [
      ['#694b30', '#5e432a', '#64472d', '#543b25'],
      ['#5c4129', '#66492f', '#553c26', '#60452b'],
      ['#725335', '#64482e', '#6c4f33', '#5a4028'],
    ][tone % 3];

    // 1) Tablones horizontales individuales dentro del cajón
    const plankCount = h >= 44 ? 4 : 3;
    const plankH = ih / plankCount;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ix, iy, iw, ih);
    ctx.clip();

    for (let i = 0; i < plankCount; i++) {
      const py = iy + i * plankH;
      const ph = i === plankCount - 1 ? iy + ih - py : plankH;
      ctx.fillStyle = plankTones[i % plankTones.length];
      ctx.fillRect(ix, py, iw, ph);

      // Luz sutil arriba y vetas finas de madera en cada tabla
      ctx.fillStyle = 'rgba(205, 168, 120, 0.14)';
      ctx.fillRect(ix, py, iw, 1.2);
      ctx.strokeStyle = 'rgba(34, 22, 12, 0.34)';
      ctx.lineWidth = 0.85;
      for (let g = 0; g < 2; g++) {
        const gy = py + ph * (0.34 + g * 0.35);
        const wave = ((i + g) % 2 === 0 ? 1 : -1) * 1.4;
        ctx.beginPath();
        ctx.moveTo(ix + 2, gy);
        ctx.bezierCurveTo(ix + iw * 0.35, gy + wave, ix + iw * 0.65, gy - wave, ix + iw - 2, gy);
        ctx.stroke();
      }
      if (i > 0) {
        ctx.strokeStyle = '#18110b';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(ix, py);
        ctx.lineTo(ix + iw, py);
        ctx.stroke();
      }
    }

    // Sello tenue en la tabla central antes del travesaño
    if (opts?.stamp && iw >= 28 && ih >= 20) {
      ctx.fillStyle = 'rgba(26, 18, 12, 0.40)';
      ctx.font = '700 6.5px "Fraunces", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(opts.stamp, ix + iw * 0.5, iy + ih * 0.5 + 2.2);
    }

    // 2) Travesaño diagonal con espesor real, borde iluminado y sombra proyectada sobre los tablones
    const diagThick = Math.max(4.5, Math.min(7, Math.min(w, h) * 0.13));
    const xA = ix - 2;
    const xB = ix + iw + 2;
    const yA = diagDir === 1 ? iy - 2 : iy + ih + 2;
    const yB = diagDir === 1 ? iy + ih + 2 : iy - 2;
    const dx = xB - xA;
    const dy = yB - yA;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * (diagThick * 0.5);
    const ny = (dx / len) * (diagThick * 0.5);

    // Sombra proyectada debajo del listón diagonal
    ctx.fillStyle = 'rgba(14, 10, 6, 0.44)';
    ctx.beginPath();
    ctx.moveTo(xA + nx + 1.5, yA + ny + 2);
    ctx.lineTo(xB + nx + 1.5, yB + ny + 2);
    ctx.lineTo(xB - nx + 1.5, yB - ny + 2);
    ctx.lineTo(xA - nx + 1.5, yA - ny + 2);
    ctx.closePath();
    ctx.fill();

    // Cuerpo del listón diagonal
    const diagGrad = ctx.createLinearGradient(xA, yA, xB, yB);
    diagGrad.addColorStop(0, '#7d5b3b');
    diagGrad.addColorStop(0.5, '#705033');
    diagGrad.addColorStop(1, '#5d4128');
    ctx.fillStyle = diagGrad;
    ctx.beginPath();
    ctx.moveTo(xA + nx, yA + ny);
    ctx.lineTo(xB + nx, yB + ny);
    ctx.lineTo(xB - nx, yB - ny);
    ctx.lineTo(xA - nx, yA - ny);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Borde superior iluminado del listón diagonal
    const topNx = ny < 0 ? nx : -nx;
    const topNy = ny < 0 ? ny : -ny;
    ctx.strokeStyle = 'rgba(218, 184, 136, 0.42)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(xA + topNx * 0.72, yA + topNy * 0.72);
    ctx.lineTo(xB + topNx * 0.72, yB + topNy * 0.72);
    ctx.stroke();

    ctx.restore();

    // 3) Marco perimetral de listones de madera
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.35;

    // Listones verticales (izq. y der.)
    ctx.fillStyle = '#735336';
    ctx.fillRect(x, y, frame, h);
    ctx.strokeRect(x, y, frame, h);
    ctx.fillStyle = '#62452b';
    ctx.fillRect(x + w - frame, y, frame, h);
    ctx.strokeRect(x + w - frame, y, frame, h);

    // Listón superior (con bisel iluminado arriba)
    ctx.fillStyle = '#805d3d';
    ctx.fillRect(x, y, w, frame);
    ctx.fillStyle = 'rgba(222, 190, 144, 0.34)';
    ctx.fillRect(x + 1, y + 1, w - 2, 1.5);
    ctx.strokeRect(x, y, w, frame);

    // Listón inferior (con sombreado/desgaste en el apoyo al suelo)
    ctx.fillStyle = '#5a3f27';
    ctx.fillRect(x, y + h - frame, w, frame);
    ctx.fillStyle = 'rgba(14, 10, 6, 0.34)';
    ctx.fillRect(x + 1, y + h - 3, w - 2, 2.5);
    ctx.strokeRect(x, y + h - frame, w, frame);

    // Uniones en las 4 esquinas del marco
    ctx.strokeStyle = '#18120c';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(x + frame, y);
    ctx.lineTo(x + frame, y + frame);
    ctx.moveTo(x + w - frame, y);
    ctx.lineTo(x + w - frame, y + frame);
    ctx.moveTo(x + frame, y + h - frame);
    ctx.lineTo(x + frame, y + h);
    ctx.moveTo(x + w - frame, y + h - frame);
    ctx.lineTo(x + w - frame, y + h);
    ctx.stroke();

    // 4) Clavos / remaches oscuros en esquinas y extremos del travesaño
    const nailOffset = frame * 0.5;
    const nails = [
      { nx: x + nailOffset, ny: y + nailOffset },
      { nx: x + w - nailOffset, ny: y + nailOffset },
      { nx: x + nailOffset, ny: y + h - nailOffset },
      { nx: x + w - nailOffset, ny: y + h - nailOffset },
      { nx: diagDir === 1 ? ix + 3 : ix + iw - 3, ny: iy + 3 },
      { nx: diagDir === 1 ? ix + iw - 3 : ix + 3, ny: iy + ih - 3 },
    ];
    for (const n of nails) {
      ctx.fillStyle = '#191410';
      ctx.beginPath();
      ctx.arc(n.nx, n.ny, 1.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(164, 146, 124, 0.45)';
      ctx.fillRect(n.nx - 0.5, n.ny - 0.8, 0.8, 0.8);
    }

    // Contorno exterior firme en tinta
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, w, h);

    ctx.restore();
  }

  private renderCheckpoints(ctx: CanvasRenderingContext2D): void {
    for (let i = 0; i < this.act.checkpoints.length; i++) {
      if (i === 0) continue;
      const cp = this.act.checkpoints[i];
      const active = i <= this.activeCheckpointIdx;
      ctx.save();
      ctx.fillStyle = '#2d251f';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.4;
      ctx.fillRect(cp.x - 2, cp.y - 72, 4, 72);
      ctx.strokeRect(cp.x - 2, cp.y - 72, 4, 72);

      ctx.fillStyle = active ? '#c82828' : '#554d47';
      ctx.beginPath();
      ctx.moveTo(cp.x + 2, cp.y - 70);
      ctx.lineTo(cp.x + 30, cp.y - 59);
      ctx.lineTo(cp.x + 2, cp.y - 48);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (active) {
        const glow = ctx.createRadialGradient(cp.x, cp.y - 72, 2, cp.x, cp.y - 72, 30);
        glow.addColorStop(0, 'rgba(224, 159, 62, 0.58)');
        glow.addColorStop(1, 'rgba(224, 159, 62, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cp.x, cp.y - 72, 30, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private renderPlatforms(ctx: CanvasRenderingContext2D): void {
    for (const p of this.act.platforms) {
      ctx.save();
      if (p.kind === 'ground' || p.kind === 'ice') {
        if (
          (this.act.id === 1 ||
            this.act.id === 2 ||
            this.act.id === 3 ||
            this.act.id === 4 ||
            this.act.id === 5) &&
          p.kind === 'ground'
        ) {
          // Suelo patagónico de ripio, tierra fría y matas bajas de coirón (en Acto III agrega terraplén, durmientes y rieles; en Acto IV corta cauce hundido en los vados)
          const fords =
            this.act.id === 4 && this.act.hazards
              ? this.act.hazards
                  .filter((hz) => hz.kind === 'meltwater_ford')
                  .sort((a, b) => a.x - b.x)
              : [];
          const soilGrad = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
          soilGrad.addColorStop(0, '#443a2e');
          soilGrad.addColorStop(0.22, '#2e261f');
          soilGrad.addColorStop(1, '#1d1814');
          ctx.fillStyle = soilGrad;

          if (fords.length === 0) {
            ctx.fillRect(p.x, p.y, p.w, p.h);
            // Borde superior polvoriento de ripio ocre-gris
            ctx.fillStyle = '#75664e';
            ctx.fillRect(p.x, p.y, p.w, 5);
            ctx.strokeStyle = '#14110e';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.w, p.y);
            ctx.stroke();
          } else {
            // Cortar la línea recta del camino para que cada vado quede levemente hundido dentro de la franja marrón del piso
            ctx.beginPath();
            ctx.moveTo(p.x, p.y + p.h);
            ctx.lineTo(p.x, p.y);
            for (const f of fords) {
              const approach = Math.min(150, Math.floor(f.w * 0.2));
              const wStart = f.x + approach;
              const wEnd = f.x + f.w - approach;
              ctx.lineTo(f.x, p.y);
              ctx.lineTo(wStart, p.y + 6);
              ctx.lineTo(wStart + 24, p.y + 24);
              ctx.lineTo(wEnd - 24, p.y + 24);
              ctx.lineTo(wEnd, p.y + 6);
              ctx.lineTo(f.x + f.w, p.y);
            }
            ctx.lineTo(p.x + p.w, p.y);
            ctx.lineTo(p.x + p.w, p.y + p.h);
            ctx.closePath();
            ctx.fill();

            // Dibujar la línea superior recta y la cinta de ripio ocre solo fuera de los vados
            let segStart = p.x;
            for (const f of fords) {
              if (f.x > segStart) {
                const segW = f.x - segStart;
                ctx.fillStyle = '#75664e';
                ctx.fillRect(segStart, p.y, segW, 5);
                ctx.strokeStyle = '#14110e';
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.moveTo(segStart, p.y);
                ctx.lineTo(f.x, p.y);
                ctx.stroke();
              }
              segStart = f.x + f.w;
            }
            if (segStart < p.x + p.w) {
              const segW = p.x + p.w - segStart;
              ctx.fillStyle = '#75664e';
              ctx.fillRect(segStart, p.y, segW, 5);
              ctx.strokeStyle = '#14110e';
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(segStart, p.y);
              ctx.lineTo(p.x + p.w, p.y);
              ctx.stroke();
            }
          }

          // Cantos rodados / ripio disperso determinístico y pequeñas matas de coirón al borde
          const step = 36;
          const start = Math.max(p.x, Math.floor(this.camX / step) * step);
          const end = Math.min(p.x + p.w, this.camX + 1600);
          for (let bx = start; bx < end; bx += step) {
            const hash = Math.abs(Math.sin(bx * 0.173) * 1000) % 1;
            const py1 = p.y + 9 + hash * 18;
            const inFordSpan = fords.some((f) => bx >= f.x - 10 && bx <= f.x + f.w + 10);
            if (!inFordSpan) {
              ctx.fillStyle = hash > 0.55 ? 'rgba(148, 136, 118, 0.36)' : 'rgba(90, 84, 76, 0.42)';
              ctx.beginPath();
              ctx.ellipse(bx + 8 + hash * 14, py1, 3.2 + hash * 3, 1.8 + hash * 1.1, 0, 0, Math.PI * 2);
              ctx.fill();
            }
            if (hash > 0.35) {
              ctx.fillStyle = 'rgba(22, 18, 14, 0.38)';
              ctx.beginPath();
              ctx.ellipse(bx + 22, p.y + 28 + (1 - hash) * 20, 4.2, 2, 0.2, 0, Math.PI * 2);
              ctx.fill();
            }
            // Pequeñas matas secas de coirón en el borde (se omiten dentro de los vados hundidos)
            if (!inFordSpan && (Math.floor(bx / step) % 3) === 0) {
              const gx = bx + 12 + hash * 10;
              const sway =
                this.windDir *
                (1.2 + this.windStrength * 9.5 + Math.sin(this.worldTime * (4 + this.windStrength * 9) + bx * 0.08) * (0.9 + this.windStrength * 2.6));
              const drop = this.windStrength * 2.4;
              ctx.strokeStyle = '#8b764c';
              ctx.lineWidth = 1.3;
              ctx.beginPath();
              ctx.moveTo(gx, p.y + 1);
              ctx.lineTo(gx - 5 + sway, p.y - 7 - hash * 4 + drop);
              ctx.moveTo(gx + 2, p.y + 1);
              ctx.lineTo(gx - 1 + sway * 1.15, p.y - 9 - hash * 4 + drop);
              ctx.moveTo(gx + 4, p.y + 1);
              ctx.lineTo(gx + 6 + sway * 0.9, p.y - 6 - hash * 3 + drop);
              ctx.stroke();
            }
          }

          if (this.act.id === 3) {
            // Terraplén de balasto, durmientes de quebracho y rieles de acero del ramal Puerto Deseado (y = 594..600)
            const railStart = Math.max(p.x, Math.floor(this.camX / 28) * 28);
            const railEnd = Math.min(p.x + p.w, this.camX + 1650);
            ctx.fillStyle = '#4e453b';
            ctx.fillRect(railStart, p.y + 2, railEnd - railStart, 9);
            // Durmientes de quebracho
            ctx.fillStyle = '#33251a';
            ctx.strokeStyle = '#120d09';
            ctx.lineWidth = 1;
            for (let tx = railStart; tx < railEnd; tx += 28) {
              ctx.fillRect(tx + 4, p.y - 2, 13, 7);
              ctx.strokeRect(tx + 4, p.y - 2, 13, 7);
            }
            // Riel metálico continuo con brillo de acero
            ctx.fillStyle = '#5c666f';
            ctx.fillRect(railStart, p.y - 5, railEnd - railStart, 4);
            ctx.fillStyle = '#9aa6b0';
            ctx.fillRect(railStart, p.y - 5, railEnd - railStart, 1.5);
            ctx.strokeStyle = '#14171a';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(railStart, p.y - 5);
            ctx.lineTo(railEnd, p.y - 5);
            ctx.moveTo(railStart, p.y - 1);
            ctx.lineTo(railEnd, p.y - 1);
            ctx.stroke();
          }
        } else {
          ctx.fillStyle = this.act.palette.ground;
          ctx.fillRect(p.x, p.y, p.w, p.h);

          ctx.fillStyle = p.kind === 'ice' ? '#9cb6cc' : this.act.palette.platformTrim;
          ctx.fillRect(p.x, p.y, p.w, 6);

          ctx.strokeStyle = '#100d0b';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.w, p.y);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(255,255,255,0.06)';
          ctx.lineWidth = 1;
          const step = 48;
          const start = Math.max(p.x, Math.floor(this.camX / step) * step);
          const end = Math.min(p.x + p.w, this.camX + 1600);
          for (let bx = start; bx < end; bx += step) {
            ctx.strokeRect(bx, p.y + 6, step, 22);
          }
        }
      } else if (p.propStyle === 'patagonia_shed') {
        // Cobertizo / galpón abierto austral de madera y chapa acanalada, 100% apoyado en el ripio (opaco y nítido)
        const groundY = 600;
        const bodyTop = p.y + 12;
        const bodyH = Math.max(20, groundY - bodyTop);

        // Sombra de base en el suelo de ripio
        ctx.fillStyle = '#15120f';
        ctx.fillRect(p.x - 4, groundY - 3, p.w + 8, 5);

        // Pared trasera interior opaca y sombreada (los personajes y guardias caminan por delante sin taparse)
        const backGrad = ctx.createLinearGradient(0, bodyTop, 0, groundY);
        backGrad.addColorStop(0, '#181c20');
        backGrad.addColorStop(0.32, '#22262a');
        backGrad.addColorStop(1, '#1c1916');
        ctx.fillStyle = backGrad;
        ctx.fillRect(p.x + 10, bodyTop, p.w - 20, bodyH);

        // Acanalado vertical de chapa vieja en el fondo del galpón
        ctx.strokeStyle = '#2d3338';
        ctx.lineWidth = 1;
        for (let cx = p.x + 18; cx < p.x + p.w - 14; cx += 11) {
          ctx.beginPath();
          ctx.moveTo(cx, bodyTop + 2);
          ctx.lineTo(cx, groundY - 1);
          ctx.stroke();
        }
        // Zócalo bajo de tablones de madera gastada contra el suelo
        ctx.fillStyle = '#33281f';
        ctx.fillRect(p.x + 10, groundY - 18, p.w - 20, 18);
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(p.x + 10, groundY - 18);
        ctx.lineTo(p.x + p.w - 10, groundY - 18);
        ctx.moveTo(p.x + 10, groundY - 9);
        ctx.lineTo(p.x + p.w - 10, groundY - 9);
        ctx.stroke();

        // Pequeña estiba decorativa de fardos en el rincón sombreado izquierdo (parte del fondo)
        this.drawEditorialBale(ctx, p.x + 20, groundY - 34, 34, 16, { tone: 1, compact: true });
        this.drawEditorialBale(ctx, p.x + 56, groundY - 30, 28, 12, { tone: 0, compact: true });

        // Contorno de tinta del cajón trasero
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(p.x + 10, bodyTop, p.w - 20, bodyH);

        // Postes gruesos de madera clavados en el ripio (izquierdo, central y derecho)
        const postXs = [p.x + 6, p.x + Math.round(p.w * 0.5) - 5, p.x + p.w - 16];
        for (const px of postXs) {
          ctx.fillStyle = '#4e3b29';
          ctx.fillRect(px, bodyTop - 2, 10, bodyH + 2);
          ctx.fillStyle = '#685038';
          ctx.fillRect(px + 2, bodyTop - 2, 3, bodyH + 2);
          ctx.strokeStyle = '#120e0b';
          ctx.lineWidth = 1.4;
          ctx.strokeRect(px, bodyTop - 2, 10, bodyH + 2);
          // Escuadra / zapata de hierro en la base
          ctx.fillStyle = '#25292d';
          ctx.fillRect(px - 1, groundY - 6, 12, 6);
        }

        // Puntales diagonales (riostras) de madera bajo la viga
        ctx.strokeStyle = '#4a3726';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(p.x + 15, bodyTop + 26);
        ctx.lineTo(p.x + 38, bodyTop + 3);
        ctx.moveTo(p.x + p.w - 15, bodyTop + 26);
        ctx.lineTo(p.x + p.w - 38, bodyTop + 3);
        ctx.moveTo(postXs[1] + 1, bodyTop + 22);
        ctx.lineTo(postXs[1] - 18, bodyTop + 3);
        ctx.moveTo(postXs[1] + 9, bodyTop + 22);
        ctx.lineTo(postXs[1] + 28, bodyTop + 3);
        ctx.stroke();

        // Viga horizontal de madera bajo la chapa
        ctx.fillStyle = '#5c4530';
        ctx.fillRect(p.x + 2, p.y + 8, p.w - 4, 9);
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(p.x + 2, p.y + 8, p.w - 4, 9);

        // Techo transitable de chapa acanalada gris-azulada con manchas de óxido (flush con p.y)
        const roofGrad = ctx.createLinearGradient(0, p.y, 0, p.y + 11);
        roofGrad.addColorStop(0, '#72808a');
        roofGrad.addColorStop(0.55, '#535f68');
        roofGrad.addColorStop(1, '#394249');
        ctx.fillStyle = roofGrad;
        ctx.fillRect(p.x - 6, p.y, p.w + 12, 11);

        // Parches discretos de óxido patagónico en la chapa
        ctx.fillStyle = '#6f4b34';
        ctx.fillRect(p.x + 24, p.y + 1, 28, 7);
        ctx.fillRect(p.x + Math.round(p.w * 0.62), p.y + 2, 34, 6);

        // Ondas/remaches de la chapa en el borde frontal
        ctx.fillStyle = '#9aa8b2';
        ctx.fillRect(p.x - 5, p.y + 1, p.w + 10, 2);
        ctx.strokeStyle = '#1c2125';
        ctx.lineWidth = 1.1;
        for (let rx = p.x; rx <= p.x + p.w; rx += 12) {
          ctx.beginPath();
          ctx.moveTo(rx, p.y + 1);
          ctx.lineTo(rx, p.y + 10);
          ctx.stroke();
        }
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.7;
        ctx.strokeRect(p.x - 6, p.y, p.w + 12, 11);
      } else if (p.propStyle === 'scaffold') {
        // 1909 Ayacucho wooden construction scaffolding anchored to cobblestones
        const poleTop = p.y;
        const poleBottom = 600;
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.4;
        for (const px of [p.x + 12, p.x + p.w - 18]) {
          ctx.fillStyle = '#4e3824';
          ctx.fillRect(px, poleTop + 4, 7, poleBottom - poleTop - 4);
          ctx.strokeRect(px, poleTop + 4, 7, poleBottom - poleTop - 4);
        }
        // Timber X-bracing below deck
        const midY = Math.min(poleBottom - 16, poleTop + 95);
        ctx.strokeStyle = 'rgba(92, 65, 42, 0.72)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(p.x + 16, poleTop + 16);
        ctx.lineTo(p.x + p.w - 16, midY);
        ctx.moveTo(p.x + p.w - 16, poleTop + 16);
        ctx.lineTo(p.x + 16, midY);
        ctx.stroke();
        // Nailed scaffold planks flush with p.y
        ctx.fillStyle = '#755336';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.4;
        ctx.fillRect(p.x, p.y, p.w, 12);
        ctx.strokeRect(p.x, p.y, p.w, 12);
        ctx.fillStyle = '#926c49';
        ctx.fillRect(p.x + 2, p.y + 2, p.w - 4, 3);
        // Small stacked construction bricks on one end
        ctx.fillStyle = '#8b3e2f';
        ctx.fillRect(p.x + p.w - 38, p.y - 9, 14, 9);
        ctx.strokeRect(p.x + p.w - 38, p.y - 9, 14, 9);
        ctx.fillRect(p.x + p.w - 22, p.y - 6, 12, 6);
        ctx.strokeRect(p.x + p.w - 22, p.y - 6, 12, 6);
        // Safety handrail rope/bar
        ctx.strokeStyle = 'rgba(130, 102, 72, 0.78)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.x + 14, p.y - 22);
        ctx.lineTo(p.x + p.w - 14, p.y - 22);
        ctx.moveTo(p.x + 14, p.y);
        ctx.lineTo(p.x + 14, p.y - 22);
        ctx.moveTo(p.x + p.w - 14, p.y);
        ctx.lineTo(p.x + p.w - 14, p.y - 22);
        ctx.stroke();
      } else if (p.propStyle === 'train_wagon') {
        // Vagón ferroviario de carga patagónico (1921) en tinta editorial: listones, riostras en X, bogies y puerta corrediza
        const groundY = 600;
        const bodyTop = p.y + 7;
        const bodyBot = groundY - 22;
        const bodyH = bodyBot - bodyTop;
        const ink = '#120e0b';

        // Sombra proyectada sobre el balasto
        ctx.fillStyle = 'rgba(12, 10, 8, 0.46)';
        ctx.fillRect(p.x + 6, groundY - 5, p.w - 12, 6);

        // Bastidores de bogies y ballestas de suspensión
        for (const bx of [p.x + 24, p.x + p.w - 88]) {
          ctx.fillStyle = '#1d2126';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.4;
          ctx.fillRect(bx, groundY - 19, 64, 7);
          ctx.strokeRect(bx, groundY - 19, 64, 7);
          ctx.fillStyle = '#2d333a';
          ctx.fillRect(bx + 18, groundY - 22, 28, 5);
        }

        // Ruedas ferroviarias de hierro con llanta y cubo
        for (const wx of [p.x + 36, p.x + 76, p.x + p.w - 76, p.x + p.w - 36]) {
          ctx.fillStyle = '#24292e';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(wx, groundY - 11, 10.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = '#6c7780';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(wx, groundY - 11, 6.2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#121518';
          ctx.beginPath();
          ctx.arc(wx, groundY - 11, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Viga inferior del chasis, remaches y topes con gancho de acople
        ctx.fillStyle = '#202428';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.fillRect(p.x + 3, bodyBot - 2, p.w - 6, 9);
        ctx.strokeRect(p.x + 3, bodyBot - 2, p.w - 6, 9);
        ctx.fillStyle = '#363d44';
        ctx.fillRect(p.x - 8, bodyBot, 11, 5);
        ctx.strokeRect(p.x - 8, bodyBot, 11, 5);
        ctx.fillRect(p.x + p.w - 3, bodyBot, 11, 5);
        ctx.strokeRect(p.x + p.w - 3, bodyBot, 11, 5);

        // Caja de madera envejecida
        const wagonGrad = ctx.createLinearGradient(0, bodyTop, 0, bodyBot);
        wagonGrad.addColorStop(0, '#5a402b');
        wagonGrad.addColorStop(0.55, '#432f1f');
        wagonGrad.addColorStop(1, '#2b1e14');
        ctx.fillStyle = wagonGrad;
        ctx.fillRect(p.x + 7, bodyTop, p.w - 14, bodyH);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.7;
        ctx.strokeRect(p.x + 7, bodyTop, p.w - 14, bodyH);

        // Tablones verticales con trazo de tinta
        ctx.strokeStyle = 'rgba(20, 14, 10, 0.58)';
        ctx.lineWidth = 1;
        for (let px = p.x + 19; px < p.x + p.w - 14; px += 12) {
          ctx.beginPath();
          ctx.moveTo(px, bodyTop + 2);
          ctx.lineTo(px, bodyBot - 2);
          ctx.stroke();
        }

        // Puerta corrediza central + riel superior + cerrojo de hierro
        const doorW = Math.min(78, p.w * 0.31);
        const doorX = p.x + p.w * 0.5 - doorW * 0.5;
        const leftPanelW = doorX - (p.x + 14);
        const rightPanelX = doorX + doorW + 4;
        const rightPanelW = p.x + p.w - 14 - rightPanelX;

        // Riostras diagonales en X en ambos paños laterales de madera
        ctx.strokeStyle = '#2d1f14';
        ctx.lineWidth = 4;
        if (leftPanelW > 34) {
          ctx.beginPath();
          ctx.moveTo(p.x + 14, bodyTop + 6);
          ctx.lineTo(doorX - 4, bodyBot - 4);
          ctx.moveTo(doorX - 4, bodyTop + 6);
          ctx.lineTo(p.x + 14, bodyBot - 4);
          ctx.stroke();
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1;
          ctx.strokeRect(p.x + 11, bodyTop + 4, leftPanelW + 1, bodyH - 8);
        }
        if (rightPanelW > 34) {
          ctx.strokeStyle = '#2d1f14';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(rightPanelX, bodyTop + 6);
          ctx.lineTo(p.x + p.w - 14, bodyBot - 4);
          ctx.moveTo(p.x + p.w - 14, bodyTop + 6);
          ctx.lineTo(rightPanelX, bodyBot - 4);
          ctx.stroke();
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1;
          ctx.strokeRect(rightPanelX - 2, bodyTop + 4, rightPanelW + 2, bodyH - 8);
        }

        // Puerta central con tablas y barra pasador
        ctx.fillStyle = '#38271a';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.6;
        ctx.fillRect(doorX, bodyTop + 8, doorW, bodyH - 10);
        ctx.strokeRect(doorX, bodyTop + 8, doorW, bodyH - 10);
        ctx.strokeStyle = '#22170f';
        ctx.lineWidth = 1.1;
        for (let dpx = doorX + 12; dpx < doorX + doorW - 6; dpx += 12) {
          ctx.beginPath();
          ctx.moveTo(dpx, bodyTop + 9);
          ctx.lineTo(dpx, bodyBot - 3);
          ctx.stroke();
        }
        ctx.fillStyle = '#252a30';
        ctx.fillRect(doorX - 18, bodyTop + 5, doorW + 36, 4.5);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.1;
        ctx.strokeRect(doorX - 18, bodyTop + 5, doorW + 36, 4.5);
        ctx.fillStyle = '#1b1f24';
        ctx.fillRect(doorX + 6, bodyTop + bodyH * 0.56, 14, 5);
        ctx.strokeRect(doorX + 6, bodyTop + bodyH * 0.56, 14, 5);

        // Inscripción ferroviaria en tiza gastada
        ctx.fillStyle = 'rgba(232, 220, 198, 0.82)';
        ctx.font = '700 7.5px "Fraunces", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('F.C. P. DESEADO', p.x + 11 + leftPanelW * 0.5, bodyTop + 22);
        ctx.font = '600 6.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = 'rgba(218, 204, 180, 0.68)';
        ctx.fillText('N° 418', rightPanelX + rightPanelW * 0.5, bodyTop + 22);

        // Escalerillas laterales de hierro con peldaños
        for (const lx of [p.x + 11, p.x + p.w - 20]) {
          ctx.strokeStyle = '#1a1e22';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(lx, bodyTop - 2);
          ctx.lineTo(lx, bodyBot + 4);
          ctx.moveTo(lx + 8, bodyTop - 2);
          ctx.lineTo(lx + 8, bodyBot + 4);
          for (let ry = bodyTop + 10; ry < bodyBot; ry += 13) {
            ctx.moveTo(lx, ry);
            ctx.lineTo(lx + 8, ry);
          }
          ctx.stroke();
        }

        // Techo de chapa abovedado al ras de p.y con nervaduras
        const wRoof = ctx.createLinearGradient(0, p.y, 0, p.y + 9);
        wRoof.addColorStop(0, '#626d75');
        wRoof.addColorStop(1, '#343b41');
        ctx.fillStyle = wRoof;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p.x - 2, p.y + 8);
        ctx.lineTo(p.x + 4, p.y + 1);
        ctx.lineTo(p.x + p.w - 4, p.y + 1);
        ctx.lineTo(p.x + p.w + 2, p.y + 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = 'rgba(22, 26, 30, 0.5)';
        ctx.lineWidth = 1;
        for (let rx = p.x + 16; rx < p.x + p.w - 10; rx += 18) {
          ctx.beginPath();
          ctx.moveTo(rx, p.y + 1);
          ctx.lineTo(rx, p.y + 8);
          ctx.stroke();
        }
      } else if (p.propStyle === 'train_locomotive') {
        // Locomotora a vapor 1921 (tren militar del 10° de Caballería) con ténder de carbón, caldera remachada, farol, barredor y bielas
        const groundY = 600;
        const bodyBot = groundY - 24;
        const ink = '#0e0c0a';

        ctx.fillStyle = 'rgba(10, 9, 8, 0.5)';
        ctx.fillRect(p.x + 8, groundY - 5, p.w - 14, 6);

        // 1) Ténder acoplado de carbón (izquierda: p.x + 4 .. p.x + 86)
        const tenderX = p.x + 4;
        const tenderW = 82;
        const tenderTop = p.y + 28;
        ctx.fillStyle = '#252a30';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.6;
        ctx.fillRect(tenderX, tenderTop, tenderW, bodyBot - tenderTop);
        ctx.strokeRect(tenderX, tenderTop, tenderW, bodyBot - tenderTop);
        // Cenefa superior del ténder y carga irregular de carbón
        ctx.fillStyle = '#383f47';
        ctx.fillRect(tenderX - 2, tenderTop - 3, tenderW + 4, 5);
        ctx.strokeRect(tenderX - 2, tenderTop - 3, tenderW + 4, 5);
        ctx.fillStyle = '#17181a';
        ctx.beginPath();
        ctx.moveTo(tenderX + 6, tenderTop - 3);
        ctx.lineTo(tenderX + 20, tenderTop - 13);
        ctx.lineTo(tenderX + 44, tenderTop - 15);
        ctx.lineTo(tenderX + 66, tenderTop - 10);
        ctx.lineTo(tenderX + tenderW - 4, tenderTop - 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Letrero militar en el ténder
        ctx.fillStyle = 'rgba(228, 214, 188, 0.78)';
        ctx.font = '700 7.5px "Fraunces", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('10° CAB. · F.C.P.D.', tenderX + tenderW * 0.5, tenderTop + 26);

        // Pasarela / pasamano que conecta el ténder con el techo de la cabina al ras de p.y
        ctx.fillStyle = '#32383f';
        ctx.fillRect(p.x, p.y, 94, 6);
        ctx.strokeRect(p.x, p.y, 94, 6);

        // 2) Cabina del maquinista (p.x + 90 .. p.x + 172)
        const cabX = p.x + 90;
        const cabW = 82;
        ctx.fillStyle = '#23282e';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.7;
        ctx.fillRect(cabX, p.y + 7, cabW, bodyBot - (p.y + 7));
        ctx.strokeRect(cabX, p.y + 7, cabW, bodyBot - (p.y + 7));
        // Ventana repartida con suave brillo cálido de la caldera
        const winX = cabX + 18;
        const winY = p.y + 20;
        ctx.fillStyle = '#2d2318';
        ctx.fillRect(winX, winY, 38, 26);
        const fireGrad = ctx.createRadialGradient(winX + 19, winY + 22, 2, winX + 19, winY + 14, 24);
        fireGrad.addColorStop(0, 'rgba(232, 162, 72, 0.72)');
        fireGrad.addColorStop(1, 'rgba(120, 68, 28, 0.25)');
        ctx.fillStyle = fireGrad;
        ctx.fillRect(winX + 2, winY + 2, 34, 22);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(winX, winY, 38, 26);
        ctx.beginPath();
        ctx.moveTo(winX + 19, winY);
        ctx.lineTo(winX + 19, winY + 26);
        ctx.stroke();

        // Alero del techo de la cabina en p.y
        ctx.fillStyle = '#404850';
        ctx.fillRect(cabX - 6, p.y, cabW + 10, 8);
        ctx.strokeRect(cabX - 6, p.y, cabW + 10, 8);

        // 3) Caldera cilíndrica remachada + pasarela superior transitable en p.y
        const boilerX = cabX + cabW;
        const boilerW = p.x + p.w - boilerX - 28;
        const boilerTop = p.y + 23;
        const boilerH = bodyBot - boilerTop - 10;
        const boilerGrad = ctx.createLinearGradient(0, boilerTop, 0, boilerTop + boilerH);
        boilerGrad.addColorStop(0, '#515a63');
        boilerGrad.addColorStop(0.35, '#333940');
        boilerGrad.addColorStop(0.8, '#1e2226');
        boilerGrad.addColorStop(1, '#121518');
        ctx.fillStyle = boilerGrad;
        ctx.fillRect(boilerX, boilerTop, boilerW, boilerH);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.7;
        ctx.strokeRect(boilerX, boilerTop, boilerW, boilerH);

        // Zunchos de bronce y remaches
        ctx.fillStyle = '#a38243';
        for (const bx of [boilerX + 28, boilerX + 76, boilerX + 124]) {
          if (bx < boilerX + boilerW - 20) {
            ctx.fillRect(bx, boilerTop, 4, boilerH);
            ctx.strokeStyle = ink;
            ctx.lineWidth = 0.8;
            ctx.strokeRect(bx, boilerTop, 4, boilerH);
          }
        }
        // Domo de vapor con aro de bronce + arenero
        ctx.fillStyle = '#282e35';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(boilerX + 52, boilerTop, 14, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#a38243';
        ctx.fillRect(boilerX + 41, boilerTop - 3, 22, 3);

        // Pasarela superior continua al ras de p.y con baranda fina de hierro
        ctx.fillStyle = '#363c42';
        ctx.fillRect(boilerX, p.y, boilerW, 7);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.3;
        ctx.strokeRect(boilerX, p.y, boilerW, 7);
        ctx.strokeStyle = '#68737d';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(boilerX, p.y + 13);
        ctx.lineTo(boilerX + boilerW - 8, p.y + 13);
        ctx.stroke();

        // 4) Chimenea acampanada frontal + humo al viento
        const stackX = boilerX + boilerW - 32;
        ctx.fillStyle = '#1b1f24';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(stackX + 2, boilerTop);
        ctx.lineTo(stackX - 2, p.y - 8);
        ctx.lineTo(stackX + 22, p.y - 8);
        ctx.lineTo(stackX + 18, boilerTop);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#353c44';
        ctx.fillRect(stackX - 4, p.y - 12, 28, 5);
        ctx.strokeRect(stackX - 4, p.y - 12, 28, 5);

        for (let s = 0; s < 4; s++) {
          const t = (this.worldTime * 0.55 + s * 0.25) % 1;
          ctx.fillStyle = `rgba(188, 192, 196, ${(1 - t) * 0.28})`;
          ctx.beginPath();
          ctx.arc(stackX + 8 - t * 52, p.y - 19 - t * 34, 7 + t * 14, 0, Math.PI * 2);
          ctx.fill();
        }

        // Farol delantero con haz de luz suave
        const lampX = boilerX + boilerW + 2;
        const lampY = boilerTop + 6;
        const beamGrad = ctx.createLinearGradient(lampX + 6, lampY, lampX + 90, lampY + 14);
        beamGrad.addColorStop(0, 'rgba(244, 196, 108, 0.36)');
        beamGrad.addColorStop(1, 'rgba(244, 196, 108, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(lampX + 6, lampY - 2);
        ctx.lineTo(lampX + 94, lampY - 14);
        ctx.lineTo(lampX + 94, lampY + 24);
        ctx.lineTo(lampX + 6, lampY + 6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2c3138';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.3;
        ctx.fillRect(lampX - 4, lampY - 5, 10, 12);
        ctx.strokeRect(lampX - 4, lampY - 5, 10, 12);
        ctx.fillStyle = '#f2c15e';
        ctx.fillRect(lampX + 4, lampY - 3, 3, 8);

        // Chasis rojo óxido, cilindro de vapor y barredor frontal
        ctx.fillStyle = '#4e221e';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.fillRect(p.x + 4, bodyBot - 7, p.w - 22, 12);
        ctx.strokeRect(p.x + 4, bodyBot - 7, p.w - 22, 12);
        ctx.fillStyle = '#2d333a';
        ctx.fillRect(boilerX + boilerW - 34, bodyBot - 16, 26, 18);
        ctx.strokeRect(boilerX + boilerW - 34, bodyBot - 16, 26, 18);

        // Barredor frontal con barrotes
        ctx.fillStyle = '#252a30';
        ctx.beginPath();
        ctx.moveTo(p.x + p.w - 26, bodyBot - 4);
        ctx.lineTo(p.x + p.w, groundY - 2);
        ctx.lineTo(p.x + p.w - 26, groundY - 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Ruedas del ténder y grandes ruedas motrices con rayos y biela metálica
        const wheels = [
          { x: tenderX + 22, r: 10.5, driver: false },
          { x: tenderX + 58, r: 10.5, driver: false },
          { x: cabX + 38, r: 12.5, driver: false },
          { x: boilerX + 26, r: 17, driver: true },
          { x: boilerX + 68, r: 17, driver: true },
          { x: boilerX + 110, r: 17, driver: true },
          { x: boilerX + 148, r: 11, driver: false },
        ];
        for (const w of wheels) {
          ctx.fillStyle = '#1b1f24';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(w.x, groundY - w.r, w.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = w.driver ? '#84463f' : '#657078';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(w.x, groundY - w.r, w.r - 4.5, 0, Math.PI * 2);
          ctx.stroke();
          if (w.driver) {
            ctx.strokeStyle = '#4e565e';
            ctx.lineWidth = 1.2;
            for (let a = 0; a < 4; a++) {
              const ang = (a * Math.PI) / 4;
              ctx.beginPath();
              ctx.moveTo(w.x + Math.cos(ang) * (w.r - 5), groundY - w.r + Math.sin(ang) * (w.r - 5));
              ctx.lineTo(w.x - Math.cos(ang) * (w.r - 5), groundY - w.r - Math.sin(ang) * (w.r - 5));
              ctx.stroke();
            }
          }
        }
        // Biela metálica que une las 3 ruedas motrices
        ctx.fillStyle = '#9aa4ad';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.2;
        ctx.fillRect(boilerX + 22, groundY - 19, 96, 4.5);
        ctx.strokeRect(boilerX + 22, groundY - 19, 96, 4.5);
      } else if (p.propStyle === 'station_tehuelches') {
        // Estación ferroviaria de Tehuelches (1921): andén de durmientes, chapa y madera gastada, galería con postes y ménsulas, techo acanalado y cartel enmarcado
        const groundY = 600;
        const bodyTop = p.y + 18;
        const bodyH = groundY - bodyTop;
        const ink = '#120e0b';

        ctx.fillStyle = 'rgba(12, 10, 8, 0.36)';
        ctx.fillRect(p.x - 8, groundY - 4, p.w + 16, 6);

        // Chimenea discreta detrás del techo (sin interferir visualmente con la pisada en p.y)
        ctx.fillStyle = '#4b3b30';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.4;
        ctx.fillRect(p.x + p.w - 58, p.y - 16, 16, 18);
        ctx.strokeRect(p.x + p.w - 58, p.y - 16, 16, 18);
        ctx.fillStyle = '#2d241e';
        ctx.fillRect(p.x + p.w - 60, p.y - 19, 20, 4);
        ctx.strokeRect(p.x + p.w - 60, p.y - 19, 20, 4);

        // Cuerpo principal con zócalo de piedra/madera y chapa acanalada vertical
        const wallGrad = ctx.createLinearGradient(0, bodyTop, 0, groundY);
        wallGrad.addColorStop(0, '#4c4338');
        wallGrad.addColorStop(0.55, '#3b3329');
        wallGrad.addColorStop(1, '#2b241d');
        ctx.fillStyle = wallGrad;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.7;
        ctx.fillRect(p.x + 12, bodyTop, p.w - 24, bodyH - 10);
        ctx.strokeRect(p.x + 12, bodyTop, p.w - 24, bodyH - 10);

        // Chapa vertical acanalada y listones en la fachada
        ctx.strokeStyle = 'rgba(20, 16, 12, 0.45)';
        ctx.lineWidth = 1;
        for (let vx = p.x + 22; vx < p.x + p.w - 16; vx += 10) {
          ctx.beginPath();
          ctx.moveTo(vx, bodyTop + 2);
          ctx.lineTo(vx, groundY - 12);
          ctx.stroke();
        }

        // Puerta ferroviaria con montante superior
        ctx.fillStyle = '#1d1712';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.fillRect(p.x + 42, groundY - 76, 36, 64);
        ctx.strokeRect(p.x + 42, groundY - 76, 36, 64);
        ctx.fillStyle = '#6a4d32';
        ctx.fillRect(p.x + 45, groundY - 73, 30, 12);
        ctx.strokeRect(p.x + 45, groundY - 73, 30, 12);

        // Ventanas repartidas de boletería con luz tenue cálida interior (sin rectángulos naranjas planos)
        for (const wx of [p.x + 114, p.x + 188]) {
          const wy = groundY - 68;
          ctx.fillStyle = '#251e18';
          ctx.fillRect(wx, wy, 42, 30);
          const winGlow = ctx.createRadialGradient(wx + 21, wy + 15, 2, wx + 21, wy + 15, 26);
          winGlow.addColorStop(0, 'rgba(226, 172, 86, 0.56)');
          winGlow.addColorStop(1, 'rgba(130, 86, 38, 0.16)');
          ctx.fillStyle = winGlow;
          ctx.fillRect(wx + 2, wy + 2, 38, 26);
          ctx.strokeStyle = '#5c4632';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(wx + 21, wy);
          ctx.lineTo(wx + 21, wy + 30);
          ctx.moveTo(wx, wy + 15);
          ctx.lineTo(wx + 42, wy + 15);
          ctx.stroke();
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.5;
          ctx.strokeRect(wx, wy, 42, 30);
        }

        // Postes frontales de la galería y ménsulas diagonales de madera
        const galleryPosts = [p.x + 10, p.x + 96, p.x + p.w - 16];
        for (const gpx of galleryPosts) {
          ctx.fillStyle = '#58422f';
          ctx.fillRect(gpx, bodyTop, 6, bodyH - 12);
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.3;
          ctx.strokeRect(gpx, bodyTop, 6, bodyH - 12);
          ctx.strokeStyle = '#473525';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(gpx + 6, bodyTop + 16);
          ctx.lineTo(gpx + 18, bodyTop + 2);
          ctx.stroke();
        }

        // Andén de durmientes de quebracho apoyado en el suelo
        ctx.fillStyle = '#543f2c';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.fillRect(p.x - 8, groundY - 12, p.w + 16, 12);
        ctx.strokeRect(p.x - 8, groundY - 12, p.w + 16, 12);
        ctx.strokeStyle = '#2c2016';
        ctx.lineWidth = 1.1;
        for (let dx = p.x + 6; dx < p.x + p.w; dx += 18) {
          ctx.beginPath();
          ctx.moveTo(dx, groundY - 12);
          ctx.lineTo(dx, groundY);
          ctx.stroke();
        }

        // Techo de chapa acanalada gris-azulada con alero y óxido (ras de p.y)
        const roofGrad = ctx.createLinearGradient(0, p.y, 0, p.y + 18);
        roofGrad.addColorStop(0, '#72808a');
        roofGrad.addColorStop(0.55, '#4c5760');
        roofGrad.addColorStop(1, '#333b42');
        ctx.fillStyle = roofGrad;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p.x - 8, p.y + 18);
        ctx.lineTo(p.x + 6, p.y);
        ctx.lineTo(p.x + p.w - 6, p.y);
        ctx.lineTo(p.x + p.w + 8, p.y + 18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#6f4b34';
        ctx.fillRect(p.x + 42, p.y + 3, 44, 8);
        ctx.strokeStyle = 'rgba(20, 24, 28, 0.52)';
        ctx.lineWidth = 1;
        for (let rx = p.x + 12; rx < p.x + p.w - 10; rx += 12) {
          ctx.beginPath();
          ctx.moveTo(rx, p.y + 1);
          ctx.lineTo(rx - 2, p.y + 17);
          ctx.stroke();
        }

        // Cartel ferroviario enmarcado "ESTACIÓN TEHUELCHES"
        const signW = 172;
        const signX = p.x + p.w * 0.5 - signW * 0.5;
        const signY = p.y + 21;
        ctx.fillStyle = '#2d2219';
        ctx.fillRect(signX - 3, signY - 3, signW + 6, 26);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(signX - 3, signY - 3, signW + 6, 26);
        ctx.fillStyle = '#ddd1b8';
        ctx.fillRect(signX, signY, signW, 20);
        ctx.strokeRect(signX, signY, signW, 20);
        ctx.fillStyle = '#18130f';
        ctx.font = '700 9.5px "Fraunces", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('ESTACIÓN TEHUELCHES', p.x + p.w * 0.5, signY + 13.5);
      } else if (p.kind === 'balcony' || p.kind === 'roof') {
        ctx.fillStyle = this.act.palette.platform;
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = this.act.palette.platformTrim;
        ctx.fillRect(p.x, p.y, p.w, 4);
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(p.x, p.y, p.w, p.h);

        if (p.kind === 'balcony') {
          ctx.strokeStyle = 'rgba(220, 205, 185, 0.42)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - 18);
          ctx.lineTo(p.x + p.w, p.y - 18);
          for (let rx = p.x + 8; rx < p.x + p.w; rx += 16) {
            ctx.moveTo(rx, p.y);
            ctx.lineTo(rx, p.y - 18);
          }
          ctx.stroke();
        }
      } else if (p.kind === 'barricade') {
        this.renderStreetBarricadeProp(ctx, p);
      } else if (p.kind === 'dock') {
        ctx.fillStyle = '#382a20';
        ctx.fillRect(p.x, p.y, p.w, 16);
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(p.x, p.y, p.w, 16);
        for (let px = p.x + 20; px < p.x + p.w; px += 75) {
          ctx.fillStyle = '#241b14';
          ctx.fillRect(px, p.y + 16, 12, 130);
        }
      } else {
        ctx.fillStyle = this.act.palette.platform;
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = this.act.palette.platformTrim;
        ctx.fillRect(p.x, p.y, p.w, 5);
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
      }

      if (p.grabbable) {
        ctx.fillStyle = 'rgba(224, 159, 62, 0.58)';
        ctx.fillRect(p.x, p.y, 6, 4);
        ctx.fillRect(p.x + p.w - 6, p.y, 6, 4);
      }
      ctx.restore();
    }
  }

  private renderStreetBarricadeProp(ctx: CanvasRenderingContext2D, p: Platform): void {
    const style = p.propStyle || 'cobble_barricade';
    const groundY = p.y + p.h;

    const drawWheel = (wx: number, wy: number, r: number) => {
      ctx.strokeStyle = '#14100d';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(wx, wy, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#6f5238';
      ctx.lineWidth = 1.4;
      for (let s = 0; s < 8; s++) {
        const ang = (s * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx + Math.cos(ang) * (r - 1.5), wy + Math.sin(ang) * (r - 1.5));
        ctx.stroke();
      }
      ctx.fillStyle = '#b48a46';
      ctx.beginPath();
      ctx.arc(wx, wy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    };

    if (style === 'tranquera') {
      // Tranquera baja de madera rústica patagónica (saltable a pie y a caballo)
      ctx.fillStyle = 'rgba(12, 10, 8, 0.30)';
      ctx.beginPath();
      ctx.ellipse(p.x + p.w / 2, groundY - 1, p.w * 0.49, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      const postW = 9;
      const postTop = p.y - 6;
      const postH = groundY - postTop;
      ctx.strokeStyle = '#14100d';
      ctx.lineWidth = 1.6;

      // Travesaños horizontales de madera gastada (con aire entre tablas)
      const rails = 4;
      const railSpan = p.w - postW * 1.4;
      const railStart = p.x + postW * 0.7;
      for (let i = 0; i < rails; i++) {
        const ry = p.y + 3 + i * ((p.h - 10) / (rails - 1));
        ctx.fillStyle = i % 2 === 0 ? '#654c33' : '#57412b';
        ctx.fillRect(railStart, ry, railSpan, 5.5);
        ctx.strokeRect(railStart, ry, railSpan, 5.5);
      }

      // Riostra diagonal de refuerzo y listón central
      ctx.strokeStyle = '#14100d';
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(p.x + postW + 1, groundY - 6);
      ctx.lineTo(p.x + p.w - postW - 1, p.y + 6);
      ctx.stroke();
      ctx.strokeStyle = '#73563a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(p.x + postW + 1, groundY - 6);
      ctx.lineTo(p.x + p.w - postW - 1, p.y + 6);
      ctx.stroke();

      ctx.strokeStyle = '#14100d';
      ctx.lineWidth = 1.4;
      ctx.fillStyle = '#4e3a26';
      ctx.fillRect(p.x + p.w / 2 - 3, p.y + 2, 6, p.h - 4);
      ctx.strokeRect(p.x + p.w / 2 - 3, p.y + 2, 6, p.h - 4);

      // Postes laterales gruesos clavados en el ripio
      ctx.lineWidth = 1.6;
      ctx.fillStyle = '#3f2e1e';
      ctx.fillRect(p.x, postTop, postW, postH);
      ctx.strokeRect(p.x, postTop, postW, postH);
      ctx.fillRect(p.x + p.w - postW, postTop, postW, postH);
      ctx.strokeRect(p.x + p.w - postW, postTop, postW, postH);

      // Herrajes de bisagra (izq.) y cadena/pasador (der.)
      ctx.fillStyle = '#23282e';
      ctx.fillRect(p.x + postW - 2, p.y + 4, 8, 4);
      ctx.fillRect(p.x + postW - 2, groundY - 11, 8, 4);
      ctx.strokeStyle = '#6f7982';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p.x + p.w - postW - 1, p.y + 13, 3.5, 0, Math.PI * 2);
      ctx.stroke();
      return;
    }

    if (style === 'wool_bales') {
      // Pila baja de fardos prensados de pasto/lana en tinta artesanal apoyados sobre el suelo (hitbox exacto)
      ctx.fillStyle = 'rgba(12, 10, 8, 0.38)';
      ctx.beginPath();
      ctx.ellipse(p.x + p.w / 2, groundY - 1, p.w * 0.49, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      const rowH = p.h / 2;
      const halfW = p.w / 2;
      this.drawEditorialBale(ctx, p.x + 1, groundY - rowH, halfW - 2, rowH, { tone: 1, stamp: 'S.C.' });
      this.drawEditorialBale(ctx, p.x + halfW + 1, groundY - rowH, halfW - 2, rowH, { tone: 0 });

      // Sombra de contacto entre la fila inferior y la fila superior de fardos
      ctx.fillStyle = 'rgba(14, 10, 7, 0.36)';
      ctx.fillRect(p.x + 4, p.y + rowH - 2, p.w - 8, 4.5);

      this.drawEditorialBale(ctx, p.x + 2, p.y, halfW - 3, rowH, { tone: 2, stamp: 'I' });
      this.drawEditorialBale(ctx, p.x + halfW + 1, p.y, halfW - 2, rowH, { tone: 1 });
    } else if (style === 'dock_crates') {
      // Cajones de madera de época (1920) con tablones horizontales, marco y travesaño diagonal con espesor
      ctx.fillStyle = 'rgba(12, 10, 8, 0.38)';
      ctx.beginPath();
      ctx.ellipse(p.x + p.w / 2, groundY - 1, p.w * 0.49, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      const cols = 2;
      const cw = p.w / cols;
      for (let i = 0; i < cols; i++) {
        const cx = p.x + i * cw;
        this.drawEditorialCrate(ctx, cx + 1, p.y, cw - 2, p.h, {
          tone: i,
          diagDir: i % 2 === 0 ? 1 : -1,
          stamp: i === 0 ? 'F.C.' : undefined,
        });
      }
    } else if (style === 'cart') {
      // Wooden delivery / rural cargo cart with burlap sacks & spoked wheels
      ctx.fillStyle = 'rgba(12, 10, 8, 0.32)';
      ctx.beginPath();
      ctx.ellipse(p.x + p.w / 2, groundY - 2, p.w * 0.46, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Burlap flour/coal sacks stacked on the cart bed (under top deck line)
      ctx.fillStyle = '#8b775b';
      ctx.strokeStyle = '#15110e';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(p.x + 14, p.y + 4, 38, 18, 6);
      ctx.roundRect(p.x + 56, p.y + 5, 42, 17, 6);
      ctx.fill();
      ctx.stroke();

      // Sturdy wooden cargo box & climbable plank deck right at p.y
      const boxY = p.y + 14;
      const boxH = Math.max(24, p.h - 32);
      ctx.fillStyle = '#5a3b25';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.6;
      ctx.fillRect(p.x + 4, boxY, p.w - 8, boxH);
      ctx.strokeRect(p.x + 4, boxY, p.w - 8, boxH);

      // Top rail / plank deck flush with p.y for clear footing
      ctx.fillStyle = '#755034';
      ctx.fillRect(p.x, p.y, p.w, 8);
      ctx.strokeRect(p.x, p.y, p.w, 8);

      // Vertical iron & wood ribs
      ctx.fillStyle = '#2b221b';
      for (let rx = p.x + 18; rx < p.x + p.w - 14; rx += 26) {
        ctx.fillRect(rx, boxY, 4, boxH);
      }

      // Forward wooden harness shaft angled toward cobblestones
      ctx.strokeStyle = '#472f1d';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(p.x + 8, boxY + boxH - 8);
      ctx.lineTo(p.x - 16, groundY - 4);
      ctx.stroke();

      // Spoked wheels resting on the cobblestones
      const wheelR = 17;
      drawWheel(p.x + 28, groundY - wheelR, wheelR);
      drawWheel(p.x + p.w - 28, groundY - wheelR, wheelR);
    } else if (style === 'kiosk') {
      // Quiosco de diarios porteño artesanal (madera oscura, molduras de chapa/zinc, remates de hierro y diarios colgados)
      const ink = '#120e0b';
      ctx.fillStyle = 'rgba(12, 10, 8, 0.34)';
      ctx.beginPath();
      ctx.ellipse(p.x + p.w / 2, groundY - 1, p.w * 0.48, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Casilla principal en madera teñida oscura y zócalo inferior tablerado
      ctx.fillStyle = '#332216';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.7;
      ctx.fillRect(p.x + 8, p.y + 10, p.w - 16, p.h - 10);
      ctx.strokeRect(p.x + 8, p.y + 10, p.w - 16, p.h - 10);

      // Zócalo inferior con tableros moldurados
      ctx.fillStyle = '#473120';
      ctx.fillRect(p.x + 10, groundY - 25, p.w - 20, 25);
      ctx.strokeRect(p.x + 10, groundY - 25, p.w - 20, 25);
      for (let tx = p.x + 16; tx < p.x + p.w - 28; tx += 28) {
        ctx.fillStyle = '#352316';
        ctx.fillRect(tx, groundY - 21, 20, 17);
        ctx.strokeStyle = '#1e130c';
        ctx.lineWidth = 1.1;
        ctx.strokeRect(tx, groundY - 21, 20, 17);
      }

      // Pilares esquineros con remates de hierro
      ctx.fillStyle = '#261910';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.fillRect(p.x + 7, p.y + 10, 8, p.h - 10);
      ctx.strokeRect(p.x + 7, p.y + 10, 8, p.h - 10);
      ctx.fillRect(p.x + p.w - 15, p.y + 10, 8, p.h - 10);
      ctx.strokeRect(p.x + p.w - 15, p.y + 10, 8, p.h - 10);

      // Vidriera abierta con interior cálido, alambre y diarios de época colgados
      ctx.fillStyle = '#221912';
      ctx.fillRect(p.x + 18, p.y + 18, p.w - 36, 28);
      ctx.strokeRect(p.x + 18, p.y + 18, p.w - 36, 28);

      ctx.strokeStyle = '#6f6458';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(p.x + 18, p.y + 22);
      ctx.lineTo(p.x + p.w - 18, p.y + 22);
      ctx.stroke();

      for (let nx = p.x + 22; nx < p.x + p.w - 28; nx += 22) {
        ctx.fillStyle = '#e3d8c1';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.1;
        ctx.fillRect(nx, p.y + 22, 16, 21);
        ctx.strokeRect(nx, p.y + 22, 16, 21);
        ctx.fillStyle = '#a82b24';
        ctx.fillRect(nx + 2, p.y + 24, 12, 2.6);
        ctx.fillStyle = '#473c31';
        ctx.fillRect(nx + 2, p.y + 28, 12, 1.4);
        ctx.fillRect(nx + 2, p.y + 31, 9, 1.3);
        ctx.fillRect(nx + 2, p.y + 34, 11, 1.3);
        ctx.fillRect(nx + 2, p.y + 37, 8, 1.3);
      }

      // Mostrador rebatible con ménsulas de hierro
      ctx.fillStyle = '#5c412a';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.3;
      ctx.fillRect(p.x + 14, groundY - 27, p.w - 28, 4);
      ctx.strokeRect(p.x + 14, groundY - 27, p.w - 28, 4);

      // Techo moldurado de chapa/zinc flush en p.y con nervaduras y crestería de hierro
      const zincGrad = ctx.createLinearGradient(0, p.y, 0, p.y + 12);
      zincGrad.addColorStop(0, '#6c777f');
      zincGrad.addColorStop(0.6, '#485258');
      zincGrad.addColorStop(1, '#2f363b');
      ctx.fillStyle = zincGrad;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.fillRect(p.x - 2, p.y, p.w + 4, 11);
      ctx.strokeRect(p.x - 2, p.y, p.w + 4, 11);

      ctx.strokeStyle = '#21262a';
      ctx.lineWidth = 1.1;
      for (let rx = p.x + 8; rx < p.x + p.w - 4; rx += 12) {
        ctx.beginPath();
        ctx.moveTo(rx, p.y + 1);
        ctx.lineTo(rx, p.y + 10);
        ctx.stroke();
      }

      // Volutas/escuadras de hierro bajo el alero y remate superior central
      ctx.strokeStyle = '#181412';
      ctx.lineWidth = 1.4;
      for (const bx of [p.x + 10, p.x + p.w - 10]) {
        ctx.beginPath();
        ctx.arc(bx, p.y + 14, 4, 0, Math.PI);
        ctx.stroke();
      }
      ctx.fillStyle = '#1f2326';
      ctx.fillRect(p.x + p.w / 2 - 22, p.y - 5, 44, 5);
      ctx.strokeRect(p.x + p.w / 2 - 22, p.y - 5, 44, 5);
      for (const fx of [p.x + 4, p.x + p.w / 2, p.x + p.w - 4]) {
        ctx.beginPath();
        ctx.moveTo(fx, p.y);
        ctx.lineTo(fx, p.y - 7);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(fx, p.y - 8, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (style === 'wagon') {
      // Closed 1909 Buenos Aires delivery van / tram coach body blocked across the avenue
      ctx.fillStyle = 'rgba(12, 10, 8, 0.34)';
      ctx.beginPath();
      ctx.ellipse(p.x + p.w / 2, groundY - 2, p.w * 0.46, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      const bodyY = p.y + 8;
      const bodyH = p.h - 24;
      ctx.fillStyle = '#38201e';
      ctx.strokeStyle = '#110d0b';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.roundRect(p.x + 6, bodyY, p.w - 12, bodyH, [5, 5, 2, 2]);
      ctx.fill();
      ctx.stroke();

      // Flat climbable roof rack / luggage deck at p.y
      ctx.fillStyle = '#2a2421';
      ctx.fillRect(p.x, p.y, p.w, 9);
      ctx.strokeRect(p.x, p.y, p.w, 9);
      ctx.fillStyle = '#b48a46';
      ctx.fillRect(p.x + 12, bodyY + 26, p.w - 24, 2.5);

      // Framed frosted carriage windows
      ctx.fillStyle = 'rgba(224, 159, 62, 0.38)';
      ctx.strokeStyle = '#181310';
      ctx.lineWidth = 1.3;
      const winW = 24;
      for (let wx = p.x + 18; wx < p.x + p.w - 30; wx += 34) {
        ctx.fillRect(wx, bodyY + 8, winW, 15);
        ctx.strokeRect(wx, bodyY + 8, winW, 15);
      }

      // Spoked wheels
      const wheelR = 16;
      drawWheel(p.x + 28, groundY - wheelR, wheelR);
      drawWheel(p.x + p.w - 28, groundY - wheelR, wheelR);
    } else {
      // Authentic 1909 workers' cobblestone & railway-timber strike barricade
      ctx.fillStyle = '#2d2621';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(p.x + 2, groundY);
      ctx.lineTo(p.x + 10, p.y + 10);
      ctx.lineTo(p.x + p.w - 10, p.y + 10);
      ctx.lineTo(p.x + p.w - 2, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Staggered street cobblestones piled up inside the barricade
      const stonePalette = ['#5e564e', '#4f4841', '#6e655b', '#453e38'];
      let row = 0;
      for (let cy = groundY - 14; cy >= p.y + 14; cy -= 13) {
        const inset = (groundY - cy) * 0.08;
        const offset = (row % 2) * 10;
        for (let cx = p.x + 6 + inset + offset; cx < p.x + p.w - 22 - inset; cx += 21) {
          ctx.fillStyle = stonePalette[(Math.floor(cx) + row) % stonePalette.length];
          ctx.strokeStyle = '#181411';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.roundRect(cx, cy, 19, 11, 3);
          ctx.fill();
          ctx.stroke();
        }
        row += 1;
      }

      // Top heavy timber plank / railway sleeper flush with p.y
      ctx.fillStyle = '#63432b';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.5;
      ctx.fillRect(p.x, p.y, p.w, 12);
      ctx.strokeRect(p.x, p.y, p.w, 12);
      ctx.fillStyle = '#855c3c';
      ctx.fillRect(p.x + 2, p.y + 2, p.w - 4, 3);

      // Burlap sandbag + small red strike ribbon tucked at base
      ctx.fillStyle = '#99876c';
      ctx.beginPath();
      ctx.roundRect(p.x + 8, groundY - 14, 32, 14, 5);
      ctx.roundRect(p.x + p.w - 42, groundY - 13, 34, 13, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#c82828';
      ctx.beginPath();
      ctx.moveTo(p.x + 12, p.y + 12);
      ctx.lineTo(p.x + 24, p.y + 18);
      ctx.lineTo(p.x + 13, p.y + 25);
      ctx.closePath();
      ctx.fill();
    }
  }

  private renderGates(ctx: CanvasRenderingContext2D): void {
    for (const g of this.gates) {
      if (this.act.id === 4 && g.id === 'gate4_reten') {
        const groundY = g.y + g.h;
        const ink = '#120e0b';
        ctx.save();

        // 1. Carpa militar de lona del 10° de Caballería junto a la fogata del retén (x ~ 13055)
        const tentX = g.x - 340;
        const tentW = 128;
        const tentH = 82;
        const peakX = tentX + tentW * 0.5;
        const peakY = groundY - tentH;

        ctx.fillStyle = 'rgba(12, 10, 8, 0.36)';
        ctx.beginPath();
        ctx.ellipse(peakX, groundY - 1, tentW * 0.56, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Vientos y estacas de carpa
        ctx.strokeStyle = '#33271d';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tentX + 8, groundY - 18);
        ctx.lineTo(tentX - 10, groundY);
        ctx.moveTo(tentX + tentW - 8, groundY - 18);
        ctx.lineTo(tentX + tentW + 10, groundY);
        ctx.stroke();

        // Lona verde oliva militar desgastada
        ctx.fillStyle = '#474c39';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.moveTo(tentX, groundY);
        ctx.lineTo(tentX + 12, groundY - 22);
        ctx.lineTo(peakX, peakY);
        ctx.lineTo(tentX + tentW - 12, groundY - 22);
        ctx.lineTo(tentX + tentW, groundY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Cara lateral en sombra
        ctx.fillStyle = '#333829';
        ctx.beginPath();
        ctx.moveTo(peakX, peakY);
        ctx.lineTo(tentX + tentW - 12, groundY - 22);
        ctx.lineTo(tentX + tentW, groundY);
        ctx.lineTo(peakX + 18, groundY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Abertura oscura de la carpa y cajón de munición dentro
        ctx.fillStyle = '#181713';
        ctx.beginPath();
        ctx.moveTo(peakX - 24, groundY);
        ctx.lineTo(peakX, peakY + 18);
        ctx.lineTo(peakX + 20, groundY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#5a432b';
        ctx.fillRect(peakX - 11, groundY - 18, 22, 18);
        ctx.strokeRect(peakX - 11, groundY - 18, 22, 18);

        // Cumbrera de madera y remate cálido
        ctx.strokeStyle = '#6f7559';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(tentX + 13, groundY - 22);
        ctx.lineTo(peakX, peakY + 1);
        ctx.stroke();

        // 2. Barrera / tranquera alta de troncos del retén fronterizo
        const postBaseX = g.x + 2;
        const postW = 11;
        const postTop = groundY - 152;
        ctx.fillStyle = 'rgba(12, 10, 8, 0.38)';
        ctx.beginPath();
        ctx.ellipse(g.x + g.w / 2, groundY - 1, 36, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Poste principal de tronco grueso y puntal lateral
        ctx.fillStyle = '#473422';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.65;
        ctx.fillRect(postBaseX, postTop, postW, groundY - postTop);
        ctx.strokeRect(postBaseX, postTop, postW, groundY - postTop);
        ctx.fillRect(g.x + g.w - 4, postTop + 26, 8, groundY - (postTop + 26));
        ctx.strokeRect(g.x + g.w - 4, postTop + 26, 8, groundY - (postTop + 26));

        // Farol tenue de campaña colgado del poste
        const lanternGlow = 0.28 + Math.sin(this.worldTime * 6.5) * 0.06;
        ctx.fillStyle = `rgba(232, 168, 72, ${lanternGlow})`;
        ctx.beginPath();
        ctx.arc(postBaseX - 5, postTop + 22, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f2b852';
        ctx.fillRect(postBaseX - 8, postTop + 17, 6, 9);
        ctx.strokeRect(postBaseX - 8, postTop + 17, 6, 9);

        if (!g.open) {
          // Dos troncos horizontales altos cerrando el paso (imposibles de saltar a caballo)
          for (const barY of [groundY - 118, groundY - 72]) {
            ctx.fillStyle = '#5c432b';
            ctx.beginPath();
            ctx.roundRect(g.x - 18, barY, g.w + 46, 14, 3);
            ctx.fill();
            ctx.stroke();

            // Franjas de retén militar (rojo lacre y crema envejecido)
            ctx.fillStyle = '#b4302a';
            ctx.fillRect(g.x - 10, barY + 2, 12, 10);
            ctx.fillStyle = '#dfd2bc';
            ctx.fillRect(g.x + 8, barY + 2, 12, 10);
            ctx.fillStyle = '#b4302a';
            ctx.fillRect(g.x + 26, barY + 2, 12, 10);
          }

          // Cruceta diagonal de troncos impidiendo pasar por debajo
          ctx.strokeStyle = ink;
          ctx.lineWidth = 7.5;
          ctx.beginPath();
          ctx.moveTo(g.x - 12, groundY - 10);
          ctx.lineTo(g.x + g.w + 20, groundY - 110);
          ctx.stroke();
          ctx.strokeStyle = '#6c5035';
          ctx.lineWidth = 4.4;
          ctx.beginPath();
          ctx.moveTo(g.x - 12, groundY - 10);
          ctx.lineTo(g.x + g.w + 20, groundY - 110);
          ctx.stroke();
        } else {
          // Barrera levadiza alzada en diagonal cuando ya fue abierta
          ctx.save();
          ctx.translate(postBaseX + 5, groundY - 112);
          ctx.rotate(-0.82);
          ctx.fillStyle = '#5c432b';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(-12, -7, g.w + 44, 13, 3);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        continue;
      }

      if (g.open) continue;
      ctx.save();
      ctx.fillStyle = '#1b1d21';
      ctx.fillRect(g.x, g.y, g.w, g.h);
      ctx.strokeStyle = '#7d8896';
      ctx.lineWidth = 2;
      for (let by = g.y + 16; by < g.y + g.h; by += 28) {
        ctx.beginPath();
        ctx.moveTo(g.x, by);
        ctx.lineTo(g.x + g.w, by);
        ctx.stroke();
      }
      ctx.strokeStyle = '#100e0c';
      ctx.strokeRect(g.x, g.y, g.w, g.h);
      ctx.restore();
    }
  }

  private renderLooseStones(ctx: CanvasRenderingContext2D): void {
    for (const ls of this.looseStones) {
      if (ls.collected) continue;
      const glow = 0.35 + Math.sin(this.worldTime * 4 + ls.bobOffset) * 0.15;
      ctx.save();
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.4;
      ctx.fillStyle = '#8b8075';
      ctx.beginPath();
      ctx.ellipse(ls.x - 5, ls.y - 4, 5.5, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(ls.x + 5, ls.y - 4, 5, 3.8, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = `rgba(224, 159, 62, ${glow})`;
      ctx.beginPath();
      ctx.arc(ls.x, ls.y - 12, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  private renderPamphlets(ctx: CanvasRenderingContext2D): void {
    for (let idx = 0; idx < this.act.pamphlets.length; idx++) {
      const p = this.act.pamphlets[idx];
      if (p.isInteractiveClipping) continue;
      if (this.collectedPamphlets.has(p.id)) continue;

      const bob = Math.sin(this.worldTime * 3.1 + idx * 1.4) * 3.5;
      const tilt = Math.sin(this.worldTime * 2.2 + idx * 0.9) * 0.09;
      const cx = p.x;
      const cy = p.y - 16 + bob;

      ctx.save();
      // Warm archival glow halo
      const halo = ctx.createRadialGradient(cx, cy, 3, cx, cy, 26);
      halo.addColorStop(0, 'rgba(224, 159, 62, 0.42)');
      halo.addColorStop(1, 'rgba(224, 159, 62, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fill();

      // Period broadsheet / anarchist pamphlet sheet
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      // Back offset page
      ctx.fillStyle = '#d6c6aa';
      ctx.strokeStyle = '#18130f';
      ctx.lineWidth = 1.2;
      ctx.fillRect(-8, -11, 18, 22);
      ctx.strokeRect(-8, -11, 18, 22);

      // Front printed sheet
      ctx.fillStyle = '#f2e6cf';
      ctx.fillRect(-10, -13, 18, 22);
      ctx.strokeRect(-10, -13, 18, 22);

      // Red anarchist masthead bar
      ctx.fillStyle = '#c82828';
      ctx.fillRect(-8, -10.5, 14, 3.5);

      // Printed newsprint text columns
      ctx.fillStyle = '#3a2f27';
      ctx.fillRect(-8, -5, 14, 1.5);
      ctx.fillRect(-8, -2, 11, 1.4);
      ctx.fillRect(-8, 1, 13, 1.4);
      ctx.fillRect(-8, 4, 9, 1.4);

      ctx.restore();

      // Subtle floating beacon above uncollected pamphlet
      ctx.save();
      this.drawFloatingBeacon(ctx, cx, cy - 22, '#e09f3e');
      ctx.restore();
    }
  }

  private renderInteractables(ctx: CanvasRenderingContext2D): void {
    for (const inter of this.interactables) {
      ctx.save();
      if (inter.kind === 'comrade') {
        if (this.rescuedIds.has(inter.id)) {
          ctx.restore();
          continue;
        }
        const pose = this.computePose({ mode: 'crouch', phase: this.worldTime * 2 });
        this.drawRotoscopedHuman(ctx, inter.x + 18, inter.y + 50, 1, pose, {
          coat: '#352a23',
          coatHighlight: '#57463a',
          trousers: '#201a16',
          hat: '#181411',
          hatStyle: 'cap',
          scarf: '#c82828',
          rimColor: '#e0aa64',
        });
        this.drawFloatingBeacon(ctx, inter.x + inter.w / 2, inter.y - 10, '#c82828');
        const distToPlayer = Math.abs(this.px + PLAYER_W / 2 - (inter.x + inter.w / 2));
        if (distToPlayer < 460) {
          const pulseY = Math.sin(this.worldTime * 4.2 + inter.x * 0.01) * 2.5;
          const tagText = '¡Auxilio! [E]';
          ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
          const tagW = Math.ceil(ctx.measureText(tagText).width) + 14;
          const tagX = inter.x + inter.w / 2 - tagW / 2;
          const tagY = inter.y - 36 + pulseY;
          ctx.fillStyle = 'rgba(20, 14, 12, 0.88)';
          ctx.strokeStyle = '#c82828';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.roundRect(tagX, tagY, tagW, 18, 4);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#f5ece0';
          ctx.textAlign = 'center';
          ctx.fillText(tagText, inter.x + inter.w / 2, tagY + 12.5);
        }
      } else if (inter.kind === 'stone_pile') {
        if (this.usedStonePiles.has(inter.id)) {
          ctx.restore();
          continue;
        }
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        const stones = [
          [inter.x + 10, inter.y + 27, 8],
          [inter.x + 23, inter.y + 27, 8],
          [inter.x + 16, inter.y + 17, 7],
        ];
        stones.forEach(([sx, sy, r]) => {
          ctx.fillStyle = '#82776c';
          ctx.beginPath();
          ctx.arc(sx, sy, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        this.drawFloatingBeacon(ctx, inter.x + inter.w / 2, inter.y - 4, '#d7cbb9');
      } else if (inter.kind === 'bomb_stash') {
        if (this.hasBomb) {
          ctx.restore();
          continue;
        }
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.6;
        ctx.fillStyle = '#4a3726';
        ctx.fillRect(inter.x + 4, inter.y + 18, 32, 26);
        ctx.strokeRect(inter.x + 4, inter.y + 18, 32, 26);
        ctx.fillStyle = '#1e1c1a';
        ctx.beginPath();
        ctx.arc(inter.x + 20, inter.y + 18, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e09f3e';
        ctx.fillRect(inter.x + 19, inter.y + 6, 3, 6);
        this.drawFloatingBeacon(ctx, inter.x + inter.w / 2, inter.y - 8, '#e09f3e');
      } else if (inter.kind === 'lever') {
        const pulled = this.activatedIds.has(inter.id);
        const isLocked =
          (this.act.id === 1 && inter.id === 'lev1_cordon' && this.rescuedIds.size < 3) ||
          (this.act.id === 3 && Boolean(inter.targetGateId) && !this.collectedKeys.has(inter.targetGateId!));
        ctx.fillStyle = '#3c4652';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        ctx.fillRect(inter.x + 10, inter.y + 34, 22, 14);
        ctx.strokeRect(inter.x + 10, inter.y + 34, 22, 14);
        ctx.strokeStyle = pulled ? '#52b788' : isLocked ? '#8b3a3a' : '#e09f3e';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(inter.x + 21, inter.y + 36);
        ctx.lineTo(inter.x + (pulled ? 34 : 8), inter.y + 10);
        ctx.stroke();
        if (!pulled) {
          if (isLocked) {
            ctx.fillStyle = '#c82828';
            ctx.strokeStyle = '#120e0b';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(inter.x + 21, inter.y - 8, 5, Math.PI, 0);
            ctx.stroke();
            ctx.fillRect(inter.x + 15, inter.y - 8, 12, 9);
            ctx.strokeRect(inter.x + 15, inter.y - 8, 12, 9);
          } else {
            this.drawFloatingBeacon(ctx, inter.x + 21, inter.y - 6, '#e09f3e');
          }
        }
      } else if (inter.kind === 'medkit') {
        if (!this.activeMedkitIds.has(inter.id) || this.activatedIds.has(inter.id)) {
          ctx.restore();
          continue;
        }
        const bob = Math.sin(this.worldTime * 3.2 + inter.x * 0.03) * 2;
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        // Period tin/canvas first-aid satchel
        ctx.fillStyle = '#e7dfd0';
        ctx.beginPath();
        ctx.roundRect(inter.x + 4, inter.y + 16 + bob, 28, 20, 3);
        ctx.fill();
        ctx.stroke();
        // Top clasp handle
        ctx.strokeStyle = '#6f5134';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(inter.x + 18, inter.y + 16 + bob, 5, Math.PI, 0);
        ctx.stroke();
        // Crimson cross
        ctx.fillStyle = '#c82828';
        ctx.fillRect(inter.x + 16, inter.y + 20 + bob, 4, 12);
        ctx.fillRect(inter.x + 12, inter.y + 24 + bob, 12, 4);
        this.drawFloatingBeacon(ctx, inter.x + 18, inter.y - 2, '#52b788');
      } else if (inter.kind === 'barricade_build') {
        const built = this.activatedIds.has(inter.id);
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.6;
        if (!built) {
          // Stacked unassembled wagon wheel, timber planks & paving stones ready to erect
          ctx.fillStyle = '#5a412a';
          ctx.fillRect(inter.x + 4, inter.y + 42, 48, 12);
          ctx.strokeRect(inter.x + 4, inter.y + 42, 48, 12);
          ctx.fillRect(inter.x + 10, inter.y + 54, 42, 14);
          ctx.strokeRect(inter.x + 10, inter.y + 54, 42, 14);
          ctx.strokeStyle = '#7c5c3e';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(inter.x + 28, inter.y + 42, 16, Math.PI, 0);
          ctx.stroke();
          this.drawFloatingBeacon(ctx, inter.x + inter.w / 2, inter.y + 8, '#e09f3e');
        } else {
          // Full sturdy anti-cavalry barricade with FORA red ribbon
          ctx.fillStyle = '#4e3723';
          ctx.fillRect(inter.x + 4, inter.y + 12, inter.w - 8, inter.h - 12);
          ctx.strokeRect(inter.x + 4, inter.y + 12, inter.w - 8, inter.h - 12);
          ctx.fillStyle = '#6c5036';
          ctx.fillRect(inter.x + 2, inter.y + 20, inter.w - 4, 11);
          ctx.strokeRect(inter.x + 2, inter.y + 20, inter.w - 4, 11);
          ctx.fillRect(inter.x + 6, inter.y + 40, inter.w - 12, 11);
          ctx.strokeRect(inter.x + 6, inter.y + 40, inter.w - 12, 11);
          // Bracing crossbeam & crimson cloth tie
          ctx.strokeStyle = '#75563b';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(inter.x + 8, inter.y + inter.h - 4);
          ctx.lineTo(inter.x + inter.w - 6, inter.y + 4);
          ctx.stroke();
          ctx.fillStyle = '#c82828';
          ctx.fillRect(inter.x + inter.w - 14, inter.y + 4, 11, 7);
        }
      } else if (inter.kind === 'telegraph_pole') {
        // Poste de telégrafo patagónico de madera con cruceta, aisladores cerámicos y caja de cables
        const cut = this.activatedIds.has(inter.id);
        const poleX = inter.x + inter.w / 2;
        const groundY = 600;
        const poleTop = 438;

        // Sombra en el ripio
        ctx.fillStyle = 'rgba(15, 12, 9, 0.45)';
        ctx.beginPath();
        ctx.ellipse(poleX, groundY - 1, 16, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cables superiores (tensos si intacto; colgando y flameando con el viento si cortado)
        ctx.strokeStyle = '#1a1d20';
        ctx.lineWidth = 1.5;
        const sway = this.windDir * (3 + this.windStrength * 16 + Math.sin(this.worldTime * 5.2) * 3);
        if (!cut) {
          ctx.beginPath();
          ctx.moveTo(poleX - 18, poleTop + 16);
          ctx.quadraticCurveTo(poleX - 105, poleTop + 34, poleX - 190, poleTop + 18);
          ctx.moveTo(poleX + 18, poleTop + 16);
          ctx.quadraticCurveTo(poleX + 115, poleTop + 36, poleX + 210, poleTop + 16);
          ctx.moveTo(poleX - 8, poleTop + 16);
          ctx.quadraticCurveTo(poleX + 90, poleTop + 42, poleX + 210, poleTop + 26);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.moveTo(poleX - 18, poleTop + 16);
          ctx.quadraticCurveTo(poleX - 24 + sway * 0.6, poleTop + 56, poleX - 14 + sway, poleTop + 88);
          ctx.moveTo(poleX + 18, poleTop + 16);
          ctx.quadraticCurveTo(poleX + 22 + sway * 0.5, poleTop + 62, poleX + 12 + sway * 1.1, poleTop + 98);
          ctx.stroke();
          // Chispas ocasionales en los cables cortados y la caja
          const sparkPhase = (this.worldTime * 3.7) % 1;
          if (sparkPhase < 0.16) {
            const sx = poleX + 4;
            const sy = 562;
            ctx.strokeStyle = '#ffe082';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx - 6 + Math.sin(this.worldTime * 40) * 4, sy - 6);
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx + 7, sy + 4);
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx + 2, sy - 8);
            ctx.stroke();
            ctx.fillStyle = '#fff5cc';
            ctx.beginPath();
            ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Poste vertical de madera clavado en el suelo
        ctx.fillStyle = '#4f3a27';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.6;
        ctx.fillRect(poleX - 5, poleTop, 10, groundY - poleTop);
        ctx.fillStyle = '#6a4f36';
        ctx.fillRect(poleX - 3, poleTop + 1, 3, groundY - poleTop - 2);
        ctx.strokeRect(poleX - 5, poleTop, 10, groundY - poleTop);

        // Base de hierro en el ripio
        ctx.fillStyle = '#25292d';
        ctx.fillRect(poleX - 7, groundY - 8, 14, 8);
        ctx.strokeRect(poleX - 7, groundY - 8, 14, 8);

        // Cruceta superior y aisladores cerámicos
        ctx.fillStyle = '#5c442e';
        ctx.fillRect(poleX - 24, poleTop + 18, 48, 7);
        ctx.strokeRect(poleX - 24, poleTop + 18, 48, 7);
        for (const ix of [-18, -8, 8, 18]) {
          ctx.fillStyle = '#d4d9dc';
          ctx.fillRect(poleX + ix - 2.5, poleTop + 12, 5, 6);
          ctx.strokeRect(poleX + ix - 2.5, poleTop + 12, 5, 6);
        }

        // Bajada de cable de cobre a la caja
        ctx.strokeStyle = cut ? '#46372b' : '#b88342';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(poleX + 3, poleTop + 25);
        ctx.lineTo(poleX + 3, cut ? 536 : 550);
        ctx.stroke();
        if (cut) {
          ctx.beginPath();
          ctx.moveTo(poleX + 3, 536);
          ctx.lineTo(poleX + 11 + sway * 0.25, 548);
          ctx.stroke();
        }

        // Caja de cables metálica/madera a la altura de la mano
        ctx.fillStyle = cut ? '#242220' : '#3a4248';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        ctx.fillRect(poleX - 9, 548, 18, 26);
        ctx.strokeRect(poleX - 9, 548, 18, 26);
        if (!cut) {
          ctx.fillStyle = '#e09f3e';
          ctx.fillRect(poleX - 5, 554, 10, 4);
          ctx.fillStyle = '#c82828';
          ctx.fillRect(poleX - 3, 563, 6, 4);
          this.drawFloatingBeacon(ctx, poleX, 532, '#e09f3e');

          const distToPlayer = Math.abs(this.px + PLAYER_W / 2 - poleX);
          if (distToPlayer < 380) {
            const pulseY = Math.sin(this.worldTime * 3.8 + inter.x * 0.01) * 2.2;
            const tagText = '[E] Telégrafo';
            ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
            const tagW = Math.ceil(ctx.measureText(tagText).width) + 12;
            const tagX = poleX - tagW / 2;
            const tagY = 508 + pulseY;
            ctx.fillStyle = 'rgba(20, 15, 12, 0.88)';
            ctx.strokeStyle = '#e09f3e';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(tagX, tagY, tagW, 17, 4);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#f5e6cc';
            ctx.textAlign = 'center';
            ctx.fillText(tagText, poleX, tagY + 12);
          }
        } else {
          // Puerta abierta y cables sueltos
          ctx.fillStyle = '#181a1c';
          ctx.fillRect(poleX - 6, 552, 12, 18);
          ctx.strokeStyle = '#b88342';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(poleX - 2, 558);
          ctx.lineTo(poleX + 7, 568);
          ctx.moveTo(poleX + 2, 556);
          ctx.lineTo(poleX - 6, 569);
          ctx.stroke();
        }
      } else if (inter.kind === 'historic_object') {
        const activated = this.activatedIds.has(inter.id);
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        if (inter.id === 'hist3_camp') {
          // Mesa de madera y cartel del campamento de carreros (ramal de Deseado, dic. 1921)
          const baseY = inter.y + inter.h;
          ctx.fillStyle = '#473423';
          ctx.fillRect(inter.x + 8, baseY - 26, 6, 26);
          ctx.strokeRect(inter.x + 8, baseY - 26, 6, 26);
          ctx.fillRect(inter.x + inter.w - 14, baseY - 26, 6, 26);
          ctx.strokeRect(inter.x + inter.w - 14, baseY - 26, 6, 26);
          ctx.fillStyle = '#5d432c';
          ctx.fillRect(inter.x + 2, baseY - 30, inter.w - 4, 6);
          ctx.strokeRect(inter.x + 2, baseY - 30, inter.w - 4, 6);

          // Planillas de carreros y farol encendido sobre la mesa
          ctx.fillStyle = activated ? '#a99a82' : '#ebe0c8';
          ctx.fillRect(inter.x + 8, baseY - 36, 24, 7);
          ctx.strokeRect(inter.x + 8, baseY - 36, 24, 7);
          ctx.fillStyle = '#25292d';
          ctx.fillRect(inter.x + inter.w - 19, baseY - 42, 8, 12);
          ctx.strokeRect(inter.x + inter.w - 19, baseY - 42, 8, 12);
          ctx.fillStyle = '#f2b84b';
          ctx.fillRect(inter.x + inter.w - 17, baseY - 39, 4, 6);
          if (!activated) {
            this.drawFloatingBeacon(ctx, inter.x + inter.w / 2, baseY - 52, '#e09f3e');
          }
        } else if (inter.id === 'hist2_convenio') {
          // Cartelera rural de madera clavada en el ripio con el convenio de febrero 1921 rasgado y lista negra patronal
          const baseY = inter.y + inter.h;
          const cx = inter.x + inter.w / 2;
          // Postes de madera anclados en el suelo
          ctx.fillStyle = '#3b2b1d';
          ctx.fillRect(inter.x + 8, inter.y + 42, 6, baseY - (inter.y + 42));
          ctx.strokeRect(inter.x + 8, inter.y + 42, 6, baseY - (inter.y + 42));
          ctx.fillRect(inter.x + inter.w - 14, inter.y + 42, 6, baseY - (inter.y + 42));
          ctx.strokeRect(inter.x + inter.w - 14, inter.y + 42, 6, baseY - (inter.y + 42));
          // Tablero de tablas rústicas
          ctx.fillStyle = '#4e3926';
          ctx.fillRect(inter.x + 2, inter.y + 6, inter.w - 4, 40);
          ctx.strokeRect(inter.x + 2, inter.y + 6, inter.w - 4, 40);
          ctx.fillStyle = '#3a2a1c';
          ctx.fillRect(inter.x, inter.y + 2, inter.w, 6);
          ctx.strokeRect(inter.x, inter.y + 2, inter.w, 6);
          // Hoja blanca-ocre rasgada del convenio de febrero de 1921
          ctx.fillStyle = '#ece2cc';
          ctx.beginPath();
          ctx.moveTo(inter.x + 7, inter.y + 12);
          ctx.lineTo(inter.x + 25, inter.y + 12);
          ctx.lineTo(inter.x + 25, inter.y + 34);
          ctx.lineTo(inter.x + 19, inter.y + 29);
          ctx.lineTo(inter.x + 14, inter.y + 36);
          ctx.lineTo(inter.x + 7, inter.y + 31);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Líneas de texto y tachadura roja
          ctx.fillStyle = '#3e3328';
          ctx.fillRect(inter.x + 10, inter.y + 17, 12, 1.6);
          ctx.fillRect(inter.x + 10, inter.y + 21, 10, 1.6);
          ctx.fillRect(inter.x + 10, inter.y + 25, 11, 1.6);
          ctx.strokeStyle = '#b42824';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(inter.x + 8, inter.y + 28);
          ctx.lineTo(inter.x + 24, inter.y + 14);
          ctx.stroke();
          // Lista negra clavada al costado
          ctx.strokeStyle = '#120e0b';
          ctx.lineWidth = 1.2;
          ctx.fillStyle = activated ? '#7d7160' : '#dfd2b8';
          ctx.fillRect(inter.x + 28, inter.y + 14, 12, 24);
          ctx.strokeRect(inter.x + 28, inter.y + 14, 12, 24);
          ctx.fillStyle = '#b42824';
          ctx.fillRect(inter.x + 30, inter.y + 16, 8, 3);
          ctx.fillStyle = '#241e18';
          ctx.fillRect(inter.x + 30, inter.y + 22, 8, 1.5);
          ctx.fillRect(inter.x + 30, inter.y + 26, 7, 1.5);
          ctx.fillRect(inter.x + 30, inter.y + 30, 8, 1.5);
          if (!activated) {
            this.drawFloatingBeacon(ctx, cx, inter.y - 8, '#e09f3e');
          }
        } else if (inter.id === 'hist4_bando') {
          // Tablero de madera en Estancia La Anita con la proclama oficial militar de rendición (dic. 1921)
          const baseY = inter.y + inter.h;
          const cx = inter.x + inter.w / 2;
          ctx.fillStyle = '#3b2b1d';
          ctx.fillRect(inter.x + 8, inter.y + 42, 6, baseY - (inter.y + 42));
          ctx.strokeRect(inter.x + 8, inter.y + 42, 6, baseY - (inter.y + 42));
          ctx.fillRect(inter.x + inter.w - 14, inter.y + 42, 6, baseY - (inter.y + 42));
          ctx.strokeRect(inter.x + inter.w - 14, inter.y + 42, 6, baseY - (inter.y + 42));
          ctx.fillStyle = '#4e3926';
          ctx.fillRect(inter.x + 2, inter.y + 6, inter.w - 4, 42);
          ctx.strokeRect(inter.x + 2, inter.y + 6, inter.w - 4, 42);
          ctx.fillStyle = '#38281b';
          ctx.fillRect(inter.x, inter.y + 2, inter.w, 6);
          ctx.strokeRect(inter.x, inter.y + 2, inter.w, 6);
          // Papel de proclama oficial
          ctx.fillStyle = activated ? '#a69a84' : '#efe3cb';
          ctx.fillRect(inter.x + 11, inter.y + 12, inter.w - 22, 30);
          ctx.strokeRect(inter.x + 11, inter.y + 12, inter.w - 22, 30);
          ctx.fillStyle = '#181411';
          ctx.fillRect(inter.x + 15, inter.y + 16, inter.w - 30, 2.5);
          ctx.fillRect(inter.x + 15, inter.y + 21, inter.w - 34, 1.5);
          ctx.fillRect(inter.x + 15, inter.y + 25, inter.w - 30, 1.5);
          ctx.fillRect(inter.x + 15, inter.y + 29, inter.w - 36, 1.5);
          // Sello militar lacrado
          ctx.fillStyle = '#a82622';
          ctx.beginPath();
          ctx.arc(cx + 6, inter.y + 36, 3.2, 0, Math.PI * 2);
          ctx.fill();
          if (!activated) {
            this.drawFloatingBeacon(ctx, cx, inter.y - 8, '#e09f3e');
          }
        } else if (inter.id === 'hist4_sobreviviente') {
          // Peón sobreviviente oculto detrás de unas rocas bajas en los corrales exteriores
          const baseY = inter.y + inter.h;
          const cx = inter.x + inter.w / 2;
          ctx.fillStyle = '#4c463f';
          ctx.beginPath();
          ctx.moveTo(inter.x - 6, baseY);
          ctx.lineTo(inter.x + 4, baseY - 22);
          ctx.lineTo(inter.x + 22, baseY - 25);
          ctx.lineTo(inter.x + 32, baseY - 8);
          ctx.lineTo(inter.x + 36, baseY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          const survPose = this.computePose({
            mode: 'crouch',
            phase: this.worldTime * 1.8,
          });
          this.drawRotoscopedHuman(ctx, cx + 8, baseY, -1, survPose, {
            coat: '#3f352b',
            coatHighlight: '#5c4d3e',
            trousers: '#1f1914',
            hat: '#181310',
            hatStyle: 'cap',
            scarf: '#b82924',
            rimColor: activated ? '#9c8a78' : '#e09f3e',
          });
          if (!activated) {
            this.drawFloatingBeacon(ctx, cx + 6, baseY - 56, '#e09f3e');
          }
        } else if (!activated) {
          // Fallen wooden pole & red/black FORA banner on pavement
          ctx.fillStyle = '#6b4d31';
          ctx.save();
          ctx.translate(inter.x + 18, inter.y + 42);
          ctx.rotate(-0.18);
          ctx.fillRect(-16, -2, 34, 4);
          ctx.strokeRect(-16, -2, 34, 4);
          ctx.restore();
          ctx.fillStyle = '#c82828';
          ctx.beginPath();
          ctx.moveTo(inter.x + 14, inter.y + 44);
          ctx.quadraticCurveTo(inter.x + 26, inter.y + 34, inter.x + 36, inter.y + 46);
          ctx.lineTo(inter.x + 18, inter.y + 50);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          this.drawFloatingBeacon(ctx, inter.x + inter.w / 2, inter.y + 10, '#c82828');
        } else {
          // Tall planted FORA standard waving in the breeze
          const px = inter.x + 18;
          const baseY = inter.y + inter.h;
          const topY = inter.y - 38;
          ctx.strokeStyle = '#120e0b';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(px, baseY);
          ctx.lineTo(px, topY);
          ctx.stroke();
          const wave = Math.sin(this.worldTime * 5.2) * 4;
          ctx.fillStyle = '#c82828';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(px, topY);
          ctx.quadraticCurveTo(px + 18, topY + wave, px + 36, topY + 2 - wave);
          ctx.lineTo(px + 34, topY + 24 - wave);
          ctx.lineTo(px, topY + 24);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#181412';
          ctx.beginPath();
          ctx.moveTo(px, topY + 24);
          ctx.lineTo(px + 36, topY + 2 - wave);
          ctx.lineTo(px + 34, topY + 24 - wave);
          ctx.closePath();
          ctx.fill();
        }
      } else if (inter.kind === 'estancia_post') {
        // Estancia patagónica real: galpón de esquila opaco en tinta + mesa de vales + 4 peones rurales (Acto II · 1921)
        const signed = this.activatedIds.has(inter.id);
        const baseY = inter.y + inter.h;
        const cx = inter.x + inter.w / 2;
        const estanciaName =
          inter.id === 'estancia_1'
            ? 'ESTANCIA BELLA VISTA'
            : inter.id === 'estancia_2'
              ? 'ESTANCIA EL CÓNDOR'
              : 'ESTANCIA EL TERO';

        const shedW = 248;
        const wallH = 92;
        const roofPeakH = 34;
        const bx = cx - shedW / 2;
        const wallTop = baseY - wallH;
        const peakY = wallTop - roofPeakH;

        // Sombra de contacto en el ripio
        ctx.fillStyle = 'rgba(12, 10, 8, 0.36)';
        ctx.beginPath();
        ctx.ellipse(cx, baseY - 1, shedW * 0.54, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Mástil en el techo a dos aguas para la bandera roja y negra de la FORA/Sociedad Obrera
        const mastX = cx + 78;
        const mastBaseY = wallTop - 10;
        const mastTopY = peakY - 38;
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(mastX, mastBaseY);
        ctx.lineTo(mastX, mastTopY);
        ctx.stroke();
        ctx.strokeStyle = '#5c432b';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(mastX, mastBaseY);
        ctx.lineTo(mastX, mastTopY);
        ctx.stroke();

        if (signed) {
          const wave = Math.sin(this.worldTime * 5.2 + inter.x * 0.01) * (3 + this.windStrength * 4.5);
          const dir = this.windDir;
          const fx = mastX;
          const fy = mastTopY + 2;
          ctx.strokeStyle = '#120e0b';
          ctx.lineWidth = 1.4;
          ctx.fillStyle = '#c82828';
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.quadraticCurveTo(fx + dir * 20, fy + wave, fx + dir * 40, fy + 2 - wave);
          ctx.lineTo(fx + dir * 37, fy + 24 - wave);
          ctx.lineTo(fx, fy + 24);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#181412';
          ctx.beginPath();
          ctx.moveTo(fx, fy + 24);
          ctx.lineTo(fx + dir * 40, fy + 2 - wave);
          ctx.lineTo(fx + dir * 37, fy + 24 - wave);
          ctx.closePath();
          ctx.fill();
        }

        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.7;

        // Fachada opaca de chapa acanalada gris-azulada/oxidada (incluye tímpano triangular a dos aguas)
        ctx.fillStyle = '#404a52';
        ctx.beginPath();
        ctx.moveTo(bx, baseY);
        ctx.lineTo(bx, wallTop);
        ctx.lineTo(cx, peakY);
        ctx.lineTo(bx + shedW, wallTop);
        ctx.lineTo(bx + shedW, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Acanalado vertical de chapa y manchas sutiles de óxido patagónico
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(bx + 1, baseY - 1);
        ctx.lineTo(bx + 1, wallTop);
        ctx.lineTo(cx, peakY + 1);
        ctx.lineTo(bx + shedW - 1, wallTop);
        ctx.lineTo(bx + shedW - 1, baseY - 1);
        ctx.closePath();
        ctx.clip();

        // Planchas con sutil variación de tono y óxido
        ctx.fillStyle = 'rgba(104, 70, 44, 0.24)';
        ctx.fillRect(bx + 14, wallTop + 26, 38, 66);
        ctx.fillRect(bx + shedW - 62, wallTop + 14, 46, 78);
        ctx.fillStyle = 'rgba(26, 31, 36, 0.22)';
        ctx.fillRect(bx, wallTop, shedW, 12);

        for (let rx = bx + 6; rx < bx + shedW; rx += 7) {
          ctx.strokeStyle = rx % 14 === 0 ? 'rgba(18, 22, 26, 0.42)' : 'rgba(155, 168, 178, 0.14)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(rx, peakY);
          ctx.lineTo(rx, baseY);
          ctx.stroke();
        }
        ctx.restore();

        // Zócalo bajo de madera y piedra apoyado en la tierra
        ctx.fillStyle = '#332820';
        ctx.fillRect(bx - 3, baseY - 7, shedW + 6, 7);
        ctx.strokeRect(bx - 3, baseY - 7, shedW + 6, 7);

        // Postes esquineros y vigas de madera gastada
        ctx.fillStyle = '#473422';
        ctx.fillRect(bx, wallTop, 8, wallH - 7);
        ctx.strokeRect(bx, wallTop, 8, wallH - 7);
        ctx.fillRect(bx + shedW - 8, wallTop, 8, wallH - 7);
        ctx.strokeRect(bx + shedW - 8, wallTop, 8, wallH - 7);
        ctx.fillRect(bx, wallTop, shedW, 6);
        ctx.strokeRect(bx, wallTop, shedW, 6);

        // Ventanas laterales rústicas con leve brillo cálido interior
        const drawShedWindow = (wx: number, wy: number) => {
          ctx.fillStyle = signed ? 'rgba(240, 186, 92, 0.56)' : 'rgba(222, 168, 82, 0.34)';
          ctx.fillRect(wx, wy, 30, 22);
          ctx.strokeStyle = '#14100d';
          ctx.lineWidth = 1.4;
          ctx.strokeRect(wx, wy, 30, 22);
          ctx.strokeStyle = '#3b2b1d';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(wx + 15, wy);
          ctx.lineTo(wx + 15, wy + 22);
          ctx.moveTo(wx, wy + 11);
          ctx.lineTo(wx + 30, wy + 11);
          ctx.stroke();
          ctx.strokeStyle = '#120e0b';
          ctx.lineWidth = 1.4;
          ctx.fillStyle = '#473422';
          ctx.fillRect(wx - 2, wy + 22, 34, 4);
          ctx.strokeRect(wx - 2, wy + 22, 34, 4);
        };
        drawShedWindow(bx + 24, wallTop + 26);
        drawShedWindow(bx + shedW - 54, wallTop + 26);

        // Portón corredizo abierto al centro con luz cálida y fardos de lana adentro
        const doorW = 72;
        const doorH = 66;
        const doorX = cx - doorW / 2;
        const doorY = baseY - doorH;

        // Interior cálido del galpón
        ctx.fillStyle = '#241b13';
        ctx.fillRect(doorX, doorY, doorW, doorH);
        const warmGlow = ctx.createRadialGradient(cx, doorY + 18, 6, cx, doorY + 36, 54);
        warmGlow.addColorStop(0, signed ? 'rgba(246, 190, 92, 0.52)' : 'rgba(235, 172, 76, 0.38)');
        warmGlow.addColorStop(1, 'rgba(36, 27, 19, 0)');
        ctx.fillStyle = warmGlow;
        ctx.fillRect(doorX, doorY, doorW, doorH);

        // Farol interior colgante
        ctx.fillStyle = '#f5cb6e';
        ctx.beginPath();
        ctx.arc(cx, doorY + 12, 3.2, 0, Math.PI * 2);
        ctx.fill();

        // Fardos de lana apilados dentro del portón
        this.drawEditorialBale(ctx, doorX + 6, baseY - 19, 28, 18, { tone: 2, compact: true });
        this.drawEditorialBale(ctx, doorX + 36, baseY - 19, 30, 18, { tone: 1, compact: true });
        this.drawEditorialBale(ctx, doorX + 12, baseY - 35, 28, 16, { tone: 0, compact: true });
        this.drawEditorialBale(ctx, doorX + 41, baseY - 33, 24, 14, { tone: 2, compact: true });

        // Marco del portón y hoja corrediza desplazada a la izquierda
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(doorX, doorY, doorW, doorH);
        ctx.fillStyle = '#3c2b1c';
        ctx.fillRect(doorX - 24, doorY + 1, 24, doorH - 2);
        ctx.strokeRect(doorX - 24, doorY + 1, 24, doorH - 2);
        // Riel superior metálico
        ctx.fillStyle = '#20252b';
        ctx.fillRect(doorX - 28, doorY - 4, doorW + 34, 4);

        // Techo a dos aguas de chapa gruesa con alero saliente y borde oxidado
        ctx.fillStyle = '#2c333b';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(bx - 12, wallTop + 5);
        ctx.lineTo(cx, peakY - 7);
        ctx.lineTo(bx + shedW + 12, wallTop + 5);
        ctx.lineTo(bx + shedW + 8, wallTop + 11);
        ctx.lineTo(cx, peakY);
        ctx.lineTo(bx - 8, wallTop + 11);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Cumbrera oxidada sutil
        ctx.fillStyle = '#6b4b32';
        ctx.fillRect(cx - 10, peakY - 8, 20, 4);
        ctx.strokeRect(cx - 10, peakY - 8, 20, 4);

        // Cartel de madera en el dintel con el nombre de la estancia
        const signW = 148;
        const signH = 19;
        const signY = wallTop + 4;
        ctx.fillStyle = signed ? '#1b2c20' : '#2a1f16';
        ctx.strokeStyle = signed ? '#78b889' : '#d6a452';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(cx - signW / 2, signY, signW, signH, 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = signed ? '#c4f4d0' : '#f4e4c8';
        ctx.font = '700 8.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(signed ? `✓ ${estanciaName}` : estanciaName, cx, signY + 13);

        // 4 peones rurales / esquiladores reunidos frente al galpón (drawRotoscopedHuman sin modificar)
        const workerSpecs: Array<{
          dx: number;
          dir: 1 | -1;
          coat: string;
          highlight: string;
          trousers: string;
          hat: string;
          hatStyle: 'cap' | 'bowler';
          scarf: string | null;
          phase: number;
        }> = [
          {
            dx: -92,
            dir: 1,
            coat: '#4d4337',
            highlight: '#635647',
            trousers: '#26211c',
            hat: '#2f2720',
            hatStyle: 'cap',
            scarf: signed ? '#b42824' : '#7c6c58',
            phase: 0.4,
          },
          {
            dx: -58,
            dir: signed ? 1 : -1,
            coat: '#3b4346',
            highlight: '#505a5e',
            trousers: '#222426',
            hat: '#24211e',
            hatStyle: 'bowler',
            scarf: '#9e2a25',
            phase: 1.7,
          },
          {
            dx: 60,
            dir: signed ? -1 : 1,
            coat: '#594534',
            highlight: '#705843',
            trousers: '#28211b',
            hat: '#322921',
            hatStyle: 'cap',
            scarf: signed ? '#c82828' : null,
            phase: 2.9,
          },
          {
            dx: 94,
            dir: -1,
            coat: '#423c35',
            highlight: '#575047',
            trousers: '#211d19',
            hat: '#2c251f',
            hatStyle: 'cap',
            scarf: signed ? '#9e2a25' : '#6c6254',
            phase: 4.1,
          },
        ];

        for (let i = 0; i < workerSpecs.length; i++) {
          const w = workerSpecs[i];
          const pose = this.computePose({
            mode: 'idle',
            phase: this.worldTime * (signed ? 4.4 : 1.7) + w.phase,
          });
          if (signed) {
            // Celebran levantando el brazo tras firmar el vale de la Sociedad Obrera
            pose.frontShoulder = -2.42 + Math.sin(this.worldTime * 6.5 + i * 1.4) * 0.2;
            pose.frontElbow = -0.28;
            pose.backShoulder = -0.35 + Math.cos(this.worldTime * 5 + i) * 0.1;
            pose.headTilt = -0.1;
            pose.hipDrop = -Math.abs(Math.sin(this.worldTime * 5.2 + i * 1.1)) * 1.8;
          } else {
            // Esperan atentos / conversando frente al galpón
            pose.headTilt = Math.sin(this.worldTime * 1.4 + w.phase) * 0.06;
            if (i === 0 || i === 2) {
              pose.frontShoulder = -0.32 + Math.sin(this.worldTime * 2.1 + w.phase) * 0.1;
              pose.frontElbow = -0.65;
            }
          }
          this.drawRotoscopedHuman(ctx, cx + w.dx, baseY, w.dir, pose, {
            coat: w.coat,
            coatHighlight: w.highlight,
            trousers: w.trousers,
            hat: w.hat,
            hatStyle: w.hatStyle,
            scarf: w.scarf,
            rimColor: signed ? 'rgba(120, 184, 137, 0.32)' : 'rgba(232, 188, 120, 0.20)',
          });
        }

        // Mesa rural de firma de vales integrada frente al portón abierto
        const tableY = baseY - 28;
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        ctx.fillStyle = '#3b291b';
        ctx.fillRect(inter.x + 6, tableY + 6, 6, 22);
        ctx.strokeRect(inter.x + 6, tableY + 6, 6, 22);
        ctx.fillRect(inter.x + inter.w - 12, tableY + 6, 6, 22);
        ctx.strokeRect(inter.x + inter.w - 12, tableY + 6, 6, 22);
        ctx.fillStyle = '#5e432c';
        ctx.fillRect(inter.x + 1, tableY, inter.w - 2, 7);
        ctx.strokeRect(inter.x + 1, tableY, inter.w - 2, 7);

        // Libro de actas / vales y tintero sobre la mesa
        ctx.fillStyle = '#f2e8d2';
        ctx.fillRect(inter.x + 12, tableY - 6, 24, 6);
        ctx.strokeRect(inter.x + 12, tableY - 6, 24, 6);
        ctx.fillStyle = signed ? '#3e8c58' : '#b42824';
        ctx.fillRect(inter.x + 15, tableY - 4, 12, 2);
        ctx.fillStyle = '#1f2329';
        ctx.fillRect(inter.x + 40, tableY - 7, 6, 7);
        ctx.strokeRect(inter.x + 40, tableY - 7, 6, 7);

        if (!signed) {
          this.drawFloatingBeacon(ctx, cx, peakY - 20, '#e09f3e');
        }
      } else if (inter.kind === 'horse_trough') {
        if (!this.activeTroughIds.has(inter.id)) {
          ctx.restore();
          continue;
        }
        const baseY = inter.y + inter.h;
        const cx = inter.x + inter.w / 2;
        const cooling = (this.horse?.troughCooldowns[inter.id] ?? 0) > 0;

        if (this.act.id === 4) {
          // Vertiente cordillerana de deshielo entre piedras grises y coirón
          ctx.fillStyle = 'rgba(12, 14, 16, 0.25)';
          ctx.beginPath();
          ctx.ellipse(cx, baseY - 1, inter.w * 0.62, 5, 0, 0, Math.PI * 2);
          ctx.fill();

          // Espejo de agua fría de deshielo
          ctx.fillStyle = cooling ? '#4f6b7a' : '#659cb8';
          ctx.strokeStyle = '#120e0b';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(cx, baseY - 4, inter.w * 0.52, 7.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Brillo del agua
          ctx.fillStyle = 'rgba(235, 244, 248, 0.55)';
          const shimmer = Math.sin(this.worldTime * 3.4 + inter.x) * 6;
          ctx.fillRect(cx - 10 + shimmer, baseY - 6, 14, 1.8);

          // Piedras cordilleranas rodeando la vertiente
          const rocks: Array<[number, number, number, number]> = [
            [inter.x - 4, baseY - 7, 11, 7],
            [inter.x + 9, baseY - 11, 8, 6],
            [inter.x + inter.w - 10, baseY - 9, 10, 7],
            [inter.x + inter.w + 3, baseY - 6, 8, 5],
          ];
          for (const [rx, ry, rw, rh] of rocks) {
            ctx.fillStyle = '#5c5b57';
            ctx.beginPath();
            ctx.ellipse(rx, ry, rw, rh, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        } else {
          // Aguada / bebedero rural de madera y chapa para descansar el caballo en la estepa
          ctx.fillStyle = 'rgba(12, 10, 8, 0.28)';
          ctx.beginPath();
          ctx.ellipse(cx, baseY - 1, inter.w * 0.56, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();

          // Pequeño caño/bomba de molino rural a la izquierda
          ctx.strokeStyle = '#120e0b';
          ctx.lineWidth = 1.5;
          ctx.fillStyle = '#3d464d';
          ctx.fillRect(inter.x - 4, baseY - 46, 6, 46);
          ctx.strokeRect(inter.x - 4, baseY - 46, 6, 46);
          ctx.fillRect(inter.x + 1, baseY - 38, 12, 4);
          ctx.strokeRect(inter.x + 1, baseY - 38, 12, 4);
          // Goteo sutil de agua
          const dropY = baseY - 34 + ((this.worldTime * 36) % 14);
          ctx.fillStyle = 'rgba(142, 202, 230, 0.72)';
          ctx.fillRect(inter.x + 11, dropY, 2, 4);

          // Fardo chico de pasto seco al costado derecho
          ctx.fillStyle = '#9a8452';
          ctx.fillRect(inter.x + inter.w - 10, baseY - 17, 22, 17);
          ctx.strokeRect(inter.x + inter.w - 10, baseY - 17, 22, 17);
          ctx.strokeStyle = '#4a3820';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(inter.x + inter.w - 3, baseY - 17);
          ctx.lineTo(inter.x + inter.w - 3, baseY);
          ctx.moveTo(inter.x + inter.w + 5, baseY - 17);
          ctx.lineTo(inter.x + inter.w + 5, baseY);
          ctx.stroke();

          // Batea de madera con sunchos de hierro y agua brillante
          const tx = inter.x + 4;
          const tw = inter.w - 14;
          const ty = baseY - 22;
          ctx.strokeStyle = '#120e0b';
          ctx.lineWidth = 1.5;
          ctx.fillStyle = '#4e3824';
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(tx + tw, ty);
          ctx.lineTo(tx + tw - 4, baseY);
          ctx.lineTo(tx + 4, baseY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Sunchos de hierro
          ctx.fillStyle = '#252a30';
          ctx.fillRect(tx + 2, ty + 6, tw - 4, 2.5);
          ctx.fillRect(tx + 3, ty + 14, tw - 6, 2.5);
          // Superficie de agua con reflejo del cielo
          ctx.fillStyle = cooling ? '#527080' : '#6ca6c1';
          ctx.fillRect(tx + 3, ty - 2, tw - 6, 4);
          ctx.fillStyle = 'rgba(244, 232, 206, 0.45)';
          const shimmer = Math.sin(this.worldTime * 3.2 + inter.x) * 4;
          ctx.fillRect(tx + tw * 0.35 + shimmer, ty - 1, 10, 1.5);
        }
      } else if (inter.kind === 'printing_press') {
        // Local austral de la "SOCIEDAD OBRERA · FORA" (galpón de madera y chapa acanalada)
        const running = this.activatedIds.has(inter.id);
        const groundY = inter.y + inter.h;
        const cx = inter.x + inter.w / 2;
        const shopW = 216;
        const shopH = 166;
        const sx = cx - shopW / 2;
        const sy = groundY - shopH;

        ctx.strokeStyle = '#14100d';
        ctx.lineWidth = 1.6;

        // Mástil con bandera roja de la FORA ondeando junto al galpón
        const poleX = sx - 10;
        ctx.fillStyle = '#2d2219';
        ctx.fillRect(poleX, sy - 38, 4, shopH + 38);
        ctx.strokeRect(poleX, sy - 38, 4, shopH + 38);
        const flagWave = Math.sin(this.worldTime * 5.8) * 3.5;
        ctx.fillStyle = '#b82222';
        ctx.beginPath();
        ctx.moveTo(poleX + 4, sy - 36);
        ctx.lineTo(poleX + 42, sy - 31 + flagWave);
        ctx.lineTo(poleX + 38, sy - 14 + flagWave);
        ctx.lineTo(poleX + 4, sy - 16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Chimenea de la estufa salamandra saliendo del techo de chapa
        ctx.fillStyle = '#23282d';
        ctx.fillRect(sx + shopW - 38, sy - 22, 10, 32);
        ctx.strokeRect(sx + shopW - 38, sy - 22, 10, 32);

        // Estructura de chapa acanalada galvanizada
        ctx.fillStyle = '#384148';
        ctx.fillRect(sx, sy + 18, shopW, shopH - 18);
        ctx.strokeRect(sx, sy + 18, shopW, shopH - 18);
        ctx.strokeStyle = 'rgba(205, 215, 222, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let rx = sx + 8; rx < sx + shopW; rx += 8) {
          ctx.moveTo(rx, sy + 19);
          ctx.lineTo(rx, groundY - 1);
        }
        ctx.stroke();

        // Techo a dos aguas de chapa acanalada oxidada (ocre-pizarra)
        ctx.fillStyle = '#5a4533';
        ctx.strokeStyle = '#14100d';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx - 10, sy + 20);
        ctx.lineTo(cx, sy - 14);
        ctx.lineTo(sx + shopW + 10, sy + 20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Interior abierto de madera iluminado por lámpara de querosén y estufa
        const bayX = sx + 14;
        const bayY = sy + 52;
        const bayW = shopW - 28;
        const bayH = groundY - bayY;
        const warmGlow = ctx.createLinearGradient(bayX, bayY, bayX, groundY);
        warmGlow.addColorStop(0, running ? '#573620' : '#3e291c');
        warmGlow.addColorStop(1, '#211610');
        ctx.fillStyle = warmGlow;
        ctx.fillRect(bayX, bayY, bayW, bayH);
        ctx.strokeRect(bayX, bayY, bayW, bayH);

        // Farol colgante interior
        const lampX = cx - 22;
        const lampY = bayY + 14;
        const lGlow = ctx.createRadialGradient(lampX, lampY, 3, lampX, lampY, 58);
        lGlow.addColorStop(0, running ? 'rgba(248, 198, 104, 0.58)' : 'rgba(232, 168, 72, 0.38)');
        lGlow.addColorStop(1, 'rgba(232, 168, 72, 0)');
        ctx.fillStyle = lGlow;
        ctx.beginPath();
        ctx.arc(lampX, lampY, 58, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffd584';
        ctx.beginPath();
        ctx.arc(lampX, lampY, 4, 0, Math.PI * 2);
        ctx.fill();

        // Cartel visible en la fachada: "SOCIEDAD OBRERA · FORA"
        ctx.fillStyle = '#1b1512';
        ctx.fillRect(sx + 8, sy + 22, shopW - 16, 25);
        ctx.strokeStyle = '#e09f3e';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(sx + 8, sy + 22, shopW - 16, 25);
        ctx.fillStyle = '#c82828';
        ctx.fillRect(sx + 10, sy + 24, shopW - 20, 3.5);
        ctx.fillStyle = '#f5ece0';
        ctx.font = '700 8.2px "Fraunces", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('SOCIEDAD OBRERA · FORA', cx, sy + 36);
        ctx.fillStyle = '#e09f3e';
        ctx.font = '700 6.2px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('RÍO GALLEGOS · PLIEGO DE CONDICIONES', cx, sy + 44);

        // Prensa manual / imprenta del pliego en el ala izquierda
        const pressX = bayX + 12;
        const pressY = groundY - 64;
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        ctx.fillStyle = '#262c32';
        ctx.fillRect(pressX, pressY + 16, 62, 48);
        ctx.strokeRect(pressX, pressY + 16, 62, 48);
        ctx.fillStyle = '#3c444d';
        ctx.fillRect(pressX + 8, pressY + 6, 38, 11);
        ctx.strokeRect(pressX + 8, pressY + 6, 38, 11);
        ctx.fillStyle = '#f2e6cf';
        ctx.fillRect(pressX + 11, pressY + 1, 25, 9);
        ctx.strokeRect(pressX + 11, pressY + 1, 25, 9);
        ctx.fillStyle = '#c82828';
        ctx.fillRect(pressX + 13, pressY + 3, 21, 2.8);

        // Volante de la prensa
        const wheelCx = pressX + 50;
        const wheelCy = pressY + 32;
        const wheelAngle = running ? this.worldTime * 8.5 : 0.4;
        ctx.save();
        ctx.translate(wheelCx, wheelCy);
        ctx.rotate(wheelAngle);
        ctx.strokeStyle = running ? '#e09f3e' : '#8b97a5';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, 13, 0, Math.PI * 2);
        ctx.stroke();
        for (let s = 0; s < 3; s++) {
          const a = (s * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(-Math.cos(a) * 12, -Math.sin(a) * 12);
          ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
          ctx.stroke();
        }
        ctx.restore();

        // Mesa de madera con pilas del Pliego de Condiciones
        const tableX = pressX + 70;
        ctx.fillStyle = '#4e3524';
        ctx.fillRect(tableX, groundY - 26, 46, 26);
        ctx.strokeRect(tableX, groundY - 26, 46, 26);
        ctx.fillStyle = '#f2e6cf';
        ctx.fillRect(tableX + 6, groundY - 38, 32, 12);
        ctx.strokeRect(tableX + 6, groundY - 38, 32, 12);
        ctx.fillStyle = '#b82424';
        ctx.fillRect(tableX + 9, groundY - 35, 26, 3);

        // Estufa salamandra encendida al fondo a la derecha
        const stoveX = bayX + bayW - 44;
        ctx.fillStyle = '#1f2327';
        ctx.fillRect(stoveX, groundY - 40, 18, 40);
        ctx.strokeRect(stoveX, groundY - 40, 18, 40);
        ctx.fillRect(stoveX + 6, bayY, 5, bayH - 40);
        const emberPulse = 0.72 + Math.sin(this.worldTime * 9) * 0.25;
        ctx.fillStyle = `rgba(236, 132, 42, ${emberPulse})`;
        ctx.fillRect(stoveX + 4, groundY - 28, 10, 8);

        // Delegado obrero junto a la mesa recibiendo a Antonio Soto
        const typoPose = this.computePose({
          mode: 'idle',
          phase: this.worldTime * 2.3,
        });
        this.drawRotoscopedHuman(ctx, bayX + bayW - 20, groundY, -1, typoPose, {
          coat: '#342c27',
          coatHighlight: '#54463d',
          trousers: '#161311',
          hat: '#1e1916',
          hatStyle: 'cap',
          scarf: '#c82828',
          rimColor: '#e09f3e',
        });

        if (!running) {
          this.drawFloatingBeacon(ctx, cx, sy - 20, '#e09f3e');
        }
      } else if (inter.kind === 'brazier') {
        ctx.fillStyle = '#2d333b';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.5;
        ctx.fillRect(inter.x + 8, inter.y + 20, 28, 30);
        ctx.strokeRect(inter.x + 8, inter.y + 20, 28, 30);
        const flicker = Math.sin(this.worldTime * 11 + inter.x) * 4;
        const glow = ctx.createRadialGradient(
          inter.x + 22,
          inter.y + 14,
          4,
          inter.x + 22,
          inter.y + 14,
          72 + flicker
        );
        glow.addColorStop(0, 'rgba(240, 140, 48, 0.72)');
        glow.addColorStop(1, 'rgba(240, 140, 48, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(inter.x + 22, inter.y + 14, 72, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f28c28';
        ctx.beginPath();
        ctx.moveTo(inter.x + 12, inter.y + 20);
        ctx.lineTo(inter.x + 22, inter.y + 2 + flicker * 0.4);
        ctx.lineTo(inter.x + 32, inter.y + 20);
        ctx.closePath();
        ctx.fill();
      } else if (inter.kind === 'exit_door') {
        if (inter.id === 'exit4_hito') {
          // Hito Fronterizo (ARGENTINA · CHILE) en piedra tallada y pirca andina
          const groundY = inter.y + inter.h;
          const cx = inter.x + inter.w / 2;
          const ink = '#120e0b';

          ctx.fillStyle = 'rgba(12, 14, 16, 0.36)';
          ctx.beginPath();
          ctx.ellipse(cx, groundY - 1, 56, 6, 0, 0, Math.PI * 2);
          ctx.fill();

          // Base de pirca / piedras cordilleranas
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.6;
          const cairnStones: Array<[number, number, number, number]> = [
            [cx - 24, groundY - 8, 16, 8],
            [cx + 22, groundY - 8, 15, 8],
            [cx, groundY - 10, 22, 10],
            [cx - 12, groundY - 20, 14, 7],
            [cx + 12, groundY - 20, 14, 7],
          ];
          for (const [rx, ry, rw, rh] of cairnStones) {
            ctx.fillStyle = '#5a5853';
            ctx.beginPath();
            ctx.ellipse(rx, ry, rw, rh, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }

          // Obelisco de piedra del hito fronterizo
          ctx.fillStyle = '#8b8882';
          ctx.beginPath();
          ctx.moveTo(cx - 17, groundY - 22);
          ctx.lineTo(cx - 12, inter.y + 18);
          ctx.lineTo(cx, inter.y + 4);
          ctx.lineTo(cx + 12, inter.y + 18);
          ctx.lineTo(cx + 17, groundY - 22);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Sombra de cara derecha en tinta y vetas de piedra tallada
          ctx.fillStyle = '#65625c';
          ctx.beginPath();
          ctx.moveTo(cx, inter.y + 4);
          ctx.lineTo(cx + 12, inter.y + 18);
          ctx.lineTo(cx + 17, groundY - 22);
          ctx.lineTo(cx, groundY - 22);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = 'rgba(18, 14, 11, 0.42)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx - 10, inter.y + 24);
          ctx.lineTo(cx + 9, inter.y + 24);
          ctx.moveTo(cx - 14, groundY - 36);
          ctx.lineTo(cx + 14, groundY - 36);
          ctx.stroke();

          // Placa de hierro forjado "HITO FRONTERIZO / ARGENTINA · CHILE"
          ctx.fillStyle = '#24292e';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.5;
          ctx.fillRect(cx - 40, inter.y + 34, 80, 26);
          ctx.strokeRect(cx - 40, inter.y + 34, 80, 26);
          ctx.fillStyle = '#8b939c';
          for (const [rx, ry] of [
            [cx - 37, inter.y + 37],
            [cx + 35, inter.y + 37],
            [cx - 37, inter.y + 56],
            [cx + 35, inter.y + 56],
          ]) {
            ctx.fillRect(rx, ry, 2, 2);
          }
          ctx.fillStyle = '#f2e6cf';
          ctx.font = '700 7.2px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('HITO FRONTERIZO', cx, inter.y + 45);
          ctx.fillStyle = '#e09f3e';
          ctx.font = '700 6.5px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('ARGENTINA  ·  CHILE', cx, inter.y + 55);

          this.drawFloatingBeacon(ctx, cx, inter.y - 12, '#e09f3e');
        } else if (inter.id === 'exit2') {
          // Campamento de cruce en la estepa rumbo a Estación Jaramillo (Acto II · Santa Cruz, 1921)
          const groundY = inter.y + inter.h;
          const cx = inter.x + inter.w / 2;
          const signed = this.getAct2EstanciasSigned();
          const ready = signed >= 3;

          ctx.strokeStyle = '#120e0b';
          ctx.lineWidth = 1.6;

          // Carpa/toldo bajo de campaña de lona gastada
          ctx.fillStyle = '#4a4236';
          ctx.beginPath();
          ctx.moveTo(inter.x + 4, groundY);
          ctx.lineTo(inter.x + 28, groundY - 58);
          ctx.lineTo(inter.x + 76, groundY - 58);
          ctx.lineTo(inter.x + 92, groundY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#28221b';
          ctx.beginPath();
          ctx.moveTo(inter.x + 34, groundY);
          ctx.lineTo(inter.x + 48, groundY - 40);
          ctx.lineTo(inter.x + 64, groundY);
          ctx.closePath();
          ctx.fill();

          // Fogón cálido junto al cruce
          const fx = inter.x + 20;
          const flick = Math.sin(this.worldTime * 11) * 2.5;
          const glow = ctx.createRadialGradient(fx, groundY - 12, 4, fx, groundY - 12, 48);
          glow.addColorStop(0, 'rgba(235, 148, 52, 0.36)');
          glow.addColorStop(1, 'rgba(235, 148, 52, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(fx, groundY - 12, 48, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#3b291a';
          ctx.fillRect(fx - 10, groundY - 5, 20, 5);
          ctx.fillStyle = '#e07a24';
          ctx.beginPath();
          ctx.moveTo(fx - 7, groundY - 4);
          ctx.lineTo(fx + flick * 0.4, groundY - 19 - flick * 0.5);
          ctx.lineTo(fx + 7, groundY - 4);
          ctx.closePath();
          ctx.fill();

          // Poste indicador de madera apuntando a la derecha ("JARAMILLO →")
          const postX = inter.x + inter.w - 22;
          ctx.fillStyle = '#3b2a1c';
          ctx.fillRect(postX - 4, groundY - 96, 8, 96);
          ctx.strokeRect(postX - 4, groundY - 96, 8, 96);

          // Flecha de madera
          ctx.fillStyle = '#5c432b';
          ctx.beginPath();
          ctx.moveTo(postX - 30, groundY - 82);
          ctx.lineTo(postX + 34, groundY - 82);
          ctx.lineTo(postX + 46, groundY - 72);
          ctx.lineTo(postX + 34, groundY - 62);
          ctx.lineTo(postX - 30, groundY - 62);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#f2e6cf';
          ctx.font = '700 8px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('JARAMILLO →', postX + 4, groundY - 69);

          // Bandera roja y negra cuando las 3 estancias están adheridas
          if (ready) {
            const wave = Math.sin(this.worldTime * 5) * (3 + this.windStrength * 3.5);
            ctx.fillStyle = '#c82828';
            ctx.beginPath();
            ctx.moveTo(postX, groundY - 96);
            ctx.quadraticCurveTo(postX - 18, groundY - 96 + wave, postX - 36, groundY - 94 - wave);
            ctx.lineTo(postX - 34, groundY - 76 - wave);
            ctx.lineTo(postX, groundY - 76);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#181412';
            ctx.beginPath();
            ctx.moveTo(postX, groundY - 76);
            ctx.lineTo(postX - 36, groundY - 94 - wave);
            ctx.lineTo(postX - 34, groundY - 76 - wave);
            ctx.closePath();
            ctx.fill();
          }

          // Etiqueta discreta de estado
          ctx.fillStyle = ready ? '#1b2c20' : '#261e17';
          ctx.strokeStyle = ready ? '#78b889' : '#9c8a78';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(cx - 46, groundY - 114, 92, 16, 3);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = ready ? '#b8f0c6' : '#e0d2bc';
          ctx.font = '700 7.5px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(
            ready ? 'COLUMNA LISTA (3/3)' : `ESTANCIAS ${signed}/3`,
            cx,
            groundY - 103
          );

          this.drawFloatingBeacon(ctx, cx, groundY - 126, ready ? '#78b889' : '#9c8a78');
        } else if (inter.id === 'exit3') {
          // Estación Jaramillo (22 de diciembre de 1921): edificio ferroviario patagónico en tinta editorial con galería, techado a dos aguas y cartel enmarcado
          const groundY = inter.y + inter.h;
          const cx = inter.x + inter.w / 2;
          const ink = '#120e0b';

          ctx.fillStyle = 'rgba(12, 10, 8, 0.38)';
          ctx.fillRect(inter.x - 14, groundY - 4, inter.w + 28, 6);

          // Chimenea de ladrillo y hierro sobre el ala derecha
          ctx.fillStyle = '#4e3c30';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.4;
          ctx.fillRect(inter.x + inter.w - 64, inter.y - 6, 16, 26);
          ctx.strokeRect(inter.x + inter.w - 64, inter.y - 6, 16, 26);
          ctx.fillStyle = '#2c221b';
          ctx.fillRect(inter.x + inter.w - 67, inter.y - 9, 22, 4);
          ctx.strokeRect(inter.x + inter.w - 67, inter.y - 9, 22, 4);

          // Cuerpo de madera y chapa vertical acanalada
          const jWall = ctx.createLinearGradient(0, inter.y + 24, 0, groundY);
          jWall.addColorStop(0, '#4e4439');
          jWall.addColorStop(0.55, '#3b3329');
          jWall.addColorStop(1, '#2b241d');
          ctx.fillStyle = jWall;
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.7;
          ctx.fillRect(inter.x + 12, inter.y + 24, inter.w - 24, inter.h - 34);
          ctx.strokeRect(inter.x + 12, inter.y + 24, inter.w - 24, inter.h - 34);

          ctx.strokeStyle = 'rgba(20, 16, 12, 0.42)';
          ctx.lineWidth = 1;
          for (let vx = inter.x + 22; vx < inter.x + inter.w - 14; vx += 10) {
            ctx.beginPath();
            ctx.moveTo(vx, inter.y + 26);
            ctx.lineTo(vx, groundY - 12);
            ctx.stroke();
          }

          // Techo a dos aguas de chapa acanalada con cenefas y óxido
          const jRoof = ctx.createLinearGradient(0, inter.y, 0, inter.y + 28);
          jRoof.addColorStop(0, '#72808a');
          jRoof.addColorStop(1, '#414b53');
          ctx.fillStyle = jRoof;
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.7;
          ctx.beginPath();
          ctx.moveTo(inter.x - 6, inter.y + 28);
          ctx.lineTo(cx, inter.y);
          ctx.lineTo(inter.x + inter.w + 6, inter.y + 28);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#6f4b34';
          ctx.fillRect(inter.x + 48, inter.y + 18, 42, 6);
          ctx.strokeStyle = 'rgba(22, 26, 30, 0.48)';
          ctx.lineWidth = 1;
          for (let rx = inter.x + 18; rx < inter.x + inter.w - 14; rx += 14) {
            ctx.beginPath();
            ctx.moveTo(rx, inter.y + 26);
            ctx.lineTo(cx + (rx - cx) * 0.45, inter.y + 10);
            ctx.stroke();
          }

          // Puerta doble central y ventanas repartidas con suave resplandor cálido interior
          ctx.fillStyle = '#1b1510';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.5;
          ctx.fillRect(cx - 21, groundY - 76, 42, 64);
          ctx.strokeRect(cx - 21, groundY - 76, 42, 64);
          ctx.strokeStyle = '#473628';
          ctx.beginPath();
          ctx.moveTo(cx, groundY - 75);
          ctx.lineTo(cx, groundY - 13);
          ctx.stroke();

          for (const wx of [inter.x + 34, inter.x + inter.w - 78]) {
            const wy = groundY - 66;
            ctx.fillStyle = '#241d17';
            ctx.fillRect(wx, wy, 44, 30);
            const winGlow = ctx.createRadialGradient(wx + 22, wy + 15, 2, wx + 22, wy + 15, 26);
            winGlow.addColorStop(0, 'rgba(228, 174, 88, 0.60)');
            winGlow.addColorStop(1, 'rgba(130, 86, 38, 0.16)');
            ctx.fillStyle = winGlow;
            ctx.fillRect(wx + 2, wy + 2, 40, 26);
            ctx.strokeStyle = '#5c4632';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(wx + 22, wy);
            ctx.lineTo(wx + 22, wy + 30);
            ctx.moveTo(wx, wy + 15);
            ctx.lineTo(wx + 44, wy + 15);
            ctx.stroke();
            ctx.strokeStyle = ink;
            ctx.lineWidth = 1.5;
            ctx.strokeRect(wx, wy, 44, 30);
          }

          // Postes frontales de la galería y ménsulas de madera
          for (const gpx of [inter.x + 10, cx - 34, cx + 28, inter.x + inter.w - 16]) {
            ctx.fillStyle = '#5a432f';
            ctx.fillRect(gpx, inter.y + 28, 6, inter.h - 40);
            ctx.strokeStyle = ink;
            ctx.lineWidth = 1.3;
            ctx.strokeRect(gpx, inter.y + 28, 6, inter.h - 40);
            ctx.strokeStyle = '#463424';
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            ctx.moveTo(gpx + 3, inter.y + 42);
            ctx.lineTo(gpx + (gpx < cx ? 14 : -11), inter.y + 29);
            ctx.stroke();
          }

          // Andén de durmientes de quebracho
          ctx.fillStyle = '#58422f';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.5;
          ctx.fillRect(inter.x - 14, groundY - 12, inter.w + 28, 12);
          ctx.strokeRect(inter.x - 14, groundY - 12, inter.w + 28, 12);
          ctx.strokeStyle = '#2d2117';
          ctx.lineWidth = 1.1;
          for (let dx = inter.x; dx < inter.x + inter.w; dx += 18) {
            ctx.beginPath();
            ctx.moveTo(dx, groundY - 12);
            ctx.lineTo(dx, groundY);
            ctx.stroke();
          }

          // Farol cálido colgante en la galería del andén
          ctx.fillStyle = '#25292e';
          ctx.fillRect(cx - 3, groundY - 90, 6, 8);
          const lampGlow = ctx.createRadialGradient(cx, groundY - 82, 2, cx, groundY - 82, 34);
          lampGlow.addColorStop(0, 'rgba(242, 192, 92, 0.72)');
          lampGlow.addColorStop(1, 'rgba(242, 192, 92, 0)');
          ctx.fillStyle = lampGlow;
          ctx.beginPath();
          ctx.arc(cx, groundY - 82, 34, 0, Math.PI * 2);
          ctx.fill();

          // Cartel ferroviario enmarcado "ESTACIÓN JARAMILLO"
          ctx.fillStyle = '#2d2219';
          ctx.fillRect(cx - 91, inter.y + 27, 182, 27);
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.5;
          ctx.strokeRect(cx - 91, inter.y + 27, 182, 27);
          ctx.fillStyle = '#e4d9c2';
          ctx.fillRect(cx - 88, inter.y + 30, 176, 21);
          ctx.strokeRect(cx - 88, inter.y + 30, 176, 21);
          ctx.fillStyle = '#18130f';
          ctx.font = '700 10.5px "Fraunces", Georgia, serif';
          ctx.textAlign = 'center';
          ctx.fillText('ESTACIÓN JARAMILLO', cx, inter.y + 44);

          this.drawFloatingBeacon(ctx, cx, inter.y - 14, '#e09f3e');
        } else if (inter.id === 'exit5_comision') {
          if (this.act5Wave < 4) {
            ctx.restore();
            continue;
          }
          // Comisión policial armada marchando ordenada desde la calle derecha al terminar la 3.ª tanda
          const groundY = inter.y + inter.h;
          const t = Math.max(0, Math.min(1, this.act5CommissionProgress));
          const easeT = 1 - Math.pow(1 - t, 2);
          const baseX = inter.x + (1 - easeT) * 460;
          const arrived = t >= 0.85;
          const ink = '#120e0b';

          // Farol fijo de la vereda en la esquina derecha
          const postX = inter.x + inter.w - 8;
          ctx.fillStyle = '#1c2026';
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.4;
          ctx.fillRect(postX - 3, groundY - 122, 6, 122);
          ctx.strokeRect(postX - 3, groundY - 122, 6, 122);
          const lampGlow = ctx.createRadialGradient(postX - 10, groundY - 118, 3, postX - 10, groundY - 118, 56);
          lampGlow.addColorStop(0, 'rgba(232, 178, 86, 0.56)');
          lampGlow.addColorStop(1, 'rgba(232, 178, 86, 0)');
          ctx.fillStyle = lampGlow;
          ctx.beginPath();
          ctx.arc(postX - 10, groundY - 118, 56, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffd584';
          ctx.beginPath();
          ctx.arc(postX - 10, groundY - 118, 4, 0, Math.PI * 2);
          ctx.fill();

          // Comisario al frente + 2 agentes armados bien espaciados (44 px entre sí, sin superponerse)
          const comPose = this.computePose({
            mode: t < 0.99 ? 'walk' : 'idle',
            phase: this.worldTime * (t < 0.99 ? 8 : 1.8),
          });
          this.drawRotoscopedHuman(ctx, baseX + 20, groundY, -1, comPose, {
            coat: '#1e2838',
            coatHighlight: '#324259',
            trousers: '#141924',
            hat: '#131821',
            hatStyle: 'kepi',
            scarf: null,
            rimColor: arrived ? '#e09f3e' : '#8d9ba8',
            brassButtons: true,
            mustache: true,
            baton: true,
          });
          for (const [idx, dx] of [64, 108].entries()) {
            const polPose = this.computePose({
              mode: t < 0.99 ? 'walk' : 'idle',
              phase: this.worldTime * (t < 0.99 ? 8 : 2.0) + idx * 1.3,
              aiming: arrived,
              aimAngle: -0.04,
            });
            this.drawRotoscopedHuman(ctx, baseX + dx, groundY, -1, polPose, {
              coat: '#1a2333',
              coatHighlight: '#2c3a52',
              trousers: '#121822',
              hat: '#11161f',
              hatStyle: 'kepi',
              scarf: null,
              rimColor: arrived ? '#e09f3e' : '#8d9ba8',
              rifle: true,
              aimAngle: -0.04,
            });
          }
          if (arrived) {
            this.drawFloatingBeacon(ctx, baseX + 20, groundY - 82, '#e09f3e');
          }
        } else if (inter.id === 'act6_fitzroy_target') {
          // Escena y silueta de Fitz Roy 2461 dibujadas en renderAct6FitzRoy
        } else {
          ctx.fillStyle = '#2c2018';
          ctx.fillRect(inter.x, inter.y, inter.w, inter.h);
          ctx.strokeStyle = '#e09f3e';
          ctx.lineWidth = 2;
          ctx.strokeRect(inter.x, inter.y, inter.w, inter.h);
          ctx.fillStyle = 'rgba(224, 159, 62, 0.45)';
          ctx.fillRect(inter.x + 10, inter.y + 16, 16, 28);
          this.drawFloatingBeacon(ctx, inter.x + inter.w / 2, inter.y - 12, '#e09f3e');
        }
      } else if (inter.kind === 'escape_boat') {
        const bob = Math.sin(this.worldTime * 2.4) * 4;
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.8;
        ctx.fillStyle = '#4a3322';
        ctx.beginPath();
        ctx.moveTo(inter.x, inter.y + 42 + bob);
        ctx.lineTo(inter.x + inter.w, inter.y + 42 + bob);
        ctx.lineTo(inter.x + inter.w - 18, inter.y + 68 + bob);
        ctx.lineTo(inter.x + 18, inter.y + 68 + bob);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const pose = this.computePose({ mode: 'idle', phase: this.worldTime * 2 });
        pose.frontShoulder = -1.2;
        pose.frontElbow = -0.35;
        this.drawRotoscopedHuman(ctx, inter.x + 34, inter.y + 42 + bob, 1, pose, {
          coat: '#263442',
          coatHighlight: '#3f5366',
          trousers: '#1a2028',
          hat: '#18212b',
          hatStyle: 'cap',
          scarf: null,
          rimColor: '#e8b964',
        });

        const lampGlow = ctx.createRadialGradient(
          inter.x + 48,
          inter.y + 20 + bob,
          2,
          inter.x + 48,
          inter.y + 20 + bob,
          44
        );
        lampGlow.addColorStop(0, 'rgba(232, 185, 100, 0.85)');
        lampGlow.addColorStop(1, 'rgba(232, 185, 100, 0)');
        ctx.fillStyle = lampGlow;
        ctx.beginPath();
        ctx.arc(inter.x + 48, inter.y + 20 + bob, 44, 0, Math.PI * 2);
        ctx.fill();
        this.drawFloatingBeacon(ctx, inter.x + inter.w / 2, inter.y - 10, '#e8b964');
      } else if (inter.kind === 'retreat_signal') {
        if (this.act3RetreatSignaled) {
          ctx.restore();
          continue;
        }
        const cx = inter.x + inter.w / 2;
        const baseY = inter.y + inter.h;
        const lookDir: 1 | -1 = this.px + PLAYER_W / 2 > cx ? 1 : -1;
        const pose = this.computePose({
          mode: this.act3MgCleared ? 'idle' : 'crouch',
          phase: this.worldTime * 1.9 + cx * 0.01,
        });
        this.drawRotoscopedHuman(ctx, cx, baseY, lookDir, pose, {
          coat: '#4f3f31',
          coatHighlight: '#6b5542',
          trousers: '#231c16',
          hat: '#1b1511',
          hatStyle: 'cap',
          scarf: '#b82924',
          rimColor: this.act3MgCleared ? '#e09f3e' : '#e0aa64',
        });
        if (this.act3MgCleared) {
          this.drawFloatingBeacon(ctx, cx, baseY - 64, '#e09f3e');
        }
      }
      ctx.restore();
    }

    if (this.act.id === 3) {
      // Mata natural de coirón al borde de la Zona 3 junto a la espera del compañero carrero
      ctx.save();
      const coironX = 5508;
      const coironW = 62;
      const coironH = 48;
      const coironBaseY = 600;
      ctx.fillStyle = 'rgba(18, 15, 11, 0.28)';
      ctx.beginPath();
      ctx.ellipse(coironX + coironW / 2, coironBaseY - 1, coironW * 0.44, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineCap = 'round';
      for (let i = 0; i < 12; i++) {
        const t = i / 11;
        const bx = coironX + 6 + t * (coironW - 12);
        const archH = Math.sin(t * Math.PI) * 0.45 + 0.55;
        const bh = coironH * archH * (0.85 + ((i * 5) % 4) * 0.05);
        const sway = Math.sin(this.worldTime * 3.1 + i * 0.7) * 3.5 - 4;
        ctx.strokeStyle = i % 3 === 0 ? '#6e5c3a' : i % 2 === 0 ? '#8c7549' : '#574a30';
        ctx.lineWidth = i % 2 === 0 ? 2.8 : 2.0;
        ctx.beginPath();
        ctx.moveTo(bx, coironBaseY);
        ctx.quadraticCurveTo(bx + sway * 0.5, coironBaseY - bh * 0.58, bx + sway, coironBaseY - bh);
        ctx.stroke();
      }
      ctx.restore();

      // Carreros resguardados agachados detrás del carro volcado (sh3_5) hasta que se despeje la vía
      if (!this.act3RetreatSignaled) {
        const sheltered = [
          { x: 2634, coat: '#4f3f31', dir: 1 as const },
          { x: 2678, coat: '#5a4938', dir: 1 as const },
        ];
        for (const sc of sheltered) {
          ctx.save();
          const pose = this.computePose({ mode: 'crouch', phase: this.worldTime * 1.8 + sc.x * 0.01 });
          this.drawRotoscopedHuman(ctx, sc.x, 600, sc.dir, pose, {
            coat: sc.coat,
            coatHighlight: '#6b5542',
            trousers: '#231c16',
            hat: '#1b1511',
            hatStyle: 'cap',
            scarf: '#b82924',
            rimColor: '#e0aa64',
          });
          ctx.restore();
        }
      }
      for (const r of this.act3RetreatRunners) {
        ctx.save();
        const pose = this.computePose({
          mode: r.crouchedInCover ? 'crouch' : 'run',
          phase: r.crouchedInCover ? this.worldTime * 1.7 + r.x * 0.01 : r.phase,
        });
        this.drawRotoscopedHuman(ctx, r.x, r.y, r.dir, pose, {
          coat: r.coat,
          coatHighlight: '#6b5542',
          trousers: '#231c16',
          hat: '#1b1511',
          hatStyle: 'cap',
          scarf: '#b82924',
          rimColor: '#78b889',
        });
        ctx.restore();
      }
    }
  }

  private drawFloatingBeacon(ctx: CanvasRenderingContext2D, x: number, y: number, color: string): void {
    const dy = Math.sin(this.worldTime * 4) * 3;
    ctx.fillStyle = color;
    ctx.strokeStyle = '#120e0b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y + dy + 8);
    ctx.lineTo(x - 6, y + dy);
    ctx.lineTo(x + 6, y + dy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  private renderCarriage(ctx: CanvasRenderingContext2D): void {
    if (!this.carriage) return;
    const c = this.carriage;
    if (this.carriageWindowState === 'waiting' && !c.hit) {
      if (this.hasBomb && this.px > 3450) {
        ctx.save();
        const cx = 4270;
        const cy = 505;
        ctx.fillStyle = 'rgba(18, 15, 13, 0.85)';
        ctx.strokeStyle = '#e09f3e';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(cx - 86, cy - 16, 172, 26, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f3ece2';
        ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`Paso del coche en ${Math.ceil(this.carriageWaitTimer)}s`, cx, cy + 1);
        ctx.restore();
      }
      return;
    }
    ctx.save();
    ctx.translate(c.x, c.y);

    ctx.strokeStyle = '#120e0b';
    ctx.lineWidth = 2;
    ctx.fillStyle = c.hit ? '#2b2421' : '#1b1d24';
    ctx.beginPath();
    ctx.moveTo(-48, -22);
    ctx.lineTo(-42, -62);
    ctx.quadraticCurveTo(0, -72, 42, -62);
    ctx.lineTo(48, -22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = c.hit ? '#1a1513' : 'rgba(232, 168, 72, 0.72)';
    ctx.fillRect(-30, -54, 24, 18);
    ctx.fillRect(6, -54, 24, 18);
    ctx.strokeStyle = '#8b6f47';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-30, -54, 24, 18);
    ctx.strokeRect(6, -54, 24, 18);

    ctx.fillStyle = '#25211e';
    ctx.fillRect(c.dir * 38 - 10, -56, 20, 14);
    ctx.strokeStyle = '#120e0b';
    ctx.strokeRect(c.dir * 38 - 10, -56, 20, 14);

    const wheelAngle = c.hit ? 0 : (c.x / 18) % (Math.PI * 2);
    [-30, 28].forEach((wx) => {
      ctx.save();
      ctx.translate(wx, -16);
      ctx.rotate(wheelAngle);
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#8b6f47';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      for (let s = 0; s < 4; s++) {
        const a = (s * Math.PI) / 4;
        ctx.moveTo(-Math.cos(a) * 14, -Math.sin(a) * 14);
        ctx.lineTo(Math.cos(a) * 14, Math.sin(a) * 14);
      }
      ctx.stroke();
      ctx.restore();
    });

    const hx = c.dir * 72;
    this.drawRotoscopedHorse(ctx, hx, 0, c.dir, c.hit ? 0 : c.x * 0.14, '#2f2219');

    if (this.hasBomb && !c.hit && Math.abs(this.px + PLAYER_W / 2 - c.x) < 245) {
      ctx.strokeStyle = '#c82828';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, -42, 28 + Math.sin(this.worldTime * 8) * 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  private renderCivilians(ctx: CanvasRenderingContext2D): void {
    if (this.civilians.length === 0) return;
    for (let idx = 0; idx < this.civilians.length; idx++) {
      const c = this.civilians[idx];
      if (c.x < this.camX - 120 || c.x > this.camX + this.getViewWidth() + 120) continue;
      ctx.save();
      ctx.globalAlpha = 0.88;
      const mode = c.crouching ? 'crouch' : c.moving ? (c.moveSpeed > 65 ? 'run' : 'walk') : 'idle';
      const pose = this.computePose({
        mode,
        phase: c.moving ? c.walkPhase : this.worldTime * 1.8 + idx * 0.9,
      });

      const style =
        c.kind === 'gentleman'
          ? {
              coat: '#262426',
              coatHighlight: '#3d393d',
              trousers: '#1a181a',
              hat: '#151315',
              hatStyle: (idx % 2 === 0 ? 'top_hat' : 'bowler') as 'top_hat' | 'bowler',
            }
          : c.kind === 'lady'
            ? {
                coat: '#4c383d',
                coatHighlight: '#6b5158',
                trousers: '#332529',
                hat: '#473136',
                hatStyle: 'cloche' as const,
              }
            : c.kind === 'newsboy'
              ? {
                  coat: '#4b3f31',
                  coatHighlight: '#695846',
                  trousers: '#2a221b',
                  hat: '#241e18',
                  hatStyle: 'cap' as const,
                }
              : {
                  coat: '#2d2824',
                  coatHighlight: '#47403a',
                  trousers: '#1c1815',
                  hat: '#1a1613',
                  hatStyle: 'top_hat' as const,
                };

      this.drawRotoscopedHuman(ctx, c.x, c.y, c.dir, pose, {
        ...style,
        scarf: null,
        rimColor: '#e6d3b3',
      });
      ctx.restore();
    }
  }

  private renderAllies(ctx: CanvasRenderingContext2D): void {
    const rim = '#e0aa64';
    const act5Coats = ['#342c3c', '#2c3838', '#422c26', '#2e3342'];
    const act5Highlights = ['#4e4259', '#425454', '#5c3f37', '#444c61'];
    for (let idx = 0; idx < this.allies.length; idx++) {
      const a = this.allies[idx];
      ctx.save();
      const mode = a.ducking
        ? 'crouch'
        : a.moving
          ? a.moveSpeed > 65
            ? 'run'
            : 'walk'
          : 'idle';
      const pose = this.computePose({
        mode,
        phase: a.moving ? a.walkPhase : this.worldTime * 2.3 + idx * 1.1,
        throwTimer: a.throwAnim,
        meleeTimer: a.meleeAnim,
        hasFlag: a.hasFlag,
      });

      const isAct5Woman = this.act.id === 5;
      const coat = isAct5Woman
        ? act5Coats[idx % act5Coats.length]
        : a.kind === 'prisoner'
          ? '#39414a'
          : a.kind === 'lookout'
            ? '#473a2c'
            : '#3b3026';

      this.drawRotoscopedHuman(ctx, a.x, a.y, a.dir, pose, {
        coat,
        coatHighlight: isAct5Woman ? act5Highlights[idx % act5Highlights.length] : '#5b4b3d',
        trousers: isAct5Woman ? '#1a1518' : '#211c18',
        hat: '#1e1915',
        hatStyle: isAct5Woman || a.kind === 'prisoner' ? 'none' : 'cap',
        hairBun: isAct5Woman,
        longSkirt: isAct5Woman,
        broom: isAct5Woman && a.rallied && a.throwAnim <= 0,
        broomSwing: isAct5Woman && a.meleeAnim > 0.05,
        scarf: isAct5Woman
          ? a.rallied
            ? '#c82828'
            : '#8b6f5c'
          : a.rallied && a.kind !== 'prisoner'
            ? '#c82828'
            : null,
        rimColor: rim,
      });

      if (isAct5Woman && a.meleeAnim > 0.06 && a.meleeAnim <= 0.24) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, (a.meleeAnim - 0.06) / 0.14);
        ctx.strokeStyle = this.act5DefenseMode === 'frontline' ? '#e09f3e' : '#f3ece2';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(
          a.x + a.dir * 18,
          a.y - 38,
          26,
          a.dir > 0 ? -0.85 : Math.PI - 0.85,
          a.dir > 0 ? 0.8 : Math.PI + 0.8
        );
        ctx.stroke();
        ctx.restore();
      }

      if (a.hasFlag) {
        const poleX = a.x + a.dir * 13;
        const poleTopY = a.y - 104;
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(poleX, a.y - 26);
        ctx.lineTo(poleX, poleTopY);
        ctx.stroke();

        const wave = Math.sin(this.worldTime * 6 + a.x * 0.05) * 5;
        const fDir = -a.dir;
        ctx.fillStyle = '#c82828';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(poleX, poleTopY);
        ctx.quadraticCurveTo(poleX + fDir * 18, poleTopY + wave, poleX + fDir * 38, poleTopY + 3 - wave);
        ctx.lineTo(poleX + fDir * 36, poleTopY + 24 - wave);
        ctx.quadraticCurveTo(poleX + fDir * 18, poleTopY + 21 + wave, poleX, poleTopY + 23);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#181412';
        ctx.beginPath();
        ctx.moveTo(poleX, poleTopY + 23);
        ctx.lineTo(poleX + fDir * 38, poleTopY + 3 - wave);
        ctx.lineTo(poleX + fDir * 36, poleTopY + 24 - wave);
        ctx.closePath();
        ctx.fill();
      }

      if (!a.rallied && !a.dispersing && !a.id.startsWith('w4_rez')) {
        ctx.fillStyle = '#e09f3e';
        ctx.font = '700 14px "Fraunces", serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', a.x, a.y - 74);
        if (isAct5Woman && a.displayName && Math.abs(this.px + PLAYER_W / 2 - a.x) < 280) {
          ctx.fillStyle = 'rgba(243, 236, 226, 0.9)';
          ctx.font = '600 9.5px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(a.displayName.split(' ')[0], a.x, a.y - 88);
        }
      }

      ctx.restore();
    }
  }

  private renderGuards(ctx: CanvasRenderingContext2D): void {
    const rim = '#d6a468';

    for (const g of this.guards) {
      ctx.save();
      if (g.fleeing) {
        if (g.fledOffscreen) {
          ctx.restore();
          continue;
        }
        const fleePose = this.computePose({
          mode: 'run',
          phase: g.walkPhase,
        });
        fleePose.headTilt = 0.22;
        fleePose.frontShoulder = -1.55;
        this.drawRotoscopedHuman(ctx, g.x, g.y, 1, fleePose, {
          coat: '#424737',
          coatHighlight: '#5b614b',
          trousers: '#2c3025',
          hat: '#353a2c',
          hatStyle: 'military_cap',
          scarf: null,
          rimColor: rim,
          brassButtons: true,
          baton: false,
          lantern: false,
          shield: false,
          rifle: false,
          coatFlow: 3.6,
        });
        ctx.restore();
        continue;
      }
      if (g.defeated) {
        ctx.globalAlpha = 0.72;
        ctx.fillStyle =
          g.kind === 'soldier' ? '#34392c' : g.kind === 'warden' ? '#243140' : '#1b2433';
        ctx.strokeStyle = '#100d0b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(g.x - 24, g.y - 12, 48, 12, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        continue;
      }

      const isPatrolling = !g.chasing && !g.alerted && g.stunTimer <= 0;
      const carryLantern =
        isPatrolling &&
        this.act.id !== 1 &&
        this.act.id !== 2 &&
        this.act.id !== 3 &&
        this.act.id !== 4 &&
        this.act.id !== 5 &&
        this.act.id !== 6 &&
        !g.offDuty &&
        g.kind !== 'liga';

      if (carryLantern) {
        const coneOriginX = g.x + g.dir * 16;
        const coneOriginY = g.y - 38;
        const coneGrad = ctx.createLinearGradient(
          coneOriginX,
          coneOriginY,
          g.x + g.dir * g.visionRange,
          coneOriginY
        );
        coneGrad.addColorStop(0, 'rgba(224, 159, 62, 0.32)');
        coneGrad.addColorStop(1, 'rgba(224, 159, 62, 0)');
        ctx.fillStyle = coneGrad;
        ctx.beginPath();
        ctx.moveTo(coneOriginX, coneOriginY);
        ctx.lineTo(g.x + g.dir * g.visionRange, g.y - 82);
        ctx.lineTo(g.x + g.dir * g.visionRange, g.y);
        ctx.closePath();
        ctx.fill();
      }

      const isAiming = g.aimTimer > 0 && g.stunTimer <= 0;
      const aimTargetX = isAiming && g.aimTimer <= 0.22 ? g.aimTargetX : this.px + PLAYER_W / 2;
      const aimTargetY =
        isAiming && g.aimTimer <= 0.22 ? g.aimTargetY : this.py + this.currentHeight() * 0.45;
      const aimMetrics = isAiming ? this.getGuardAimMetrics(g, aimTargetX, aimTargetY) : null;
      const mode =
        g.stunTimer > 0
          ? 'stun'
          : isAiming
            ? 'idle'
            : g.moving
              ? g.moveSpeed > 85
                ? 'run'
                : 'walk'
              : 'idle';
      const pose = this.computePose({
        mode,
        phase: g.moving ? g.walkPhase : this.worldTime * 2.1 + g.x * 0.01,
        carryingLantern: carryLantern && !isAiming,
        batonWindup: g.attackWindup,
        aiming: isAiming,
        aimAngle: aimMetrics?.pitch,
      });

      const isLiga = g.kind === 'liga';
      const isSoldier = g.kind === 'soldier';
      this.drawRotoscopedHuman(ctx, g.x, g.y, g.dir, pose, {
        coat:
          g.hurtFlash > 0.2
            ? '#a82c2c'
            : isSoldier
              ? '#424737'
              : isLiga
                ? '#232026'
                : g.kind === 'warden'
                  ? '#273545'
                  : '#1b2638',
        coatHighlight: isSoldier
          ? '#5b614b'
          : isLiga
            ? '#3d3842'
            : g.kind === 'warden'
              ? '#3d5066'
              : '#2d3f59',
        trousers: isSoldier ? '#2c3025' : isLiga ? '#19171c' : '#141a24',
        hat: isSoldier ? '#353a2c' : isLiga ? '#141316' : '#11161f',
        hatStyle: isSoldier ? 'military_cap' : isLiga ? 'bowler' : 'kepi',
        scarf: null,
        rimColor: isLiga ? '#9bc2e6' : rim,
        armband: isLiga ? 'liga' : null,
        brassButtons: isSoldier,
        baton: !carryLantern && !g.isShooter && !g.offDuty,
        lantern: carryLantern,
        shield: g.hasShield,
        rifle: g.isShooter && !g.offDuty,
        longRifle: isSoldier && g.isShooter && !g.offDuty,
        aimAngle: aimMetrics?.pitch,
        coatFlow: g.chasing ? 3.5 : 0,
      });

      // Telegraph visual de empujón / golpe cuerpo a cuerpo de soldados en Acto Extra I
      if (g.offDuty && g.attackWindup > 0 && g.stunTimer <= 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(230, 82, 62, 0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(g.x + g.dir * 12, g.y - 42, 11 + Math.sin(this.worldTime * 24) * 2.5, -0.7, 0.7);
        ctx.stroke();
        ctx.fillStyle = '#ffd166';
        ctx.font = '700 13px "Fraunces", serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', g.x, g.y - 74);
        ctx.restore();
      }

      // Firearm telegraph aim beam (follows diagonal angle up to balconies & scaffolds)
      if (isAiming && aimMetrics) {
        const { muzzleX, muzzleY } = aimMetrics;
        const locked = g.aimTimer <= 0.22;
        const pulse = locked ? 0.92 : 0.45 + 0.45 * Math.sin(this.worldTime * 28);
        ctx.save();
        ctx.strokeStyle = `rgba(224, 56, 56, ${pulse})`;
        ctx.lineWidth = locked ? 2.1 : 1.6;
        if (!locked) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(muzzleX, muzzleY);
        ctx.lineTo(aimTargetX, aimTargetY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = locked ? '#ffd166' : '#ff6b6b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(muzzleX, muzzleY, 4.5 + (1 - Math.min(1, g.aimTimer)) * 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (g.hp < g.maxHp) {
        for (let i = 0; i < g.maxHp; i++) {
          ctx.fillStyle = i < g.hp ? '#c82828' : '#2c2521';
          ctx.fillRect(g.x - (g.maxHp * 7) / 2 + i * 7, g.y - 74, 5, 4);
        }
      }

      // Key indicator (unused in Act III)
      const hasRevealedKey = this.act.id !== 3 && Boolean(g.keyGateId) && !g.keyStolen;
      if (hasRevealedKey) {
        const keyBob = Math.sin(this.worldTime * 4 + g.x * 0.02) * 2;
        const kx = g.x;
        const ky = g.y - 82 + keyBob;
        const ringR = 13 + Math.sin(this.worldTime * 6) * 2;
        ctx.strokeStyle = 'rgba(232, 185, 100, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(kx + 2, ky, ringR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#f5d482';
        ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LLAVE', kx + 2, ky - 16);
        ctx.fillStyle = '#e8b948';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(kx - 4, ky, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillRect(kx, ky - 1.5, 9, 3);
        ctx.fillRect(kx + 5, ky + 1.5, 2, 3);
        ctx.fillRect(kx + 8, ky + 1.5, 2, 3);
      }

      if (g.stunTimer > 0) {
        // Orbiting stun stars
        for (let s = 0; s < 3; s++) {
          const ang = this.worldTime * 5 + (s * Math.PI * 2) / 3;
          const sx = g.x + Math.cos(ang) * 13;
          const sy = g.y - 54 + Math.sin(ang) * 4;
          ctx.fillStyle = '#e09f3e';
          ctx.beginPath();
          ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (g.alerted || g.chasing) {
        ctx.fillStyle = g.aimTimer > 0 ? '#ff6b6b' : '#c82828';
        ctx.font = '700 18px "Fraunces", serif';
        ctx.textAlign = 'center';
        ctx.fillText(g.aimTimer > 0 ? '!!' : '!', g.x, g.y - (hasRevealedKey ? 104 : 78));
      } else if (g.investigateTimer > 0) {
        ctx.fillStyle = '#e09f3e';
        ctx.font = '700 17px "Fraunces", serif';
        ctx.textAlign = 'center';
        ctx.fillText('?', g.x, g.y - (hasRevealedKey ? 104 : 78));
      }
      ctx.restore();
    }
  }

  private renderCavalry(ctx: CanvasRenderingContext2D): void {
    for (const c of this.cavalry) {
      if (c.state === 'telegraph') {
        ctx.save();
        ctx.fillStyle = 'rgba(200, 40, 40, 0.22)';
        const minX = Math.min(c.startX, c.endX);
        const w = Math.abs(c.endX - c.startX);
        ctx.fillRect(minX, c.laneY - 10, w, 10);

        const edgeX = Math.max(this.camX + 45, Math.min(this.camX + this.getViewWidth() - 45, c.startX));
        ctx.fillStyle = '#c82828';
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(edgeX, c.laneY - 58, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f3ece2';
        ctx.font = '700 20px "Fraunces", serif';
        ctx.textAlign = 'center';
        ctx.fillText('!', edgeX, c.laneY - 51);
        ctx.restore();
      } else if (c.state === 'charge') {
        ctx.save();
        ctx.translate(c.x, c.laneY);
        const bob = Math.abs(Math.sin(c.gallopPhase)) * 5;
        this.drawRotoscopedHorse(ctx, 0, -bob, c.dir, c.gallopPhase, '#332217');

        const riderPose = this.computePose({ mode: 'idle', phase: 0 });
        riderPose.hipDrop = 2;
        riderPose.torsoLean = 0.28;
        riderPose.frontHip = 0.62;
        riderPose.frontKnee = 0.72;
        riderPose.backHip = 0.52;
        riderPose.backKnee = 0.68;
        riderPose.frontShoulder = -1.95;
        riderPose.frontElbow = -0.25;
        this.drawRotoscopedHuman(ctx, -4, -28 - bob, c.dir, riderPose, {
          coat: '#192436',
          coatHighlight: '#2b3d59',
          trousers: '#141a24',
          hat: '#11161f',
          hatStyle: 'kepi',
          scarf: null,
          rimColor: '#e0aa64',
        });

        ctx.strokeStyle = '#e5e9f0';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(c.dir * 12, -82 - bob);
        ctx.quadraticCurveTo(c.dir * 28, -98 - bob, c.dir * 42, -104 - bob);
        ctx.stroke();

        ctx.restore();
      }
    }
  }

  private renderMountedPatrols(ctx: CanvasRenderingContext2D): void {
    if ((this.act.id !== 2 && this.act.id !== 4) || this.mountedPatrols.length === 0) return;
    const groundY = this.act.platforms.find((p) => p.kind === 'ground')?.y ?? 600;
    const pCenterX = this.px + PLAYER_W / 2;

    for (const mp of this.mountedPatrols) {
      if (mp.state !== 'chasing' && mp.state !== 'retreating') continue;
      const spd = Math.abs(mp.vx);
      let gait: 'idle' | 'trot' | 'gallop' | 'jump' | 'fall' = 'idle';
      if (mp.jumpOffsetY > 2) {
        gait = mp.jumpVy >= 0 ? 'jump' : 'fall';
      } else if (spd > 315) {
        gait = 'gallop';
      } else if (spd > 20) {
        gait = 'trot';
      }
      const aimProg = mp.aimTimer > 0 ? 1 - mp.aimTimer / Math.max(0.1, mp.aimTotal) : 0;

      this.drawStylizedHorse(ctx, mp.x, mp.y, mp.dir, {
        gait,
        phase: mp.animPhase,
        idlePhase: mp.idlePhase,
        tailPhase: mp.tailPhase,
        pitch: mp.pitch,
        speedRatio: Math.min(1, spd / 440),
        withRider: true,
        windDir: this.windDir,
        windStrength: this.windStrength,
        groundY,
        coatVariant: mp.coatStyle,
        riderMode: this.act.id === 4 ? 'cavalry' : 'police',
        policeAimProgress: aimProg,
      });

      // Telegrafiado visual: destello de mira y línea de puntería sutil a la altura de la cabeza
      if (mp.aimTimer > 0) {
        const muzzleX = mp.x + mp.dir * 28;
        const muzzleY = mp.y - 88;
        const targetY = this.horse?.mounted ? this.py + STAND_H - 88 : groundY - 48;
        const targetX = pCenterX + mp.dir * 12;
        const urgent = aimProg > 0.68;

        ctx.save();
        ctx.strokeStyle = urgent
          ? `rgba(235, 76, 60, ${0.32 + aimProg * 0.4})`
          : `rgba(232, 168, 72, ${0.22 + aimProg * 0.3})`;
        ctx.lineWidth = urgent ? 1.8 : 1.25;
        ctx.setLineDash([7, 6]);
        ctx.beginPath();
        ctx.moveTo(muzzleX, muzzleY);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Destello de mira en la boca de la carabina
        const glintR = 4 + Math.sin(this.worldTime * 28) * 1.6 + aimProg * 4;
        ctx.fillStyle = urgent ? 'rgba(255, 110, 82, 0.88)' : 'rgba(248, 210, 120, 0.85)';
        ctx.beginPath();
        ctx.arc(muzzleX, muzzleY, glintR * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff3c4';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(muzzleX - glintR, muzzleY);
        ctx.lineTo(muzzleX + glintR, muzzleY);
        ctx.moveTo(muzzleX, muzzleY - glintR);
        ctx.lineTo(muzzleX, muzzleY + glintR);
        ctx.stroke();
        ctx.restore();
      } else if (mp.shotFlashTimer > 0) {
        const muzzleX = mp.x + mp.dir * 30;
        const muzzleY = mp.y - 88;
        ctx.save();
        ctx.fillStyle = 'rgba(255, 226, 140, 0.9)';
        ctx.beginPath();
        ctx.arc(muzzleX, muzzleY, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  private drawStylizedHorse(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    dir: 1 | -1,
    opts: {
      gait: 'idle' | 'trot' | 'gallop' | 'jump' | 'fall';
      phase: number;
      idlePhase: number;
      tailPhase: number;
      pitch: number;
      speedRatio: number;
      withRider: boolean;
      windDir: 1 | -1;
      windStrength: number;
      invulnFlash?: boolean;
      groundY?: number;
      riderCrouch?: number;
      coatVariant?: 'bay' | 'dark' | 'tordillo';
      riderMode?: 'soto' | 'police' | 'cavalry';
      policeAimProgress?: number;
    }
  ): void {
    const {
      gait,
      phase,
      idlePhase,
      tailPhase,
      pitch,
      speedRatio,
      withRider,
      windDir,
      windStrength,
      invulnFlash,
      groundY = 600,
      riderCrouch = 0,
      coatVariant = 'bay',
      riderMode = 'soto',
      policeAimProgress = 0,
    } = opts;

    ctx.save();
    if (invulnFlash) ctx.globalAlpha = 0.58;

    // Sombra suave siempre apoyada en el suelo de ripio; se achica y atenúa al saltar
    const heightAboveGround = Math.max(0, groundY - y);
    const heightFactor = Math.min(1, heightAboveGround / 210);
    const shadowRx = 46 * (1 - 0.52 * heightFactor);
    const shadowRy = 6 * (1 - 0.55 * heightFactor);
    const shadowAlpha = 0.36 * (1 - 0.72 * heightFactor);
    ctx.fillStyle = `rgba(12, 9, 7, ${shadowAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(x, groundY - 1, shadowRx, shadowRy, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(x, y);
    ctx.scale(dir, 1);

    // Movimiento vertical natural del lomo según el ritmo
    const breath = Math.sin(idlePhase) * 1.1;
    let bodyBob = breath;
    if (gait === 'trot') bodyBob = -Math.abs(Math.sin(phase)) * 3.8;
    else if (gait === 'gallop') bodyBob = Math.sin(phase - 0.6) * 5.2 - 2.2;
    else if (gait === 'jump') bodyBob = -2;

    // Altura del lomo (~52 px del suelo)
    const barrelY = -50 + bodyBob;
    const ink = '#120f0d';
    const coatNear =
      coatVariant === 'tordillo' ? '#636a70' : coatVariant === 'dark' ? '#2c211c' : '#4a3022';
    const coatDark =
      coatVariant === 'tordillo' ? '#43494e' : coatVariant === 'dark' ? '#1c1511' : '#362218';
    const coatHighlight =
      coatVariant === 'tordillo' ? '#868f96' : coatVariant === 'dark' ? '#44342c' : '#684430';
    const coatFar =
      coatVariant === 'tordillo' ? '#33383d' : coatVariant === 'dark' ? '#140f0c' : '#2b1b13';
    const maneCol =
      coatVariant === 'tordillo' ? '#24272b' : coatVariant === 'dark' ? '#0e0b09' : '#18120f';
    const rimCol =
      coatVariant === 'tordillo' ? 'rgba(235, 224, 200, 0.42)' : 'rgba(242, 186, 118, 0.48)';

    // Helper para dibujar una pata articulada de 2 segmentos (muslo/brazo + caña + menudillo + casco)
    const drawLeg = (
      hipX: number,
      hipY: number,
      upperAngle: number,
      lowerAngle: number,
      upperLen: number,
      lowerLen: number,
      upperW: number,
      lowerW: number,
      color: string,
      highlightColor: string | null,
      isHind: boolean
    ) => {
      const kneeX = hipX + Math.sin(upperAngle) * upperLen;
      const kneeY = hipY + Math.cos(upperAngle) * upperLen;
      const hoofX = kneeX + Math.sin(upperAngle + lowerAngle) * lowerLen;
      const hoofY = kneeY + Math.cos(upperAngle + lowerAngle) * lowerLen;

      // Segmento superior musculoso (cónico suave)
      const ux = (kneeX - hipX) / upperLen;
      const uy = (kneeY - hipY) / upperLen;
      const unx = -uy;
      const uny = ux;
      ctx.fillStyle = color;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(hipX + unx * upperW * (isHind ? 0.7 : 0.56), hipY + uny * upperW * 0.56);
      ctx.lineTo(kneeX + unx * (lowerW * 0.68), kneeY + uny * (lowerW * 0.68));
      ctx.lineTo(kneeX - unx * (lowerW * 0.58), kneeY - uny * (lowerW * 0.58));
      ctx.lineTo(hipX - unx * upperW * (isHind ? 0.55 : 0.48), hipY - uny * upperW * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (highlightColor) {
        ctx.strokeStyle = highlightColor;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(hipX + unx * (upperW * 0.25), hipY + 2);
        ctx.lineTo(kneeX + unx * (lowerW * 0.2), kneeY - 2);
        ctx.stroke();
      }

      // Caña esbelta
      const lx = (hoofX - kneeX) / lowerLen;
      const ly = (hoofY - kneeY) / lowerLen;
      const lnx = -ly;
      const lny = lx;
      ctx.fillStyle = color;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(kneeX + lnx * (lowerW * 0.58), kneeY + lny * (lowerW * 0.58));
      ctx.lineTo(hoofX + lnx * (lowerW * 0.4), hoofY + lny * (lowerW * 0.4));
      ctx.lineTo(hoofX - lnx * (lowerW * 0.4), hoofY - lny * (lowerW * 0.4));
      ctx.lineTo(kneeX - lnx * (lowerW * 0.52), kneeY - lny * (lowerW * 0.52));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Casco oscuro criollo
      ctx.fillStyle = '#171311';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(hoofX - 3.6, hoofY - 3);
      ctx.lineTo(hoofX + 4.4, hoofY - 2.6);
      ctx.lineTo(hoofX + 5.2, hoofY + 2.2);
      ctx.lineTo(hoofX - 3.2, hoofY + 2.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };

    // Calcular ángulos naturales de las 4 patas según el estado
    let fhU = -0.08, fhL = 0.14; // far hind
    let ffU = 0.06, ffL = -0.08; // far fore
    let nhU = 0.04, nhL = 0.08;  // near hind
    let nfU = -0.04, nfL = 0.02; // near fore

    if (gait === 'idle') {
      const sway = Math.sin(idlePhase * 0.7) * 0.03;
      fhU = -0.11 + sway; fhL = 0.16;
      nhU = 0.05 - sway * 0.5; nhL = 0.08;
      ffU = 0.06 - sway * 0.4; ffL = -0.04;
      nfU = -0.02 + sway * 0.4; nfL = 0.01;
    } else if (gait === 'trot') {
      const a = Math.sin(phase);
      const b = -a;
      // Pares diagonales (near-fore + far-hind)
      nfU = a * 0.52;
      nfL = a > 0 ? -Math.max(0, Math.cos(phase)) * 0.58 - 0.12 : -0.18;
      fhU = a * 0.48 - 0.06;
      fhL = a < 0 ? 0.55 * Math.abs(a) + 0.14 : 0.12;

      ffU = b * 0.52;
      ffL = b > 0 ? -Math.max(0, -Math.cos(phase)) * 0.58 - 0.12 : -0.18;
      nhU = b * 0.48 - 0.06;
      nhL = b < 0 ? 0.55 * Math.abs(b) + 0.14 : 0.12;
    } else if (gait === 'gallop') {
      // Ciclo de galope tendido en 4 tiempos con fase de suspensión y extensión amplia
      const pNF = phase;
      const pFF = phase - 0.55;
      const pNH = phase - Math.PI + 0.35;
      const pFH = phase - Math.PI - 0.25;
      nfU = Math.sin(pNF) * 0.86 + 0.06;
      nfL = Math.cos(pNF) > 0 ? -Math.cos(pNF) * 0.92 - 0.15 : -0.12;
      ffU = Math.sin(pFF) * 0.82 + 0.04;
      ffL = Math.cos(pFF) > 0 ? -Math.cos(pFF) * 0.88 - 0.15 : -0.12;
      nhU = Math.sin(pNH) * 0.82 - 0.08;
      nhL = Math.sin(pNH) > 0 ? 0.72 * Math.sin(pNH) + 0.12 : 0.16;
      fhU = Math.sin(pFH) * 0.78 - 0.1;
      fhL = Math.sin(pFH) > 0 ? 0.68 * Math.sin(pFH) + 0.12 : 0.16;
    } else if (gait === 'jump') {
      // Patas delanteras recogidas con elegancia, traseras extendidas impulsando
      nfU = 0.85; nfL = -1.25;
      ffU = 0.68; ffL = -1.12;
      nhU = -0.82; nhL = 0.22;
      fhU = -0.68; fhL = 0.28;
    } else {
      // Caída: delanteras buscando el suelo, traseras recogidas atrás
      nfU = 0.56; nfL = -0.16;
      ffU = 0.38; ffL = -0.22;
      nhU = -0.52; nhL = 0.55;
      fhU = -0.38; fhL = 0.48;
    }

    ctx.save();
    ctx.translate(0, barrelY);
    ctx.rotate(pitch);

    // 1. CAPA LEJANA: patas del lado lejano (más oscuras)
    drawLeg(-22, 10, fhU, fhL, 20, 20, 12, 5.2, coatFar, null, true);
    drawLeg(22, 10, ffU, ffL, 19, 21, 9.5, 4.8, coatFar, null, false);

    // 2. COLA OSCURA ONDEANTE (reacciona a velocidad y viento patagónico)
    const relWind = windDir * dir * windStrength;
    const tailStream = Math.min(1.5, speedRatio * 1.15 + Math.max(0, -relWind) * 0.55);
    const tailWave = Math.sin(tailPhase) * (3.5 + tailStream * 4.5);
    ctx.fillStyle = maneCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-33, -4);
    ctx.quadraticCurveTo(
      -46 - tailStream * 14,
      2 + tailWave * 0.4,
      -52 - tailStream * 22,
      22 - tailStream * 12 + tailWave
    );
    ctx.quadraticCurveTo(
      -43 - tailStream * 14,
      25 - tailStream * 10 + tailWave * 0.8,
      -39 - tailStream * 8,
      14 + tailWave * 0.3
    );
    ctx.quadraticCurveTo(-36, 5, -31, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3. TORSO / BARRIL MUSCULOSO DEL CABALLO CRIOLLO (~68 px de grupa a pecho)
    ctx.fillStyle = coatNear;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-34, -2);
    // Grupa redondeada
    ctx.bezierCurveTo(-35, -15, -20, -17, -9, -13);
    // Lomo suave hacia la cruz
    ctx.bezierCurveTo(2, -10, 12, -12, 21, -16);
    // Pecho firme y profundo
    ctx.bezierCurveTo(33, -15, 36, -2, 31, 9);
    // Panza y flanco
    ctx.bezierCurveTo(22, 16, 4, 16, -11, 13);
    ctx.bezierCurveTo(-24, 15, -34, 10, -34, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sombreado de musculatura en vientre, pecho y grupa
    ctx.fillStyle = coatDark;
    ctx.beginPath();
    ctx.moveTo(-31, 5);
    ctx.bezierCurveTo(-18, 14, 14, 15, 29, 7);
    ctx.bezierCurveTo(22, 11, -14, 10, -29, 1);
    ctx.closePath();
    ctx.fill();

    // Brillo de musculatura en grupa y hombro
    ctx.fillStyle = coatHighlight;
    ctx.beginPath();
    ctx.ellipse(-18, -7, 10, 4.5, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(21, -5, 8, 5, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Rim light cálido del atardecer patagónico en grupa y cruz
    ctx.strokeStyle = rimCol;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-31, -8);
    ctx.bezierCurveTo(-24, -15, -10, -13, 18, -14);
    ctx.stroke();

    // 4. CUELLO CURVO Y CABEZA PERFILADA
    const headNod =
      gait === 'idle'
        ? Math.sin(idlePhase * 0.65) * 2.2
        : gait === 'gallop'
          ? Math.sin(phase - 0.4) * 3.8
          : gait === 'trot'
            ? Math.sin(phase * 2) * 1.6
            : 0;
    const neckReach = gait === 'gallop' ? 6 : gait === 'jump' ? 4 : 0;
    const headX = 41 + neckReach;
    const headY = -36 + (gait === 'gallop' ? 5 : 0) + headNod;

    // Crin ondeante detrás del cuello
    const maneWave = Math.sin(tailPhase * 1.15) * (2.2 + tailStream * 2.4);
    ctx.fillStyle = maneCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(19, -15);
    ctx.quadraticCurveTo(22 - tailStream * 6, -28 + maneWave * 0.4, headX - 6, headY - 4);
    ctx.lineTo(headX - 11 - tailStream * 5, headY - 1 + maneWave);
    ctx.quadraticCurveTo(18 - tailStream * 9, -24 + maneWave, 14, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cuello estilizado
    ctx.fillStyle = coatNear;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(18, -14);
    ctx.quadraticCurveTo(27, -27, headX - 4, headY - 4);
    ctx.lineTo(headX + 2, headY + 8);
    ctx.quadraticCurveTo(35, -8, 31, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rim light cálido en la crinera/cuello
    ctx.strokeStyle = rimCol;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(19, -15);
    ctx.quadraticCurveTo(27, -26, headX - 4, headY - 4);
    ctx.stroke();

    // Cabeza perfilada de caballo criollo
    const muzzleX = headX + 18;
    const muzzleY = headY + 12 + (gait === 'gallop' ? -2 : 0);
    ctx.fillStyle = coatNear;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(headX - 5, headY - 4);
    ctx.lineTo(headX + 5, headY - 5);
    ctx.lineTo(muzzleX + 2, muzzleY - 4);
    ctx.quadraticCurveTo(muzzleX + 4, muzzleY + 1, muzzleX - 2, muzzleY + 3);
    ctx.lineTo(headX + 3, headY + 11);
    ctx.quadraticCurveTo(headX - 4, headY + 7, headX - 5, headY - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Hocico oscuro, ollar y ojo expresivo
    ctx.fillStyle = '#241711';
    ctx.beginPath();
    ctx.ellipse(muzzleX - 1, muzzleY - 0.5, 4.2, 3, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0e0b09';
    ctx.beginPath();
    ctx.arc(headX + 5, headY + 0.5, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2e6cf';
    ctx.fillRect(headX + 5.2, headY - 0.3, 0.9, 0.9);

    // Orejas alertas
    ctx.fillStyle = coatNear;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(headX - 2, headY - 4);
    ctx.lineTo(headX - 4, headY - 12);
    ctx.lineTo(headX + 2, headY - 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(headX + 1, headY - 4);
    ctx.lineTo(headX + 3.5, headY - 11.5);
    ctx.lineTo(headX + 5.5, headY - 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Flequillo sutil
    ctx.fillStyle = maneCol;
    ctx.beginPath();
    ctx.moveTo(headX + 2, headY - 5);
    ctx.lineTo(headX + 8, headY - 2);
    ctx.lineTo(headX + 4, headY - 1);
    ctx.closePath();
    ctx.fill();

    // Cabezada / brida de cuero y argolla metálica del freno
    ctx.strokeStyle = '#22150e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(headX + 1, headY - 4);
    ctx.lineTo(muzzleX - 4, muzzleY + 1);
    ctx.moveTo(muzzleX - 2, muzzleY - 4);
    ctx.lineTo(muzzleX - 6, muzzleY + 2);
    ctx.stroke();
    const bitX = muzzleX - 5;
    const bitY = muzzleY + 1.5;
    ctx.strokeStyle = '#c8a258';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(bitX, bitY, 2.2, 0, Math.PI * 2);
    ctx.stroke();

    // 5. RECADO / MONTURA CRIOLLA PATAGÓNICA (matra tejida bordo/ocre, azul policial o verde oliva militar + cuero + cincha)
    // Matra tejida
    ctx.fillStyle =
      riderMode === 'cavalry' ? '#37402a' : riderMode === 'police' ? '#1c2a3e' : '#7d2624';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(-14, -14, 28, 17, 2);
    ctx.fill();
    ctx.stroke();
    // Franja tejida en la matra
    ctx.fillStyle =
      riderMode === 'cavalry' || riderMode === 'police' ? '#b8944a' : '#c79a4b';
    ctx.fillRect(-13, -1, 26, 2.6);
    ctx.fillStyle = '#241914';
    ctx.fillRect(-13, -4, 26, 1.4);

    // Cincha de cuero alrededor del barril
    ctx.fillStyle = '#332014';
    ctx.fillRect(0, 2, 4.5, 13);

    // Bastos y cojinillo de cuero del recado
    ctx.fillStyle =
      riderMode === 'cavalry' || riderMode === 'police' ? '#4a3324' : '#7a5438';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-12, -14);
    ctx.quadraticCurveTo(-8, -19, -4, -14);
    ctx.lineTo(7, -14);
    ctx.quadraticCurveTo(11, -20, 14, -14);
    ctx.lineTo(11, -5);
    ctx.lineTo(-10, -5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 6. CAPA CERCANA: patas del lado cercano (con brillo muscular)
    drawLeg(-24, 9, nhU, nhL, 21, 20, 13, 5.4, coatNear, coatHighlight, true);
    drawLeg(20, 9, nfU, nfL, 19, 21, 10, 5.0, coatNear, coatHighlight, false);

    // 7. JINETE MONTADO (Antonio Soto, Policía Rural o 10° de Caballería del Ejército con drawRotoscopedHuman)
    if (withRider && (riderMode === 'police' || riderMode === 'cavalry')) {
      const isCavalry = riderMode === 'cavalry';
      const riderBounce =
        gait === 'gallop' ? Math.sin(phase - 1.1) * 1.8 : gait === 'trot' ? Math.sin(phase * 2) * 1.1 : 0;
      const seatY = -15 + riderBounce;
      const policePose = this.computePose({ mode: 'idle', phase: 0 });
      policePose.hipDrop = 2;
      policePose.torsoLean = policeAimProgress > 0 ? 0.14 : gait === 'gallop' ? 0.28 : 0.14;
      policePose.frontHip = 0.64;
      policePose.frontKnee = 0.78;
      policePose.backHip = 0.54;
      policePose.backKnee = 0.72;
      if (policeAimProgress > 0) {
        policePose.frontShoulder = -1.48;
        policePose.frontElbow = -0.14;
        policePose.backShoulder = -1.1;
        policePose.backElbow = -0.5;
      } else {
        policePose.frontShoulder = -0.78;
        policePose.frontElbow = -0.45;
        policePose.backShoulder = -0.45;
        policePose.backElbow = -0.35;
      }
      this.drawRotoscopedHuman(ctx, -2, seatY + 26, 1, policePose, {
        coat: isCavalry ? '#424737' : '#1b283b',
        coatHighlight: isCavalry ? '#5b614b' : '#2d4261',
        trousers: isCavalry ? '#2c3025' : '#141c28',
        hat: isCavalry ? '#353a2c' : '#10151f',
        hatStyle: isCavalry ? 'military_cap' : 'kepi',
        scarf: null,
        rimColor: isCavalry ? '#e8b878' : '#e0aa64',
        rifle: true,
        longRifle: isCavalry,
        aimAngle: policeAimProgress > 0 ? 0 : -0.38,
        brassButtons: true,
      });
    } else if (withRider) {
      const baseLean =
        gait === 'gallop' ? 0.34 : gait === 'jump' ? 0.38 : gait === 'trot' ? 0.16 : 0.06;
      const lean = baseLean + (1.14 - baseLean) * riderCrouch;
      const riderBounce =
        (gait === 'gallop' ? Math.sin(phase - 1.1) * 1.8 : gait === 'trot' ? Math.sin(phase * 2) * 1.1 : 0) *
        (1 - riderCrouch * 0.45);
      const seatX = -1 + riderCrouch * 3.5;
      const seatY = -15 + riderBounce + riderCrouch * 4.5;

      // Pierna y bota en el estribo
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.fillStyle = '#1f1c1a';
      ctx.beginPath();
      ctx.moveTo(seatX - 2, seatY + 2);
      ctx.lineTo(seatX + 10, seatY + 12);
      ctx.lineTo(seatX + 5, seatY + 24);
      ctx.lineTo(seatX - 1, seatY + 23);
      ctx.lineTo(seatX + 3, seatY + 12);
      ctx.lineTo(seatX - 7, seatY + 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Bota y estribo metálico
      ctx.fillStyle = '#151210';
      ctx.fillRect(seatX - 1, seatY + 22, 11, 5);
      ctx.strokeStyle = '#9ea6ae';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(seatX + 2, seatY + 12);
      ctx.lineTo(seatX + 3, seatY + 25);
      ctx.strokeRect(seatX + 1, seatY + 24, 5, 4);
      ctx.stroke();

      // Torso inclinado de Soto
      ctx.save();
      ctx.translate(seatX, seatY);
      ctx.rotate(lean);

      // Pañuelo rojo sindical flameando dinámicamente atrás con la velocidad y el viento
      const scarfLen = 13 + tailStream * 14;
      const scarfWave = Math.sin(tailPhase * 1.35) * (2.5 + tailStream * 3.2);
      ctx.fillStyle = '#c82828';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-2, -22);
      ctx.quadraticCurveTo(-scarfLen * 0.5, -21 + scarfWave * 0.6, -scarfLen, -17 + scarfWave);
      ctx.lineTo(-scarfLen + 2, -12 + scarfWave);
      ctx.quadraticCurveTo(-scarfLen * 0.45, -16 + scarfWave * 0.5, -1, -18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Saco de lana oscuro con rim light cálido
      ctx.fillStyle = '#2b2724';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-8, 3);
      ctx.lineTo(-7, -23);
      ctx.lineTo(7, -23);
      ctx.lineTo(8, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3c3632';
      ctx.fillRect(0, -21, 5, 20);
      ctx.strokeStyle = rimCol;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-7, -22);
      ctx.lineTo(-8, 1);
      ctx.stroke();

      // Nudo del pañuelo rojo al cuello
      ctx.fillStyle = '#c82828';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.1;
      ctx.fillRect(-4, -24, 9, 4.5);
      ctx.strokeRect(-4, -24, 9, 4.5);

      // Cabeza y gorra plana obrera
      ctx.fillStyle = '#d7b596';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(1, -30, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Gorra obrera oscura con visera
      ctx.fillStyle = '#1b1816';
      ctx.beginPath();
      ctx.ellipse(0, -34.5, 7.6, 3.6, -0.1, Math.PI, Math.PI * 2);
      ctx.lineTo(10, -33.2);
      ctx.lineTo(-7, -33.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Brazo y mano extendida sosteniendo las riendas
      const handLocalX = 16;
      const handLocalY = -12;
      ctx.fillStyle = '#2b2724';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(2, -20);
      ctx.lineTo(10, -14);
      ctx.lineTo(handLocalX, handLocalY);
      ctx.lineTo(handLocalX - 2, handLocalY + 4);
      ctx.lineTo(8, -9);
      ctx.lineTo(-1, -15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d7b596';
      ctx.beginPath();
      ctx.arc(handLocalX, handLocalY + 1.5, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Riendas de cuero conectando la mano de Soto con el freno del caballo
      const cosL = Math.cos(lean);
      const sinL = Math.sin(lean);
      const handWorldX = seatX + 16 * cosL - -10.5 * sinL;
      const handWorldY = seatY + 16 * sinL + -10.5 * cosL;
      ctx.strokeStyle = '#23160f';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(handWorldX, handWorldY);
      ctx.quadraticCurveTo(
        (handWorldX + bitX) * 0.5,
        Math.max(handWorldY, bitY) + (gait === 'gallop' ? 3 : 8),
        bitX,
        bitY
      );
      ctx.stroke();
    } else {
      // Estribo colgando libre cuando está desmontado
      ctx.strokeStyle = '#332014';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(2, -7);
      ctx.lineTo(2, 9);
      ctx.stroke();
      ctx.strokeStyle = '#9ea6ae';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-0.5, 9, 5, 4);
      // Riendas sueltas descansando sobre el cuello
      ctx.strokeStyle = '#23160f';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(bitX, bitY);
      ctx.quadraticCurveTo(28, -8, 12, -15);
      ctx.stroke();
    }

    ctx.restore();
    ctx.restore();
  }

  private renderHorseEntity(ctx: CanvasRenderingContext2D, withRider: boolean): void {
    const h = this.horse;
    if (!h) return;
    const spd = Math.abs(h.vx);
    let gait: 'idle' | 'trot' | 'gallop' | 'jump' | 'fall' = 'idle';
    if (withRider && !this.grounded) {
      gait = this.vy < 0 ? 'jump' : 'fall';
    } else if (spd > 335) {
      gait = 'gallop';
    } else if (spd > 20) {
      gait = 'trot';
    }
    const invulnFlash =
      withRider && this.invulnTimer > 0 && Math.floor(this.worldTime * 18) % 2 === 0;
    this.drawStylizedHorse(ctx, h.x, h.y, h.dir, {
      gait,
      phase: h.animPhase,
      idlePhase: h.idlePhase,
      tailPhase: h.tailPhase,
      pitch: h.pitch,
      speedRatio: Math.min(1, spd / 460),
      withRider,
      windDir: this.windDir,
      windStrength: this.windStrength,
      invulnFlash,
      groundY: this.act.platforms.find((p) => p.kind === 'ground')?.y ?? 600,
      riderCrouch: withRider ? h.crouchBlend : 0,
    });
  }

  private renderPlayer(ctx: CanvasRenderingContext2D): void {
    if (this.horse?.mounted) {
      this.renderHorseEntity(ctx, true);
      return;
    }
    const h = this.currentHeight();
    const cx = this.px + PLAYER_W / 2;
    const bottomY = this.py + h;
    const rim = '#e8b878';

    ctx.save();
    if (this.invulnTimer > 0 && Math.floor(this.worldTime * 18) % 2 === 0) {
      ctx.globalAlpha = 0.58;
    }
    if (this.stealthState === 'hidden') {
      ctx.globalAlpha = 0.44;
    }

    ctx.translate(cx, bottomY);
    ctx.scale(this.squashX, this.squashY);

    const climbProgress =
      this.moveState === 'climb' ? 1 - Math.max(0, this.climbTimer) / 0.28 : 0;

    const mode =
      this.moveState === 'climb'
        ? 'climb'
        : this.moveState === 'hang'
          ? 'hang'
          : this.crouching
            ? 'crouch'
            : !this.grounded
              ? this.vy < 0
                ? 'jump'
                : 'fall'
              : Math.abs(this.vx) > 22
                ? this.moveState === 'walk'
                  ? 'walk'
                  : 'run'
                : 'idle';

    const pose = this.computePose({
      mode,
      phase: this.animTime,
      throwTimer: this.throwAnimTimer,
      meleeTimer: this.meleeAnimTimer,
      climbProgress,
      creeping: this.crouching && Math.abs(this.vx) > 15,
    });

    if (this.dodgeTimer > 0) {
      pose.torsoLean = 0.56;
      pose.frontShoulder = 0.48;
      pose.backShoulder = 0.72;
    }

    this.drawRotoscopedHuman(ctx, 0, 0, this.facing, pose, {
      coat:
        this.hurtFlash > 0.3
          ? '#c82828'
          : this.isMaudFoster
            ? '#2e2633'
            : this.isKurtWilckens
              ? '#3b352e'
              : this.isFaconGrande
                ? '#2b211a'
                : '#28221e',
      coatHighlight: this.isMaudFoster
        ? '#4a3d52'
        : this.isKurtWilckens
          ? '#544b41'
          : this.isFaconGrande
            ? '#4a3728'
            : '#4a3d34',
      trousers: this.isMaudFoster
        ? '#1a151c'
        : this.isKurtWilckens
          ? '#24201c'
          : this.isFaconGrande
            ? '#1f1915'
            : '#181412',
      hat: this.isMaudFoster
        ? '#1f1816'
        : this.isKurtWilckens
          ? '#292420'
          : this.isFaconGrande
            ? '#181310'
            : '#161311',
      hatStyle: this.isMaudFoster ? 'none' : this.isFaconGrande ? 'chambergo' : 'cap',
      scarf: this.isKurtWilckens ? null : this.isFaconGrande ? '#a82622' : '#c82828',
      rimColor: rim,
      broadBuild: this.isFaconGrande,
      ponchoVest: this.isFaconGrande,
      mustache: this.isFaconGrande,
      faconSheath: this.isFaconGrande,
      faconBlade: this.isFaconGrande && this.meleeAnimTimer > 0.05,
      hairBun: this.isMaudFoster,
      longSkirt: this.isMaudFoster,
      broom: this.isMaudFoster && this.throwAnimTimer <= 0,
      broomSwing: this.isMaudFoster && this.meleeAnimTimer > 0.05,
      blondHair: this.isKurtWilckens,
      parcel: this.isKurtWilckens && this.act6Phase === 'approach',
      coatFlow: Math.abs(this.vx) * (this.isMaudFoster ? 0.024 : 0.02),
    });

    // Enhanced melee slash
    if (this.meleeAnimTimer > 0.06 && this.meleeAnimTimer <= 0.25) {
      const alpha = Math.min(1, (this.meleeAnimTimer - 0.06) / 0.14);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = this.isFaconGrande ? '#e8eef2' : '#f3ece2';
      ctx.lineWidth = this.isFaconGrande ? 3.8 : 3.5;
      ctx.beginPath();
      ctx.arc(
        this.facing * 20,
        -38,
        28,
        this.facing > 0 ? -0.95 : Math.PI - 0.95,
        this.facing > 0 ? 0.85 : Math.PI + 0.85
      );
      ctx.stroke();

      ctx.strokeStyle = this.isFaconGrande ? '#c8a45c' : '#c82828';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(
        this.facing * 24,
        -38,
        34,
        this.facing > 0 ? -0.65 : Math.PI - 0.65,
        this.facing > 0 ? 0.65 : Math.PI + 0.65
      );
      ctx.stroke();
      ctx.restore();
    }

    if ((this.isFaconGrande || this.isKurtWilckens) && this.playerShotAnimTimer > 0) {
      const gunX = this.facing * 15;
      const gunY = this.crouching ? -24 : -40;
      ctx.save();
      ctx.translate(gunX, gunY);
      ctx.scale(this.facing, 1);
      ctx.fillStyle = '#252a30';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.2;
      ctx.fillRect(-3, -2, 13, 3.2);
      ctx.strokeRect(-3, -2, 13, 3.2);
      ctx.fillStyle = '#4d3622';
      ctx.fillRect(-4, 1, 4.5, 5.5);
      ctx.strokeRect(-4, 1, 4.5, 5.5);
      if (this.playerShotAnimTimer > 0.14) {
        const flashAlpha = Math.min(1, (this.playerShotAnimTimer - 0.14) / 0.1);
        ctx.globalAlpha = flashAlpha;
        ctx.fillStyle = '#fff0b8';
        ctx.beginPath();
        ctx.moveTo(10, -0.5);
        ctx.lineTo(22, -4);
        ctx.lineTo(17, 0);
        ctx.lineTo(22, 3.5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  private drawLimbSegment(
    ctx: CanvasRenderingContext2D,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    r1: number,
    r2: number,
    fill: string,
    ink = '#120e0b'
  ): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    ctx.fillStyle = fill;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.moveTo(x1 + nx * r1, y1 + ny * r1);
    ctx.lineTo(x2 + nx * r2, y2 + ny * r2);
    ctx.arc(x2, y2, r2, Math.atan2(ny, nx), Math.atan2(-ny, -nx), false);
    ctx.lineTo(x1 - nx * r1, y1 - ny * r1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  private drawRotoscopedHuman(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    facing: 1 | -1,
    pose: SkeletalPose,
    style: {
      coat: string;
      coatHighlight: string;
      trousers: string;
      hat: string;
      hatStyle:
        | 'cap'
        | 'kepi'
        | 'none'
        | 'top_hat'
        | 'bowler'
        | 'cloche'
        | 'chambergo'
        | 'military_cap';
      scarf: string | null;
      rimColor: string;
      baton?: boolean;
      lantern?: boolean;
      shield?: boolean;
      rifle?: boolean;
      longRifle?: boolean;
      aimAngle?: number;
      brassButtons?: boolean;
      skirtHem?: boolean;
      broadBuild?: boolean;
      ponchoVest?: boolean;
      mustache?: boolean;
      faconSheath?: boolean;
      faconBlade?: boolean;
      longSkirt?: boolean;
      hairBun?: boolean;
      broom?: boolean;
      broomSwing?: boolean;
      blondHair?: boolean;
      parcel?: boolean;
      armband?: 'liga' | null;
      coatFlow?: number;
    }
  ): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(facing, 1);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const hipX = 0;
    const hipY = -31 + pose.hipDrop;
    const torsoLen = 20;
    const shX = hipX + Math.sin(pose.torsoLean) * torsoLen;
    const shY = hipY - Math.cos(pose.torsoLean) * torsoLen;

    const thighLen = 15.5;
    const shinLen = 15.5;
    const upperArmLen = 11.5;
    const foreArmLen = 11.5;

    // Helper to compute 2-bone leg joint coordinates
    const legJoints = (hipAng: number, kneeAng: number) => {
      const kx = hipX + Math.sin(hipAng) * thighLen;
      const ky = hipY + Math.cos(hipAng) * thighLen;
      const shinWorld = hipAng - kneeAng;
      const ax = kx + Math.sin(shinWorld) * shinLen;
      const ay = ky + Math.cos(shinWorld) * shinLen;
      return { kx, ky, ax, ay, shinWorld };
    };

    // Helper to compute 2-bone arm joint coordinates
    const armJoints = (shAng: number, elbowAng: number) => {
      // shAng = 0 hangs straight down; negative swings forward/up
      const ex = shX - Math.sin(shAng) * upperArmLen;
      const ey = shY + Math.cos(shAng) * upperArmLen;
      const foreWorld = shAng + elbowAng;
      const hx = ex - Math.sin(foreWorld) * foreArmLen;
      const hy = ey + Math.cos(foreWorld) * foreArmLen;
      return { ex, ey, hx, hy };
    };

    const backLeg = legJoints(pose.backHip, pose.backKnee);
    const frontLeg = legJoints(pose.frontHip, pose.frontKnee);
    const backArm = armJoints(pose.backShoulder, pose.backElbow);
    const frontArm = armJoints(pose.frontShoulder, pose.frontElbow);

    // 1. Back Arm (slightly darker tone for depth)
    this.drawLimbSegment(ctx, shX, shY + 2, backArm.ex, backArm.ey, 3.2, 2.6, '#1c1816');
    this.drawLimbSegment(ctx, backArm.ex, backArm.ey, backArm.hx, backArm.hy, 2.5, 2.0, '#1c1816');
    ctx.fillStyle = '#cfa984';
    ctx.beginPath();
    ctx.arc(backArm.hx, backArm.hy, 2.4, 0, Math.PI * 2);
    ctx.fill();

    // 2. Back Leg + Boot
    this.drawLimbSegment(ctx, hipX, hipY, backLeg.kx, backLeg.ky, 4.2, 3.1, '#12100f');
    this.drawLimbSegment(ctx, backLeg.kx, backLeg.ky, backLeg.ax, backLeg.ay, 3.0, 2.2, '#12100f');
    ctx.fillStyle = '#0e0c0b';
    ctx.beginPath();
    ctx.ellipse(backLeg.ax + 3, backLeg.ay + 1, 5, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Tapered Torso & Flowing Coat Tail (slightly broader build for Facón Grande)
    const torsoW = style.broadBuild ? 1.5 : 0;
    ctx.strokeStyle = '#120e0b';
    ctx.lineWidth = 1.5;
    ctx.fillStyle = style.coat;
    ctx.beginPath();
    ctx.moveTo(shX - 5.5 - torsoW, shY);
    ctx.lineTo(shX + 5.5 + torsoW, shY + 1);
    ctx.lineTo(hipX + 5 + torsoW, hipY + 3);
    const flow = style.coatFlow ?? 0;
    ctx.lineTo(hipX + 6.5 + torsoW, hipY + 11);
    ctx.quadraticCurveTo(hipX - 2, hipY + 13, hipX - 8.5 - torsoW - flow, hipY + 10);
    ctx.lineTo(hipX - 5 - torsoW, hipY + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Poncho corto / chaleco de cuero abierto para Facón Grande
    if (style.ponchoVest) {
      ctx.fillStyle = '#3b2c20';
      ctx.strokeStyle = '#140f0b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(shX - 7, shY + 1);
      ctx.lineTo(shX + 6.5, shY + 2);
      ctx.lineTo(hipX + 7.5, hipY + 7);
      ctx.lineTo(hipX - 7.5 - flow * 0.4, hipY + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Coat gouache highlight + rim light
    ctx.fillStyle = style.coatHighlight;
    ctx.beginPath();
    ctx.moveTo(shX, shY + 2);
    ctx.lineTo(shX + 5 + torsoW * 0.5, shY + 2);
    ctx.lineTo(hipX + 4.5 + torsoW * 0.5, hipY + 2);
    ctx.lineTo(hipX, hipY + 2);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = style.rimColor;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(shX + 5.2 + torsoW, shY + 2);
    ctx.lineTo(hipX + 5.6 + torsoW, hipY + 9);
    ctx.stroke();

    if (style.brassButtons) {
      ctx.fillStyle = '#e0b864';
      for (let b = 0; b < 3; b++) {
        const t = 0.25 + b * 0.28;
        ctx.beginPath();
        ctx.arc(shX + (hipX - shX) * t + 1.5, shY + (hipY - shY) * t + 2, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (style.longSkirt) {
      const skirtFlow = (style.coatFlow ?? 0) * 1.15;
      ctx.fillStyle = style.coat;
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.45;
      ctx.beginPath();
      ctx.moveTo(hipX - 6.5, hipY + 3);
      ctx.lineTo(hipX + 5.8, hipY + 3);
      ctx.lineTo(hipX + 10.5, hipY + 23);
      ctx.quadraticCurveTo(hipX, hipY + 25, hipX - 13 - skirtFlow, hipY + 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style.skirtHem) {
      // Tapered 1920s coat/skirt hem below the waist
      const skirtFlow = (style.coatFlow ?? 0) * 1.1;
      ctx.fillStyle = style.coat;
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(hipX - 6, hipY + 3);
      ctx.lineTo(hipX + 5.5, hipY + 3);
      ctx.lineTo(hipX + 8.5, hipY + 17);
      ctx.quadraticCurveTo(hipX, hipY + 19, hipX - 11 - skirtFlow, hipY + 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Faja y vaina de facón en la cintura (José "Facón Grande" Font)
    if (style.faconSheath) {
      ctx.fillStyle = '#17120e';
      ctx.fillRect(hipX - 6.5, hipY - 1, 13, 3.2);
      ctx.save();
      ctx.translate(hipX - 4, hipY + 1);
      ctx.rotate(-0.48);
      ctx.fillStyle = '#5c4128';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.1;
      ctx.fillRect(-10, -1.6, 14, 3.2);
      ctx.strokeRect(-10, -1.6, 14, 3.2);
      ctx.fillStyle = '#c8a45c';
      ctx.fillRect(3, -2, 3.2, 4);
      ctx.restore();
    }

    // 4. Front Leg + Boot
    this.drawLimbSegment(ctx, hipX, hipY, frontLeg.kx, frontLeg.ky, 4.4, 3.2, style.trousers);
    this.drawLimbSegment(ctx, frontLeg.kx, frontLeg.ky, frontLeg.ax, frontLeg.ay, 3.1, 2.3, style.trousers);
    ctx.fillStyle = '#110e0c';
    ctx.strokeStyle = '#0c0a08';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(frontLeg.ax + 3.2, frontLeg.ay + 1, 5.4, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 5. Flowing Red Anarchist Scarf
    if (style.scarf) {
      const wave = Math.sin(this.worldTime * 8 + x * 0.04) * 2.4;
      const scarfFlow = style.coatFlow ?? 0;
      ctx.fillStyle = style.scarf;
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(shX - 4, shY - 1);
      ctx.lineTo(shX + 5, shY - 1);
      ctx.lineTo(shX + 3, shY + 4);
      ctx.quadraticCurveTo(shX - 8, shY + 6 + wave, shX - 16 - scarfFlow * 1.2, shY + 8 - wave);
      ctx.lineTo(shX - 13, shY + 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 6. Proportioned Head Profile & Cap
    ctx.save();
    ctx.translate(shX + 1, shY - 6.5);
    ctx.rotate(pose.headTilt);
    ctx.strokeStyle = '#120e0b';
    ctx.lineWidth = 1.4;
    ctx.fillStyle = '#e2c19e';
    ctx.beginPath();
    ctx.ellipse(0, 0, 5.8, 6.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Nose & brow profile
    ctx.fillStyle = '#14100e';
    ctx.fillRect(2.2, -1.5, 1.6, 1.6);

    if (style.mustache) {
      ctx.fillStyle = '#1c1511';
      ctx.beginPath();
      ctx.moveTo(1.2, 1.8);
      ctx.quadraticCurveTo(4.2, 1.2, 6.2, 3.0);
      ctx.lineTo(2.0, 3.3);
      ctx.closePath();
      ctx.fill();
    }

    ctx.strokeStyle = style.rimColor;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(0, 0, 5.0, -0.5, 0.7);
    ctx.stroke();

    ctx.strokeStyle = '#120e0b';
    ctx.lineWidth = 1.4;
    if (style.hatStyle === 'cap') {
      if (style.blondHair) {
        ctx.fillStyle = '#c9ae7a';
        ctx.beginPath();
        ctx.arc(-3.5, -1.2, 3.2, 0, Math.PI * 2);
        ctx.arc(3.5, -1.8, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = style.hat;
      ctx.beginPath();
      ctx.moveTo(-6.5, -2.5);
      ctx.quadraticCurveTo(-1, -10.5, 6.8, -3.5);
      ctx.lineTo(10.5, -2);
      ctx.lineTo(-6.5, -1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style.hatStyle === 'chambergo') {
      // Sombrero chambergo criollo de ala ancha (Facón Grande)
      ctx.fillStyle = style.hat;
      ctx.beginPath();
      ctx.moveTo(-11.5, -2.2);
      ctx.quadraticCurveTo(0, -4.6, 11.5, -2.2);
      ctx.lineTo(9.8, -0.4);
      ctx.quadraticCurveTo(0, -2.2, -9.8, -0.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-5.8, -3.2);
      ctx.lineTo(-4.4, -10.2);
      ctx.quadraticCurveTo(0, -11.4, 4.4, -10.2);
      ctx.lineTo(5.8, -3.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#5c422c';
      ctx.fillRect(-5.2, -4.8, 10.4, 1.8);
    } else if (style.hatStyle === 'military_cap') {
      // Gorra militar de campaña del Ejército Argentino (10° de Caballería, 1921)
      ctx.fillStyle = style.hat;
      ctx.beginPath();
      ctx.moveTo(-6.5, -2.5);
      ctx.lineTo(-7.2, -9.2);
      ctx.lineTo(6.8, -10.2);
      ctx.lineTo(6.5, -2.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#181a15';
      ctx.beginPath();
      ctx.moveTo(4.2, -2.6);
      ctx.lineTo(11.4, -1.0);
      ctx.lineTo(4.2, -1.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#c8a45c';
      ctx.fillRect(-0.8, -7.8, 2.2, 2.2);
    } else if (style.hatStyle === 'kepi') {
      ctx.fillStyle = style.hat;
      ctx.beginPath();
      ctx.moveTo(-6.5, -2.5);
      ctx.lineTo(-5.5, -10);
      ctx.lineTo(6, -9);
      ctx.lineTo(6.5, -2.5);
      ctx.lineTo(10.5, -1.2);
      ctx.lineTo(-6.5, -1.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (style.hatStyle === 'top_hat') {
      ctx.fillStyle = style.hat;
      ctx.fillRect(-8.5, -4, 17, 2.2);
      ctx.strokeRect(-8.5, -4, 17, 2.2);
      ctx.fillRect(-5.5, -13.5, 11, 9.5);
      ctx.strokeRect(-5.5, -13.5, 11, 9.5);
      ctx.fillStyle = '#6f261e';
      ctx.fillRect(-5.5, -6, 11, 2);
    } else if (style.hatStyle === 'bowler') {
      ctx.fillStyle = style.hat;
      ctx.fillRect(-8, -3.5, 16, 2);
      ctx.strokeRect(-8, -3.5, 16, 2);
      ctx.beginPath();
      ctx.arc(0, -3.5, 6.2, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
    } else if (style.hatStyle === 'cloche') {
      ctx.fillStyle = style.hat;
      ctx.beginPath();
      ctx.moveTo(-8.5, -2.5);
      ctx.quadraticCurveTo(0, -11.5, 8.5, -2.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#c88c6e';
      ctx.fillRect(-5, -4.5, 10, 2);
    } else if (style.hairBun) {
      ctx.fillStyle = '#241a15';
      ctx.beginPath();
      ctx.arc(-0.5, -1, 6.2, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      // Rodete recogido en la nuca (años 20)
      ctx.beginPath();
      ctx.arc(-6.5, -2.5, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = '#2d251e';
      ctx.beginPath();
      ctx.arc(0, -1, 6.2, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // 7. Front Articulated Arm + Hand / Baton / Armband
    this.drawLimbSegment(ctx, shX, shY + 2, frontArm.ex, frontArm.ey, 3.4, 2.7, style.coatHighlight);
    this.drawLimbSegment(ctx, frontArm.ex, frontArm.ey, frontArm.hx, frontArm.hy, 2.6, 2.1, style.coat);
    if (style.armband === 'liga') {
      const mx = (shX + frontArm.ex) * 0.52;
      const my = (shY + 2 + frontArm.ey) * 0.52;
      ctx.fillStyle = '#74acdf';
      ctx.fillRect(mx - 3.2, my - 2.4, 6.4, 4.8);
      ctx.fillStyle = '#f3ece2';
      ctx.fillRect(mx - 3.2, my - 0.8, 6.4, 1.6);
    }
    ctx.fillStyle = '#e2c19e';
    ctx.strokeStyle = '#120e0b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(frontArm.hx, frontArm.hy, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (style.lantern) {
      // Period brass patrol lantern dangling from the officer's extended hand
      const lx = frontArm.hx + 1.5;
      const ly = frontArm.hy + 3;
      const glow = ctx.createRadialGradient(lx, ly + 5, 1, lx, ly + 5, 16);
      glow.addColorStop(0, 'rgba(255, 214, 120, 0.72)');
      glow.addColorStop(1, 'rgba(224, 159, 62, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(lx, ly + 5, 16, 0, Math.PI * 2);
      ctx.fill();

      // Handle ring + brass cap
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(lx, ly - 1.5, 2.2, Math.PI, 0);
      ctx.stroke();

      ctx.fillStyle = '#d99b38';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.1;
      ctx.fillRect(lx - 3.2, ly + 1, 6.4, 8.5);
      ctx.strokeRect(lx - 3.2, ly + 1, 6.4, 8.5);

      ctx.fillStyle = '#ffe59c';
      ctx.fillRect(lx - 1.8, ly + 2.6, 3.6, 5.2);
    } else if (style.faconBlade) {
      // Hoja plateada de facón criollo en mano al atacar
      const ang = Math.atan2(frontArm.hy - frontArm.ey, frontArm.hx - frontArm.ex) * 0.4;
      ctx.save();
      ctx.translate(frontArm.hx, frontArm.hy);
      ctx.rotate(ang);
      ctx.fillStyle = '#c8a45c';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.2;
      ctx.fillRect(-3, -2, 6, 4);
      ctx.strokeRect(-3, -2, 6, 4);
      ctx.fillStyle = '#e6ecf0';
      ctx.beginPath();
      ctx.moveTo(3, -2);
      ctx.lineTo(19, -0.5);
      ctx.lineTo(15, 2.2);
      ctx.lineTo(3, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (style.rifle) {
      // Period Mauser carbine / long Mauser rifle held forward
      const ang =
        style.aimAngle !== undefined
          ? style.aimAngle
          : Math.atan2(frontArm.hy - frontArm.ey, frontArm.hx - frontArm.ex) * 0.25;
      const stockLen = style.longRifle ? 14 : 11;
      const barrelLen = style.longRifle ? 19 : 13;
      ctx.save();
      ctx.translate(frontArm.hx, frontArm.hy);
      ctx.rotate(ang);
      ctx.fillStyle = '#4f3520';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.2;
      ctx.fillRect(-5, -1.5, stockLen, 4.2);
      ctx.strokeRect(-5, -1.5, stockLen, 4.2);
      ctx.fillStyle = '#2d343d';
      ctx.fillRect(stockLen - 6, -2.2, barrelLen, 2.6);
      ctx.strokeRect(stockLen - 6, -2.2, barrelLen, 2.6);
      ctx.restore();
    } else if (style.broom) {
      // Escoba / palo de madera de La Catalana (en mano al caminar o barrida al golpear)
      const ang = style.broomSwing
        ? 0.05
        : Math.atan2(frontArm.hy - frontArm.ey, frontArm.hx - frontArm.ex) * 0.25 - 0.88;
      ctx.save();
      ctx.translate(frontArm.hx, frontArm.hy);
      ctx.rotate(ang);
      ctx.fillStyle = '#6d4c2f';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.15;
      ctx.fillRect(-10, -1.5, 30, 3);
      ctx.strokeRect(-10, -1.5, 30, 3);
      // Cabezal atado de paja/cerdas
      ctx.fillStyle = '#b8944f';
      ctx.beginPath();
      ctx.moveTo(19, -4.5);
      ctx.lineTo(28, -6.5);
      ctx.lineTo(28, 6.5);
      ctx.lineTo(19, 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (style.baton) {
      const ang = Math.atan2(frontArm.hy - frontArm.ey, frontArm.hx - frontArm.ex);
      ctx.save();
      ctx.translate(frontArm.hx, frontArm.hy);
      ctx.rotate(ang);
      ctx.fillStyle = '#5c4028';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(0, -2, 15, 3.8, 1.5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (style.shield) {
      // Iron-rimmed wooden/steel police shield braced in front
      ctx.fillStyle = '#27313d';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(9.5, hipY - 22, 6, 36, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#758291';
      ctx.fillRect(10.5, hipY - 12, 4, 16);
    }

    if (style.parcel) {
      ctx.fillStyle = '#9c7f5a';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.25;
      ctx.fillRect(frontArm.hx - 4, frontArm.hy - 4, 9, 10);
      ctx.strokeRect(frontArm.hx - 4, frontArm.hy - 4, 9, 10);
      ctx.strokeStyle = '#4a3723';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(frontArm.hx + 0.5, frontArm.hy - 4);
      ctx.lineTo(frontArm.hx + 0.5, frontArm.hy + 6);
      ctx.moveTo(frontArm.hx - 4, frontArm.hy + 1);
      ctx.lineTo(frontArm.hx + 5, frontArm.hy + 1);
      ctx.stroke();
    }

    ctx.restore();
  }

  private drawRotoscopedHorse(
    ctx: CanvasRenderingContext2D,
    hx: number,
    hy: number,
    dir: 1 | -1,
    phase: number,
    coatColor: string
  ): void {
    ctx.save();
    ctx.translate(hx, hy);
    ctx.scale(dir, 1);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const drawHorseLeg = (sx: number, sy: number, ph: number, dark: boolean) => {
      const hipAng = Math.sin(ph) * 0.65;
      const kneeAng = Math.max(0, Math.cos(ph)) * 0.85;
      const kx = sx + Math.sin(hipAng) * 13;
      const ky = sy + Math.cos(hipAng) * 13;
      const ax = kx + Math.sin(hipAng - kneeAng) * 13;
      const ay = ky + Math.cos(hipAng - kneeAng) * 13;
      const col = dark ? '#1f150e' : coatColor;
      this.drawLimbSegment(ctx, sx, sy, kx, ky, 3.8, 2.6, col);
      this.drawLimbSegment(ctx, kx, ky, ax, ay, 2.4, 1.9, col);
    };

    // Far legs
    drawHorseLeg(-17, -25, phase + 0.6, true);
    drawHorseLeg(15, -25, phase + Math.PI + 0.6, true);

    // Flowing tail
    ctx.fillStyle = '#16100c';
    ctx.strokeStyle = '#120e0b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-26, -45);
    ctx.quadraticCurveTo(-42, -38, -37, -21);
    ctx.lineTo(-27, -31);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Muscled body & arched neck/head
    ctx.fillStyle = coatColor;
    ctx.beginPath();
    ctx.moveTo(-26, -24);
    ctx.quadraticCurveTo(-30, -49, -13, -50);
    ctx.lineTo(13, -49);
    ctx.quadraticCurveTo(23, -65, 31, -69);
    ctx.lineTo(41, -56);
    ctx.lineTo(35, -52);
    ctx.lineTo(25, -56);
    ctx.lineTo(20, -24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Near legs
    drawHorseLeg(-15, -25, phase, false);
    drawHorseLeg(17, -25, phase + Math.PI, false);

    ctx.restore();
  }

  private renderAimTrajectory(ctx: CanvasRenderingContext2D): void {
    const useGunAim = (this.act.id === 3 || this.act.id === 6) && this.bulletsLeft > 0;
    if (
      this.horse?.mounted ||
      !this.pointerAim.active ||
      (!useGunAim && this.stones <= 0) ||
      this.moveState === 'hang' ||
      this.moveState === 'climb'
    ) {
      return;
    }
    if (useGunAim) {
      const originX = this.px + PLAYER_W / 2 + this.facing * 14;
      const originY = this.py + (this.crouching ? 16 : 22);
      const dx = this.pointerAim.worldX - originX;
      const dy = this.pointerAim.worldY - originY;
      const dist = Math.hypot(dx, dy) || 1;
      const maxLen = Math.min(dist, 360);
      const ux = dx / dist;
      const uy = dy / dist;

      ctx.save();
      ctx.fillStyle = 'rgba(242, 202, 104, 0.78)';
      for (let d = 24; d <= maxLen; d += 26) {
        ctx.beginPath();
        ctx.arc(originX + ux * d, originY + uy * d, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }
    const originX = this.px + PLAYER_W / 2 + this.facing * 12;
    const originY = this.py + 18;
    const { svx, svy } = this.computeThrowVelocity(this.pointerAim.worldX, this.pointerAim.worldY);

    ctx.save();
    ctx.fillStyle = this.isThrowFatigued()
      ? 'rgba(200, 74, 56, 0.72)'
      : 'rgba(224, 159, 62, 0.55)';
    for (let i = 1; i <= 7; i++) {
      const t = i * 0.07;
      const px = originX + svx * t;
      const py = originY + svy * t + 0.5 * (GRAVITY * 0.65) * t * t;
      if (py > 602) break;
      ctx.beginPath();
      ctx.arc(px, py, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private renderThrownStones(ctx: CanvasRenderingContext2D): void {
    for (const s of this.thrownStones) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.fillStyle = '#8b8075';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-5, -3);
      ctx.lineTo(3, -5);
      ctx.lineTo(6, 2);
      ctx.lineTo(-2, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  private renderHazards(ctx: CanvasRenderingContext2D): void {
    if (!this.act.hazards) return;
    for (const hz of this.act.hazards) {
      ctx.save();
      if (hz.kind === 'barbed_wire' && (this.act.id === 2 || this.act.id === 4)) {
        // Alambrado de campo patagónico: postes rústicos de madera + hilos horizontales tensos con púas discretas
        const baseY = hz.y + hz.h;
        const postTop = hz.y - 10;
        const postH = baseY - postTop;

        // Sombra suave en el ripio
        ctx.fillStyle = 'rgba(12, 10, 8, 0.25)';
        ctx.fillRect(hz.x, baseY - 2, hz.w, 3);

        // Hilos horizontales tensos
        const strands = 4;
        for (let s = 0; s < strands; s++) {
          const wy = postTop + 6 + s * ((postH - 12) / (strands - 1));
          ctx.strokeStyle = s === 0 ? '#9aa5ae' : '#7f8a93';
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(hz.x + 3, wy);
          ctx.lineTo(hz.x + hz.w - 3, wy);
          ctx.stroke();
          // Pequeños nudos / púas discretas a lo largo del hilo
          ctx.strokeStyle = '#c4cdd4';
          ctx.lineWidth = 1;
          for (let bx = hz.x + 14; bx < hz.x + hz.w - 10; bx += 16) {
            ctx.beginPath();
            ctx.moveTo(bx - 1.5, wy - 2.2);
            ctx.lineTo(bx + 1.5, wy + 2.2);
            ctx.moveTo(bx + 1.5, wy - 2.2);
            ctx.lineTo(bx - 1.5, wy + 2.2);
            ctx.stroke();
          }
        }

        // Varilla intermedia fina de madera
        ctx.strokeStyle = '#14100d';
        ctx.lineWidth = 1.2;
        ctx.fillStyle = '#5c4631';
        const midX = hz.x + hz.w / 2 - 1.5;
        ctx.fillRect(midX, postTop + 3, 3, postH - 5);
        ctx.strokeRect(midX, postTop + 3, 3, postH - 5);

        // Postes esquineros rústicos clavados en la tierra
        ctx.fillStyle = '#473422';
        ctx.fillRect(hz.x + 1, postTop, 6, postH);
        ctx.strokeRect(hz.x + 1, postTop, 6, postH);
        ctx.fillRect(hz.x + hz.w - 7, postTop, 6, postH);
        ctx.strokeRect(hz.x + hz.w - 7, postTop, 6, postH);

        // Puntal diagonal sutil en el primer poste
        ctx.strokeStyle = '#3b2b1c';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(hz.x + 6, postTop + 10);
        ctx.lineTo(hz.x + 18, baseY);
        ctx.stroke();
      } else if (hz.kind === 'dry_gully') {
        // Zanjón / cañadón seco en el ripio patagónico con pasto seco en los bordes
        const groundY = hz.y + hz.h;
        const depth = 22;

        // Corte oscuro erosionado en el suelo
        ctx.fillStyle = '#18120d';
        ctx.beginPath();
        ctx.moveTo(hz.x, groundY);
        ctx.lineTo(hz.x + 10, groundY + depth);
        ctx.lineTo(hz.x + hz.w - 10, groundY + depth);
        ctx.lineTo(hz.x + hz.w, groundY);
        ctx.closePath();
        ctx.fill();

        // Taludes de arcilla ocre seca y grietas
        ctx.fillStyle = '#3b2e22';
        ctx.beginPath();
        ctx.moveTo(hz.x, groundY);
        ctx.lineTo(hz.x + 12, groundY + depth - 4);
        ctx.lineTo(hz.x + 18, groundY + depth - 4);
        ctx.lineTo(hz.x + 8, groundY);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(hz.x + hz.w, groundY);
        ctx.lineTo(hz.x + hz.w - 12, groundY + depth - 4);
        ctx.lineTo(hz.x + hz.w - 18, groundY + depth - 4);
        ctx.lineTo(hz.x + hz.w - 8, groundY);
        ctx.closePath();
        ctx.fill();

        // Borde superior en tinta y piedritas en el fondo
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(hz.x - 2, groundY);
        ctx.lineTo(hz.x + 10, groundY + depth);
        ctx.lineTo(hz.x + hz.w - 10, groundY + depth);
        ctx.lineTo(hz.x + hz.w + 2, groundY);
        ctx.stroke();

        ctx.fillStyle = '#5a4d3f';
        for (let px = hz.x + 18; px < hz.x + hz.w - 16; px += 15) {
          ctx.fillRect(px, groundY + depth - 5, 5, 2.5);
        }

        // Matas bajas de coirón seco en ambos bordes del zanjón (inclinadas por el viento)
        const lean = this.windDir * (1.2 + this.windStrength * 4);
        const drawTuft = (tx: number) => {
          ctx.strokeStyle = '#9b865c';
          ctx.lineWidth = 1.4;
          for (let b = -2; b <= 2; b++) {
            ctx.beginPath();
            ctx.moveTo(tx + b * 2, groundY + 1);
            ctx.lineTo(tx + b * 3.5 + lean, groundY - 8 - (2 - Math.abs(b)) * 2);
            ctx.stroke();
          }
        };
        drawTuft(hz.x - 2);
        drawTuft(hz.x + 7);
        drawTuft(hz.x + hz.w - 7);
        drawTuft(hz.x + hz.w + 2);
      } else if (hz.kind === 'meltwater_ford') {
        // Vado amplio de arroyo de deshielo y pedregal cordillerano cortado en el suelo (groundY = 600)
        const groundY = hz.y + hz.h;
        const ink = '#120e0b';
        const approach = Math.min(150, Math.floor(hz.w * 0.2));
        const waterStart = hz.x + approach;
        const waterEnd = hz.x + hz.w - approach;
        const bedDepth = 25;
        const waterSurfaceY = groundY + 8;

        // 1. Orilla lejana hundida (talud húmedo oscuro detrás del agua)
        ctx.fillStyle = '#251e18';
        ctx.beginPath();
        ctx.moveTo(waterStart - 4, groundY + 4);
        ctx.quadraticCurveTo(waterStart + 18, groundY + 7, waterStart + 36, waterSurfaceY + 1);
        ctx.lineTo(waterEnd - 36, waterSurfaceY + 1);
        ctx.quadraticCurveTo(waterEnd - 18, groundY + 7, waterEnd + 4, groundY + 4);
        ctx.lineTo(waterEnd + 16, groundY + bedDepth);
        ctx.lineTo(waterStart - 16, groundY + bedDepth);
        ctx.closePath();
        ctx.fill();

        // Borde superior de la orilla opuesta del cauce (corte orgánico bajo la cota del camino)
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(waterStart + 6, groundY + 6);
        ctx.lineTo(waterStart + 34, waterSurfaceY + 1);
        ctx.lineTo(waterEnd - 34, waterSurfaceY + 1);
        ctx.lineTo(waterEnd - 6, groundY + 6);
        ctx.stroke();

        // 2. Pedregal de entrada y salida (~150 px a cada lado) descendiendo suavemente hacia el agua
        const drawPedregalApproach = (side: 'left' | 'right') => {
          const sx = side === 'left' ? hz.x : waterEnd;
          const ex = side === 'left' ? waterStart : hz.x + hz.w;
          const yOuter = groundY;
          const yInner = groundY + 6;
          const yLeft = side === 'left' ? yOuter : yInner;
          const yRight = side === 'left' ? yInner : yOuter;

          // Cinta inclinada de ripio ocre que oscurece hacia la humedad de la orilla
          const slopeGrad = ctx.createLinearGradient(sx, 0, ex, 0);
          if (side === 'left') {
            slopeGrad.addColorStop(0, '#75664e');
            slopeGrad.addColorStop(0.65, '#594e3f');
            slopeGrad.addColorStop(1, '#362e25');
          } else {
            slopeGrad.addColorStop(0, '#362e25');
            slopeGrad.addColorStop(0.35, '#594e3f');
            slopeGrad.addColorStop(1, '#75664e');
          }
          ctx.fillStyle = slopeGrad;
          ctx.beginPath();
          ctx.moveTo(sx, yLeft);
          ctx.lineTo(ex, yRight);
          ctx.lineTo(ex, yRight + 10);
          ctx.lineTo(sx, yLeft + 10);
          ctx.closePath();
          ctx.fill();

          // Tinta superior del camino descendiendo hacia el vado
          ctx.strokeStyle = '#14110e';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(sx, yLeft);
          ctx.lineTo(ex, yRight);
          ctx.stroke();

          // Grava fina y cantos rodados de varios tamaños incrustados en el terreno
          const tones = ['#6a6258', '#524b43', '#7a7165', '#423d37'];
          let seed = Math.abs(Math.floor(sx * 0.31 + (side === 'left' ? 19 : 73)));
          for (let gx = sx + 8; gx < ex - 6; gx += 11) {
            seed = (seed * 47 + 23) % 109;
            const t = (gx - sx) / Math.max(1, ex - sx);
            const surfY = yLeft + (yRight - yLeft) * t;
            // Grava pequeña
            ctx.fillStyle = seed % 2 === 0 ? 'rgba(130, 120, 108, 0.55)' : 'rgba(40, 34, 28, 0.55)';
            ctx.fillRect(gx, surfY + 3 + (seed % 11), 3 + (seed % 3), 1.8);

            // Cantos rodados incrustados cada ~22 px
            if (seed % 3 !== 0) {
              const rx = 4.2 + (seed % 9);
              const ry = 2.4 + (seed % 4) * 0.7;
              const cy = surfY + 2.5 + (seed % 8);
              ctx.fillStyle = tones[seed % tones.length];
              ctx.strokeStyle = ink;
              ctx.lineWidth = 1.25;
              ctx.beginPath();
              ctx.ellipse(gx + 3, cy, rx, ry, ((seed % 5) - 2) * 0.08, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
              if (rx >= 8) {
                ctx.fillStyle = 'rgba(218, 208, 194, 0.24)';
                ctx.beginPath();
                ctx.ellipse(gx + 1.5, cy - ry * 0.38, rx * 0.52, ry * 0.34, 0, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
        };
        drawPedregalApproach('left');
        drawPedregalApproach('right');

        // 3. Taludes de tierra húmeda oscura en las orillas y fondo del lecho hundido
        ctx.fillStyle = '#201913';
        ctx.beginPath();
        ctx.moveTo(waterStart, groundY + 6);
        ctx.lineTo(waterStart + 24, groundY + bedDepth);
        ctx.lineTo(waterEnd - 24, groundY + bedDepth);
        ctx.lineTo(waterEnd, groundY + 6);
        ctx.lineTo(waterEnd - 16, groundY + 12);
        ctx.lineTo(waterStart + 16, groundY + 12);
        ctx.closePath();
        ctx.fill();

        // Contorno del talud izquierdo y derecho
        ctx.fillStyle = '#2f251c';
        ctx.beginPath();
        ctx.moveTo(waterStart - 2, groundY + 6);
        ctx.lineTo(waterStart + 24, groundY + bedDepth);
        ctx.lineTo(waterStart + 32, groundY + bedDepth);
        ctx.lineTo(waterStart + 8, groundY + 7);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(waterEnd + 2, groundY + 6);
        ctx.lineTo(waterEnd - 24, groundY + bedDepth);
        ctx.lineTo(waterEnd - 32, groundY + bedDepth);
        ctx.lineTo(waterEnd - 8, groundY + 7);
        ctx.closePath();
        ctx.fill();

        // 4. Cantos rodados sumergidos en el fondo del lecho (antes de la lámina de agua)
        const bedTones = ['#494540', '#3b3733', '#565049'];
        let bSeed = Math.abs(Math.floor(hz.x * 0.23));
        for (let px = waterStart + 22; px < waterEnd - 22; px += 20) {
          bSeed = (bSeed * 37 + 19) % 97;
          const rx = 5 + (bSeed % 6);
          const ry = 2.6 + (bSeed % 3) * 0.6;
          const py = groundY + 14 + (bSeed % 8);
          ctx.fillStyle = bedTones[bSeed % bedTones.length];
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.ellipse(px, py, rx, ry, ((bSeed % 5) - 2) * 0.06, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // 5. Lámina de agua azul-grisácea translúcida de deshielo hundida bajo el camino
        const waterGrad = ctx.createLinearGradient(0, waterSurfaceY, 0, groundY + bedDepth);
        waterGrad.addColorStop(0, 'rgba(104, 152, 178, 0.56)');
        waterGrad.addColorStop(0.55, 'rgba(62, 104, 128, 0.68)');
        waterGrad.addColorStop(1, 'rgba(34, 60, 78, 0.78)');
        ctx.fillStyle = waterGrad;
        ctx.beginPath();
        ctx.moveTo(waterStart + 6, waterSurfaceY);
        ctx.lineTo(waterEnd - 6, waterSurfaceY);
        ctx.lineTo(waterEnd - 22, groundY + bedDepth - 1);
        ctx.lineTo(waterStart + 22, groundY + bedDepth - 1);
        ctx.closePath();
        ctx.fill();

        // 6. Líneas finas animadas de corriente fría
        ctx.lineCap = 'round';
        for (let rx = waterStart + 20; rx < waterEnd - 30; rx += 30) {
          const shift = Math.sin(this.worldTime * 4.4 + rx * 0.045) * 4.5;
          const ry = waterSurfaceY + 3 + ((rx * 5) % 10);
          ctx.strokeStyle = 'rgba(218, 236, 246, 0.52)';
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(rx + shift, ry);
          ctx.quadraticCurveTo(rx + shift + 9, ry - 1.3, rx + shift + 18, ry);
          ctx.stroke();
        }

        // 7. Piedras redondeadas semi-sumergidas adentro del agua + espuma blanca y brillos alrededor
        const emergentTones = ['#6b6359', '#5a534b', '#787066'];
        let eSeed = Math.abs(Math.floor(hz.x * 0.41 + 11));
        for (let ex = waterStart + 34; ex < waterEnd - 34; ex += 44) {
          eSeed = (eSeed * 53 + 29) % 113;
          const rx = 7.5 + (eSeed % 6);
          const ry = 4.2 + (eSeed % 3);
          const cy = waterSurfaceY + 2 + (eSeed % 9);

          // Mitad inferior oscura bajo la línea del agua y lomo superior emergente con tinta #120e0b
          ctx.fillStyle = emergentTones[eSeed % emergentTones.length];
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.ellipse(ex, cy, rx, ry, ((eSeed % 5) - 2) * 0.06, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Corona seca/iluminada en la parte superior que sobresale del agua
          ctx.fillStyle = 'rgba(220, 212, 200, 0.28)';
          ctx.beginPath();
          ctx.ellipse(ex - 1, cy - ry * 0.38, rx * 0.56, ry * 0.34, 0, 0, Math.PI * 2);
          ctx.fill();

          // Base inferior velada bajo el agua fría para remarcar que está semi-sumergida
          ctx.fillStyle = 'rgba(42, 78, 100, 0.44)';
          ctx.beginPath();
          ctx.ellipse(ex, cy + ry * 0.16, rx + 0.4, ry * 0.78, 0, 0, Math.PI);
          ctx.fill();

          // Espuma blanca y pequeños brillos alrededor de la piedra en el agua
          const foamPulse = Math.sin(this.worldTime * 5.2 + ex * 0.08) * 1.4;
          ctx.strokeStyle = 'rgba(236, 247, 253, 0.78)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(ex, cy + 1, rx + 2.2, 0.15 * Math.PI, 0.88 * Math.PI);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(240, 250, 255, 0.62)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(ex + rx + 2, cy + 1);
          ctx.quadraticCurveTo(ex + rx + 8 + foamPulse, cy + 2.5, ex + rx + 14 + foamPulse, cy + 1.5);
          ctx.stroke();
        }

        // 8. Contorno inferior del lecho hundido y piedras húmedas de primer plano
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.45;
        ctx.beginPath();
        ctx.moveTo(waterStart, groundY + 6);
        ctx.lineTo(waterStart + 24, groundY + bedDepth);
        ctx.lineTo(waterEnd - 24, groundY + bedDepth);
        ctx.lineTo(waterEnd, groundY + 6);
        ctx.stroke();

        // Pequeños cantos húmedos y matitas ralas de coirón solo en las orillas exteriores del pedregal
        const lean = this.windDir * (1.2 + this.windStrength * 4);
        for (const edgeX of [hz.x + 4, hz.x + hz.w - 6]) {
          ctx.strokeStyle = '#8b764c';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(edgeX, groundY + 1);
          ctx.lineTo(edgeX - 3 + lean, groundY - 7);
          ctx.moveTo(edgeX + 3, groundY + 1);
          ctx.lineTo(edgeX + 3 + lean * 1.1, groundY - 8);
          ctx.stroke();
        }
      } else if (hz.kind === 'barbed_wire') {
        // Wooden stakes + coiled steel wire (Act I & Act III unchanged)
        ctx.strokeStyle = '#120e0b';
        ctx.lineWidth = 1.4;
        ctx.fillStyle = '#4a3726';
        for (let sx = hz.x + 4; sx < hz.x + hz.w; sx += 24) {
          ctx.fillRect(sx, hz.y + 4, 4, hz.h - 4);
          ctx.strokeRect(sx, hz.y + 4, 4, hz.h - 4);
        }
        ctx.strokeStyle = '#8b95a2';
        ctx.lineWidth = 1.6;
        const coils = Math.max(4, Math.floor(hz.w / 11));
        for (let i = 0; i < coils; i++) {
          const cx = hz.x + (i + 0.5) * (hz.w / coils);
          const cy = hz.y + hz.h * 0.45;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 7, hz.h * 0.42, 0.2, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        // Beagle ice-water abyss hazard below cliff edge
        const g = ctx.createLinearGradient(0, hz.y, 0, hz.y + hz.h);
        g.addColorStop(0, 'rgba(30, 56, 78, 0.72)');
        g.addColorStop(1, 'rgba(10, 20, 30, 0.96)');
        ctx.fillStyle = g;
        ctx.fillRect(hz.x, hz.y, hz.w, hz.h);
      }
      ctx.restore();
    }
  }

  private renderKeyDrops(ctx: CanvasRenderingContext2D): void {
    for (const kd of this.keyDrops) {
      if (kd.collected) continue;
      const bob = Math.sin(this.worldTime * 4 + kd.bobOffset) * 3;
      const kx = kd.x;
      const ky = kd.y - 12 + bob;
      ctx.save();
      const glow = ctx.createRadialGradient(kx, ky, 2, kx, ky, 18);
      glow.addColorStop(0, 'rgba(232, 185, 72, 0.55)');
      glow.addColorStop(1, 'rgba(232, 185, 72, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(kx, ky, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#e8b948';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(kx - 5, ky, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(kx, ky - 1.8, 12, 3.6);
      ctx.strokeRect(kx, ky - 1.8, 12, 3.6);
      ctx.fillRect(kx + 7, ky + 1.8, 2.2, 4);
      ctx.fillRect(kx + 10, ky + 1.8, 2.2, 4);
      this.drawFloatingBeacon(ctx, kx, ky - 14, '#e8b948');
      ctx.restore();
    }
  }

  private renderAct3MachineGunPost(ctx: CanvasRenderingContext2D): void {
    if (this.act.id !== 3) return;
    const ink = '#120e0b';
    const groundY = 600;
    const cleared = this.act3MgCleared;

    ctx.save();

    // Helper local para dibujar bolsas de arpillera reales con pliegues, costuras y extremos atados
    const drawBurlapBag = (bx: number, by: number, bw: number, bh: number, fill: string, seamOffset = 0) => {
      const midY = by + bh * 0.5;
      ctx.fillStyle = fill;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx + 2, by + 2.5);
      ctx.quadraticCurveTo(bx + bw * 0.5, by - 1.5, bx + bw - 2, by + 2.5);
      ctx.quadraticCurveTo(bx + bw + 1.5, midY, bx + bw - 2, by + bh - 1.5);
      ctx.quadraticCurveTo(bx + bw * 0.5, by + bh + 1, bx + 2, by + bh - 1.5);
      ctx.quadraticCurveTo(bx - 1.5, midY, bx + 2, by + 2.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Sombra inferior y pliegues de la arpillera
      ctx.fillStyle = 'rgba(18, 14, 11, 0.22)';
      ctx.beginPath();
      ctx.moveTo(bx + 3, midY + 1);
      ctx.quadraticCurveTo(bx + bw * 0.5, by + bh - 0.5, bx + bw - 3, midY + 1);
      ctx.lineTo(bx + bw - 3, by + bh - 2);
      ctx.quadraticCurveTo(bx + bw * 0.5, by + bh + 0.5, bx + 3, by + bh - 2);
      ctx.closePath();
      ctx.fill();

      // Pliegues y costura lateral de hilo oscuro
      ctx.strokeStyle = 'rgba(26, 20, 14, 0.62)';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(bx + 4 + seamOffset, by + 3.5);
      ctx.quadraticCurveTo(bx + 6 + seamOffset, midY, bx + 4 + seamOffset, by + bh - 3.5);
      ctx.moveTo(bx + bw * 0.48, by + 2.5);
      ctx.quadraticCurveTo(bx + bw * 0.53, midY, bx + bw * 0.49, by + bh - 3);
      ctx.stroke();
    };

    // 1) Planchada ferroviaria de durmientes de quebracho y sombra sobre el ripio (x: 4466..4578)
    ctx.fillStyle = 'rgba(10, 9, 8, 0.45)';
    ctx.fillRect(4466, groundY - 4, 112, 6);
    ctx.fillStyle = '#3b2c1f';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.fillRect(4468, groundY - 9, 106, 9);
    ctx.strokeRect(4468, groundY - 9, 106, 9);
    ctx.strokeStyle = '#241a12';
    ctx.lineWidth = 1.1;
    for (let sx = 4484; sx < 4570; sx += 18) {
      ctx.beginPath();
      ctx.moveTo(sx, groundY - 9);
      ctx.lineTo(sx, groundY);
      ctx.stroke();
    }

    // 2) Caja lateral verde oliva de municiones con herrajes y cinta de balas de bronce curvada al arma
    const ammoX = 4506;
    const ammoY = groundY - 29;
    ctx.fillStyle = '#404a32';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.fillRect(ammoX, ammoY, 24, 20);
    ctx.strokeRect(ammoX, ammoY, 24, 20);
    // Listón de refuerzo y tapa entreabierta
    ctx.fillStyle = '#313926';
    ctx.fillRect(ammoX - 1, ammoY, 26, 4.5);
    ctx.strokeRect(ammoX - 1, ammoY, 26, 4.5);
    ctx.fillStyle = '#8b6f38';
    ctx.fillRect(ammoX + 10, ammoY + 5, 4, 5);
    // Cinta de balas de bronce curvándose desde la caja hacia el cajón de mecanismos
    ctx.strokeStyle = '#2d261c';
    ctx.lineWidth = 5.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ammoX + 12, ammoY + 2);
    ctx.quadraticCurveTo(4519, groundY - 40, 4512, 554);
    ctx.stroke();
    ctx.strokeStyle = '#d0a64b';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(ammoX + 12, ammoY + 2);
    ctx.quadraticCurveTo(4519, groundY - 40, 4512, 554);
    ctx.stroke();
    // Cartuchos individuales y puntas cobrizas a lo largo de la cinta
    for (let t = 0.08; t <= 0.92; t += 0.14) {
      const u = 1 - t;
      const bx = u * u * (ammoX + 12) + 2 * u * t * 4519 + t * t * 4512;
      const by = u * u * (ammoY + 2) + 2 * u * t * (groundY - 40) + t * t * 554;
      ctx.fillStyle = '#b48732';
      ctx.fillRect(bx - 3, by - 1.2, 5.5, 2.4);
      ctx.fillStyle = '#995830';
      ctx.fillRect(bx - 4.5, by - 0.9, 2, 1.8);
    }

    // 3) Trípode de hierro articulado Modelo Argentino 1909 con patas remachadas y elevación en bronce
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(4508, 559);
    ctx.lineTo(4488, groundY - 9);
    ctx.moveTo(4508, 559);
    ctx.lineTo(4534, groundY - 9);
    ctx.moveTo(4508, 559);
    ctx.lineTo(4522, groundY - 9);
    ctx.stroke();
    ctx.strokeStyle = '#2d343b';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(4508, 559);
    ctx.lineTo(4488, groundY - 9);
    ctx.moveTo(4508, 559);
    ctx.lineTo(4534, groundY - 9);
    ctx.moveTo(4508, 559);
    ctx.lineTo(4522, groundY - 9);
    ctx.stroke();
    // Barra transversal y zapatas con remaches
    ctx.strokeStyle = '#20252b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(4497, 577);
    ctx.lineTo(4527, 577);
    ctx.stroke();
    ctx.fillStyle = '#9da6ae';
    for (const [rx, ry] of [
      [4508, 559],
      [4497, 577],
      [4527, 577],
      [4488, groundY - 10],
      [4534, groundY - 10],
    ]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Horquilla giratoria y tornillo/arco de elevación en bronce/latón
    ctx.fillStyle = '#b89143';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.fillRect(4504, 554, 9, 8);
    ctx.strokeRect(4504, 554, 9, 8);
    ctx.fillStyle = '#d6ae5a';
    ctx.fillRect(4514, 557, 4, 11);
    ctx.strokeRect(4514, 557, 4, 11);
    ctx.beginPath();
    ctx.arc(4516, 569, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 4) Parapeto de bolsas de arpillera reales apiladas de forma trabada (en tonos ocre/tostado)
    // Hilera inferior
    drawBurlapBag(4470, groundY - 21, 25, 13, '#8b7657', 1);
    drawBurlapBag(4493, groundY - 21, 24, 13, '#7d6a4e', 2);
    // Hilera media trabada
    drawBurlapBag(4475, groundY - 32, 24, 12, '#9e8867', 1.5);
    drawBurlapBag(4497, groundY - 32, 22, 12, '#8b7657', 0.5);
    // Hilera superior coronando el parapeto
    drawBurlapBag(4482, groundY - 42, 25, 11, '#9e8867', 2);

    // 5) Grupo de la Maxim/Vickers Modelo 1909 pivoteando en (4510, 552)
    // Boca exacta cuando activa en (4470, 552); al ser silenciada, el cañón cae levemente hacia abajo
    ctx.save();
    ctx.translate(4510, 552);
    if (cleared) {
      ctx.rotate(-0.24);
    }

    // Escudo blindado frontal inclinado de acero con remaches
    ctx.fillStyle = '#404850';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-14, -17);
    ctx.lineTo(-8, -17);
    ctx.lineTo(-11, 15);
    ctx.lineTo(-17, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#8b949c';
    for (const [rx, ry] of [
      [-11, -13],
      [-12.2, -1],
      [-13.5, 11],
    ]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Caño sobresaliente + apagallamas cónico (extremo izquierdo en x = -40 -> mundo 4470)
    ctx.fillStyle = '#1b1f24';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.fillRect(-37, -2, 6, 4);
    ctx.strokeRect(-37, -2, 6, 4);
    ctx.fillStyle = '#2d333a';
    ctx.beginPath();
    ctx.moveTo(-40, -3.5);
    ctx.lineTo(-36, -1.8);
    ctx.lineTo(-36, 1.8);
    ctx.lineTo(-40, 3.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Camisa gruesa cilíndrica de enfriamiento por agua con gradiente metálico y aros de bronce
    const jacketGrad = ctx.createLinearGradient(0, -5.5, 0, 5.5);
    jacketGrad.addColorStop(0, '#505962');
    jacketGrad.addColorStop(0.45, '#2b3137');
    jacketGrad.addColorStop(1, '#191d22');
    ctx.fillStyle = jacketGrad;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.fillRect(-32, -5.5, 25, 11);
    ctx.strokeRect(-32, -5.5, 25, 11);
    // Aros de bronce en los extremos de la camisa
    ctx.fillStyle = '#c49a45';
    ctx.fillRect(-32, -6, 3.2, 12);
    ctx.strokeRect(-32, -6, 3.2, 12);
    ctx.fillRect(-10, -6, 3.2, 12);
    ctx.strokeRect(-10, -6, 3.2, 12);
    // Nervaduras de refuerzo
    ctx.strokeStyle = 'rgba(18, 14, 11, 0.55)';
    ctx.lineWidth = 1;
    for (let rx = -26; rx <= -13; rx += 4) {
      ctx.beginPath();
      ctx.moveTo(rx, -4.5);
      ctx.lineTo(rx, 4.5);
      ctx.stroke();
    }

    // Cajón de mecanismos, mira abatible, palanca lateral en bronce y doble empuñadura trasera
    ctx.fillStyle = '#22272d';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.fillRect(-7, -6.5, 22, 13);
    ctx.strokeRect(-7, -6.5, 22, 13);
    // Alza abatible superior
    ctx.fillStyle = '#363d45';
    ctx.fillRect(-3, -10.5, 3, 4);
    ctx.strokeRect(-3, -10.5, 3, 4);
    // Palanca de carga en bronce
    ctx.fillStyle = '#c49a45';
    ctx.fillRect(3, -1.5, 7, 3);
    ctx.strokeRect(3, -1.5, 7, 3);
    // Doble empuñadura trasera (spade grips) hacia el artillero
    ctx.strokeStyle = '#1b1f24';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(15, -3.5);
    ctx.lineTo(22, -6.5);
    ctx.moveTo(15, 3.5);
    ctx.lineTo(22, 6.5);
    ctx.moveTo(22, -7);
    ctx.lineTo(22, 7);
    ctx.stroke();

    ctx.restore();

    // Hilo tenue de humo gris saliendo de la camisa de agua y del caño inclinado al quedar silenciada
    if (cleared) {
      ctx.strokeStyle = 'rgba(205, 208, 212, 0.42)';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const sway = Math.sin(this.worldTime * 3.2) * 3.5;
      ctx.moveTo(4492, 545);
      ctx.quadraticCurveTo(4488 + sway, 530, 4493 - sway * 0.6, 514);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const t = (this.worldTime * 0.62 + i * 0.25) % 1;
        ctx.fillStyle = `rgba(196, 200, 205, ${(1 - t) * 0.34})`;
        ctx.beginPath();
        ctx.arc(
          4490 + Math.sin(this.worldTime * 2.4 + i * 1.4) * 4,
          544 - t * 34,
          2.6 + t * 5.2,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    }

    ctx.restore();
  }

  private renderTrainBurstTelegraph(ctx: CanvasRenderingContext2D): void {
    if (this.act.id !== 3 || this.trainBurst.state === 'cooldown' || this.act3MgCleared) return;
    const tb = this.trainBurst;
    ctx.save();
    if (tb.state === 'telegraph') {
      const pulse = 0.45 + 0.45 * Math.sin(this.worldTime * 22);
      ctx.strokeStyle = `rgba(224, 72, 52, ${(0.28 + pulse * 0.34).toFixed(2)})`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.moveTo(tb.gunX, tb.gunY);
      ctx.lineTo(tb.gunX + tb.dir * 1450, tb.gunY);
      ctx.stroke();
      ctx.setLineDash([]);

      const glow = ctx.createRadialGradient(tb.gunX, tb.gunY, 2, tb.gunX, tb.gunY, 22);
      glow.addColorStop(0, `rgba(255, 196, 92, ${(0.55 + pulse * 0.4).toFixed(2)})`);
      glow.addColorStop(1, 'rgba(224, 72, 52, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(tb.gunX, tb.gunY, 22, 0, Math.PI * 2);
      ctx.fill();
    } else if (tb.state === 'firing') {
      const glow = ctx.createRadialGradient(tb.gunX, tb.gunY, 2, tb.gunX, tb.gunY, 24);
      glow.addColorStop(0, 'rgba(255, 240, 175, 0.92)');
      glow.addColorStop(1, 'rgba(242, 130, 52, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(tb.gunX, tb.gunY, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private renderBullets(ctx: CanvasRenderingContext2D): void {
    for (const b of this.bullets) {
      if (!b.active) continue;
      ctx.save();
      const tailX = b.x - b.vx * 0.022;
      const tailY = b.y - b.vy * 0.022;
      ctx.strokeStyle = b.fromPlayer
        ? 'rgba(245, 212, 120, 0.85)'
        : b.fromTrain
          ? 'rgba(235, 118, 72, 0.82)'
          : 'rgba(242, 180, 92, 0.72)';
      ctx.lineWidth = b.fromPlayer ? 2.8 : 2.4;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.fromPlayer ? 3.1 : 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  private renderBombProjectile(ctx: CanvasRenderingContext2D): void {
    if (!this.bombProjectile || !this.bombProjectile.active) return;
    ctx.save();
    if (this.act.id === 6) {
      ctx.translate(this.bombProjectile.x, this.bombProjectile.y);
      ctx.rotate(this.worldTime * 8);
      ctx.fillStyle = '#9c7f5a';
      ctx.strokeStyle = '#120e0b';
      ctx.lineWidth = 1.5;
      ctx.fillRect(-7, -6, 14, 12);
      ctx.strokeRect(-7, -6, 14, 12);
      ctx.strokeStyle = '#4a3723';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(0, 6);
      ctx.moveTo(-7, 0);
      ctx.lineTo(7, 0);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#191716';
      ctx.strokeStyle = '#100d0b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(this.bombProjectile.x, this.bombProjectile.y, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f2a43b';
      ctx.beginPath();
      ctx.arc(this.bombProjectile.x - 3, this.bombProjectile.y - 7, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private renderParticles(ctx: CanvasRenderingContext2D): void {
    for (const p of this.particles) {
      const ratio = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = ratio;
      if (p.kind === 'spark') {
        const tailScale = 0.028;
        const tx = p.x - p.vx * tailScale;
        const ty = p.y - p.vy * tailScale;
        ctx.lineCap = 'round';
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size * 1.4;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.fillStyle = p.glowColor || '#fff6db';
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, p.size * 0.7), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'chip') {
        ctx.translate(p.x, p.y);
        ctx.rotate((p.x + p.y) * 0.15);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size * 0.65, -p.size * 0.45, p.size * 1.3, p.size * 0.9);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private renderCallouts(ctx: CanvasRenderingContext2D): void {
    for (const c of this.callouts) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, c.life / (c.maxLife * 0.45));
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#100d0b';
      ctx.lineWidth = 3;
      ctx.strokeText(c.text, c.x, c.y);
      ctx.fillStyle = c.color;
      ctx.fillText(c.text, c.x, c.y);
      ctx.restore();
    }
  }

  private renderSearchlights(ctx: CanvasRenderingContext2D): void {
    for (const sl of this.act.searchlights) {
      const angle =
        (sl.minAngle + sl.maxAngle) / 2 +
        Math.sin(this.searchlightTime * sl.sweepSpeed + (sl.phase || 0)) *
          ((sl.maxAngle - sl.minAngle) / 2);
      const hitX = sl.originX + Math.tan(angle) * (sl.groundY - sl.originY);

      ctx.save();
      const disabled = this.disabledSearchlightIds.has(sl.id);
      ctx.fillStyle = '#141c24';
      ctx.strokeStyle = '#0d1218';
      ctx.lineWidth = 1.6;
      ctx.fillRect(sl.originX - 18, sl.originY - 26, 36, sl.groundY - sl.originY + 26);
      ctx.strokeRect(sl.originX - 18, sl.originY - 26, 36, sl.groundY - sl.originY + 26);

      if (disabled) {
        ctx.fillStyle = '#242c35';
        ctx.beginPath();
        ctx.arc(sl.originX, sl.originY - 12, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        continue;
      }

      const grad = ctx.createLinearGradient(sl.originX, sl.originY, hitX, sl.groundY);
      grad.addColorStop(0, 'rgba(232, 200, 125, 0.36)');
      grad.addColorStop(1, 'rgba(232, 200, 125, 0.08)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sl.originX - 8, sl.originY);
      ctx.lineTo(sl.originX + 8, sl.originY);
      ctx.lineTo(hitX + sl.beamWidth / 2, sl.groundY);
      ctx.lineTo(hitX - sl.beamWidth / 2, sl.groundY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  private renderAmbient(
    ctx: CanvasRenderingContext2D,
    viewW: number,
    viewH: number,
    offsetY: number
  ): void {
    ctx.save();

    if (this.act.id === 1 || this.act.id === 2 || this.act.id === 3 || this.act.id === 4) {
      // Actos I–IV: Estepa patagónica y cordillera — polvo seco, briznas y líneas finas de viento en horizontal
      const wStr =
        this.act.id === 3 || this.act.id === 4
          ? 0.16 + 0.08 * Math.sin(this.worldTime * 0.8)
          : this.windStrength;
      for (const p of this.weatherParticles) {
        ctx.globalAlpha = Math.min(0.85, p.alpha * (1 + wStr * 0.55));
        if (p.kind === 'leaf') {
          const wispLen = (p.length || 9) * (1 + wStr * 1.9);
          const tilt = (-0.06 + Math.sin(this.worldTime * 4.5 + p.phase) * 0.12) * (1 - wStr * 0.7);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(tilt);
          ctx.strokeStyle = p.depth > 0.78 ? '#d4c6ab' : '#a9b3b8';
          ctx.lineWidth = Math.max(0.9, p.size * 0.82);
          ctx.beginPath();
          ctx.moveTo(-wispLen * 0.5, 0);
          ctx.lineTo(wispLen * 0.5, 0);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.fillStyle = p.depth > 0.75 ? '#d0c9bc' : '#a5b0b6';
          if (wStr > 0.25) {
            ctx.beginPath();
            ctx.ellipse(p.x, p.y, p.size * (1 + wStr * 2.2), Math.max(0.8, p.size * 0.7), 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Líneas sutiles de viento cruzando la pantalla durante aviso/ráfaga (sin tapar la vista)
      if (wStr > 0.12) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#d8d4c8';
        const streakCount = this.act.id === 3 || this.act.id === 4 ? 5 : 9;
        for (let i = 0; i < streakCount; i++) {
          const speed = 520 + (i % 3) * 165;
          const seed = i * 211.7;
          const rawX = (this.worldTime * speed * this.windDir + seed * 3) % (viewW + 240);
          const sx = rawX < 0 ? rawX + viewW + 240 - 120 : rawX - 120;
          const sy = offsetY + 95 + ((i * 63 + Math.sin(seed) * 28) % 470);
          const len = (55 + (i % 4) * 26) * (0.55 + wStr * 0.65);
          ctx.globalAlpha = (0.08 + (i % 3) * 0.035) * wStr;
          ctx.lineWidth = i % 2 === 0 ? 1.1 : 0.8;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + this.windDir * len, sy + Math.sin(this.worldTime * 3 + i) * 2.2);
          ctx.stroke();
        }
        ctx.restore();
      }

      const dustGrad = ctx.createLinearGradient(0, offsetY + 535, 0, viewH);
      dustGrad.addColorStop(0, 'rgba(164, 158, 144, 0)');
      dustGrad.addColorStop(0.6, `rgba(164, 158, 144, ${(0.06 + wStr * 0.07).toFixed(3)})`);
      dustGrad.addColorStop(1, `rgba(128, 122, 110, ${(0.12 + wStr * 0.08).toFixed(3)})`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = dustGrad;
      ctx.fillRect(0, offsetY + 535, viewW, viewH - (offsetY + 535));
    } else {
      // Partículas urbanas residuales y volantes sueltos
      for (const p of this.weatherParticles) {
        if (p.kind === 'leaf') {
          const rot = Math.sin(this.worldTime * 3.1 + p.phase) * 0.9;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(rot);
          ctx.fillStyle = p.phase > Math.PI ? '#efe3cb' : '#d6a468';
          ctx.fillRect(-p.size, -p.size * 0.6, p.size * 2, p.size * 1.2);
          ctx.restore();
        } else if (p.kind === 'dust_mote') {
          const twinkle = 0.65 + 0.35 * Math.sin(this.worldTime * 2.2 + p.phase);
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.fillStyle = p.y > 490 ? '#cfb891' : '#f2dfba';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = '#f5e4c2';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    ctx.restore();
  }

  private renderVignette(ctx: CanvasRenderingContext2D, viewW: number, viewH: number): void {
    if (this.act.hasWarmthMechanic && this.warmth < 35) {
      const intensity = ((35 - this.warmth) / 35) * 0.42;
      const frost = ctx.createRadialGradient(
        viewW / 2,
        viewH / 2,
        Math.min(viewW, viewH) * 0.32,
        viewW / 2,
        viewH / 2,
        Math.max(viewW, viewH) * 0.68
      );
      frost.addColorStop(0, 'rgba(130, 185, 230, 0)');
      frost.addColorStop(1, `rgba(130, 185, 230, ${intensity})`);
      ctx.fillStyle = frost;
      ctx.fillRect(0, 0, viewW, viewH);
    }

    if (this.hurtFlash > 0.01) {
      ctx.fillStyle = `rgba(200, 40, 40, ${this.hurtFlash * 0.25})`;
      ctx.fillRect(0, 0, viewW, viewH);
    }
  }

  public async renderShowcaseScene(opts: ShowcaseSceneOptions): Promise<void> {
    this.unbindEvents();
    this.paused = true;

    const img = this.backdropImg;
    if (img) {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          const timer = window.setTimeout(resolve, 6000);
          const done = () => {
            window.clearTimeout(timer);
            resolve();
          };
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        });
      }
      if (img.complete && img.naturalWidth > 0) {
        if (typeof img.decode === 'function') {
          await img.decode().catch(() => {});
        }
        this.backdropLoaded = true;
      }
    }

    this.px = opts.px;
    this.crouching = Boolean(opts.crouching);
    const bodyH = this.crouching ? CROUCH_H : STAND_H;
    this.py = opts.py ?? 600 - bodyH;
    this.facing = opts.facing ?? 1;
    this.paceMode = opts.paceMode ?? 'walk';
    this.moveState = opts.moveState ?? (this.crouching ? 'crouch' : 'walk');
    this.grounded = this.moveState !== 'jump';
    this.throwAnimTimer = opts.throwPose ? 0.24 : 0;
    this.hasBomb = opts.hasBomb ?? this.hasBomb;
    this.warmth = opts.warmth ?? 100;

    if (opts.mounted && this.horse) {
      this.crouching = false;
      this.py = opts.py ?? 600 - STAND_H;
      this.horse.mounted = true;
      this.horse.calling = false;
      this.horse.stumbleTimer = 0;
      this.horse.crouchBlend = 0;
      this.horse.dir = this.facing;
      this.horse.x = this.px + PLAYER_W / 2;
      this.horse.y = this.py + STAND_H;
      this.horse.vx =
        this.moveState === 'run'
          ? this.facing * 260
          : this.moveState === 'walk'
            ? this.facing * 140
            : 0;
      this.horse.animPhase = this.moveState === 'run' ? 2.15 : 1.1;
      this.horse.idlePhase = 0.6;
      this.horse.tailPhase = 1.4;
      this.horse.pitch = this.moveState === 'run' ? 0.04 : 0;
    }

    const viewW = this.getViewWidth();
    this.camX =
      opts.camX ??
      Math.max(0, Math.min(this.act.worldWidth - viewW, this.px + PLAYER_W / 2 - viewW * 0.36));
    this.lastWeatherCamX = this.camX;

    if (opts.rallyNearbyAllies) {
      for (const ally of this.allies) {
        if (Math.abs(ally.x - this.px) < 900) {
          ally.rallied = true;
        }
      }
    }

    if (this.carriage && typeof opts.carriageX === 'number') {
      this.carriage.x = opts.carriageX;
      if (opts.carriageDir) {
        this.carriage.dir = opts.carriageDir;
      }
    }

    // Advance pure visual motion cleanly without triggering SFX or game-over hooks
    this.worldTime = 1.65;
    this.animTime = 1.35;
    this.searchlightTime = opts.searchlightTime ?? 0.85;
    for (const guard of this.guards) {
      guard.walkPhase += 1.4;
      guard.moving = true;
    }
    for (const ally of this.allies) {
      ally.walkPhase += 1.2;
      ally.moving = ally.rallied;
    }
    for (let i = 0; i < 24; i++) {
      this.updateAmbient(1 / 60);
    }

    this.render();
  }
}
