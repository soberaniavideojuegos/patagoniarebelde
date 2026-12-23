export type MusicMood = 'TITLE' | 'ACT_1' | 'ACT_2' | 'ACT_3' | 'ACT_4' | 'VICTORY';

export type SfxType =
  | 'jump'
  | 'land'
  | 'land_wood'
  | 'land_snow'
  | 'land_metal'
  | 'step_stone'
  | 'step_wood'
  | 'step_snow'
  | 'step_metal'
  | 'ledge'
  | 'hurt'
  | 'checkpoint'
  | 'alert'
  | 'detected'
  | 'stealth_hide'
  | 'interact'
  | 'pickup_stone'
  | 'pickup_bomb'
  | 'pickup_pamphlet'
  | 'gate_open'
  | 'explosion'
  | 'dialogue'
  | 'victory'
  | 'stone_throw'
  | 'stone_hit'
  | 'melee'
  | 'rally'
  | 'whistle'
  | 'aim_cue'
  | 'gunshot'
  | 'pickup_medkit'
  | 'pickup_key'
  | 'shield_block'
  | 'locked'
  | 'wire_cut'
  | 'car_horn'
  | 'horse_whistle'
  | 'hoof_trot'
  | 'hoof_gallop'
  | 'horse_shove'
  | 'empty_click';

interface NoteStep {
  lead: number | null; // MIDI note
  leadDur?: number; // duration in 16th-note steps (default 1)
  harmony?: number | null; // subtle secondary 8-bit choral voice
  bass: number | null; // MIDI note
  bassDur?: number; // duration in 16th-note steps (default 4)
  drum: 'kick' | 'snare' | 'hat' | null;
}

// MIDI helpers: C4=60 .. B5=83
const N = {
  E2: 40,
  F2: 41,
  Fs2: 42,
  G2: 43,
  Gs2: 44,
  A2: 45,
  As2: 46,
  B2: 47,
  C3: 48,
  Cs3: 49,
  D3: 50,
  Ds3: 51,
  E3: 52,
  F3: 53,
  Fs3: 54,
  G3: 55,
  Gs3: 56,
  A3: 57,
  As3: 58,
  B3: 59,
  C4: 60,
  Cs4: 61,
  D4: 62,
  Ds4: 63,
  E4: 64,
  F4: 65,
  Fs4: 66,
  G4: 67,
  Gs4: 68,
  A4: 69,
  As4: 70,
  B4: 71,
  C5: 72,
  Cs5: 73,
  D5: 74,
  Ds5: 75,
  E5: 76,
  F5: 77,
  Fs5: 78,
  G5: 79,
  Gs5: 80,
  A5: 81,
  As5: 82,
  B5: 83,
};

type StepSpec = Partial<NoteStep>;

function makeEmptySteps(count: number): NoteStep[] {
  return Array.from({ length: count }, () => ({
    lead: null,
    bass: null,
    drum: null,
  }));
}

function buildBar(events: Record<number, StepSpec>, length = 16): NoteStep[] {
  const bar = makeEmptySteps(length);
  for (const [idxStr, spec] of Object.entries(events)) {
    const idx = Number(idxStr);
    if (idx >= 0 && idx < length) {
      bar[idx] = {
        lead: spec.lead ?? null,
        leadDur: spec.leadDur,
        harmony: spec.harmony ?? null,
        bass: spec.bass ?? null,
        bassDur: spec.bassDur,
        drum: spec.drum ?? null,
      };
    }
  }
  return bar;
}

// Arreglo fiel en 8 bits de «Addio a Lugano» (Pietro Gori, 1895)
// Compás de vals/barcarola 3/4 (12 pasos de semicorchea por compás × 36 compases = 432 pasos) en La mayor
const ADDIO_A_LUGANO_PATTERN: NoteStep[] = [
  // ── Intro I (guitarra solista): compases 1–4 ─────────────────────────────
  // Compás 1 (A): E5 sostenido + mordente F#5–G#5–F#5
  ...buildBar(
    {
      0: { lead: N.E5, leadDur: 6, bass: N.A2, bassDur: 4 },
      4: { bass: N.E3, bassDur: 4 },
      6: { lead: N.Fs5, leadDur: 2 },
      8: { lead: N.Gs5, leadDur: 2, bass: N.E3, bassDur: 4 },
      10: { lead: N.Fs5, leadDur: 2 },
    },
    12
  ),

  // Compás 2 (E7): E5 → D5
  ...buildBar(
    {
      0: { lead: N.E5, leadDur: 4, harmony: N.B4, bass: N.E2, bassDur: 4 },
      4: { lead: N.D5, leadDur: 8, harmony: N.Gs4, bass: N.B2, bassDur: 4 },
      8: { bass: N.Gs2, bassDur: 4 },
    },
    12
  ),

  // Compás 3 (E7): B4 → C#5 → D5
  ...buildBar(
    {
      0: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.E2, bassDur: 4 },
      4: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.B2, bassDur: 4 },
      8: { lead: N.D5, leadDur: 4, harmony: N.B4, bass: N.D3, bassDur: 4 },
    },
    12
  ),

  // Compás 4 (E7): E5 → D5 → B4
  ...buildBar(
    {
      0: { lead: N.E5, leadDur: 4, harmony: N.B4, bass: N.E2, bassDur: 4 },
      4: { lead: N.D5, leadDur: 4, harmony: N.Gs4, bass: N.Gs2, bassDur: 4 },
      8: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.B2, bassDur: 4 },
    },
    12
  ),

  // ── Intro II (acompañamiento de vals en A–A/C#–A–E7): compases 5–8 ───────
  // Compás 5 (A)
  ...buildBar(
    {
      0: { lead: N.A4, leadDur: 8, harmony: N.Cs4, bass: N.A2, bassDur: 4, drum: 'kick' },
      4: { bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { harmony: N.E4, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 6 (A/C#)
  ...buildBar(
    {
      0: { lead: N.A4, leadDur: 8, harmony: N.E4, bass: N.Cs3, bassDur: 4, drum: 'kick' },
      4: { bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { harmony: N.Cs4, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 7 (A)
  ...buildBar(
    {
      0: { lead: N.A4, leadDur: 8, harmony: N.Cs4, bass: N.A2, bassDur: 4, drum: 'kick' },
      4: { bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 8 (E7 → anacrusa "Ad-")
  ...buildBar(
    {
      0: { lead: N.E5, leadDur: 4, harmony: N.B4, bass: N.E2, bassDur: 4, drum: 'kick' },
      4: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.B2, bassDur: 4, drum: 'hat' },
      8: { lead: N.Gs4, leadDur: 2, harmony: N.E4, bass: N.Gs2, bassDur: 4, drum: 'hat' },
      10: { lead: N.A4, leadDur: 2, harmony: N.E4 },
    },
    12
  ),

  // ── Estrofa 1 · "Addio Lugano bella / o dolce terra pia" (compases 9–14) ─
  // Compás 9 (A): "-dio Lu-"
  ...buildBar(
    {
      0: { lead: N.E5, leadDur: 8, harmony: N.Cs5, bass: N.A2, bassDur: 4, drum: 'kick' },
      4: { bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { lead: N.E5, leadDur: 4, harmony: N.Cs5, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 10 (A/C#): "-ga-no"
  ...buildBar(
    {
      0: { lead: N.Fs5, leadDur: 6, harmony: N.Cs5, bass: N.Cs3, bassDur: 4, drum: 'kick' },
      4: { bass: N.E3, bassDur: 4, drum: 'hat' },
      6: { lead: N.Fs5, leadDur: 2, harmony: N.D5 },
      8: { lead: N.E5, leadDur: 4, harmony: N.Cs5, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 11 (A): "bel-la"
  ...buildBar(
    {
      0: { lead: N.Cs5, leadDur: 8, harmony: N.A4, bass: N.A2, bassDur: 4, drum: 'kick' },
      4: { bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { lead: N.A4, leadDur: 4, harmony: N.E4, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 12 (A/C#): "o dol-ce"
  ...buildBar(
    {
      0: { lead: N.E5, leadDur: 6, harmony: N.Cs5, bass: N.Cs3, bassDur: 4, drum: 'kick' },
      4: { bass: N.E3, bassDur: 4, drum: 'hat' },
      6: { lead: N.E5, leadDur: 2, harmony: N.Cs5 },
      8: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 13 (A): "ter-ra"
  ...buildBar(
    {
      0: { lead: N.A4, leadDur: 4, harmony: N.E4, bass: N.A2, bassDur: 4, drum: 'kick' },
      4: { lead: N.A4, leadDur: 4, harmony: N.Fs4, bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { lead: N.E5, leadDur: 4, harmony: N.Cs5, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 14 (A → E7): "pi-a" (preparando "scac-")
  ...buildBar(
    {
      0: { lead: N.Gs4, leadDur: 4, harmony: N.E4, bass: N.Cs3, bassDur: 4, drum: 'kick' },
      4: { lead: N.A4, leadDur: 4, harmony: N.E4, bass: N.A2, bassDur: 4, drum: 'hat' },
      8: { lead: N.Gs4, leadDur: 2, harmony: N.E4, bass: N.Gs2, bassDur: 4, drum: 'hat' },
      10: { lead: N.B4, leadDur: 2, harmony: N.Fs4 },
    },
    12
  ),

  // ── Estrofa 1 · "scacciati senza colpa" (compases 15–18, Bm → E7) ────────
  // Compás 15 (Bm): "scac-cia-ti"
  ...buildBar(
    {
      0: { lead: N.B4, leadDur: 4, harmony: N.Fs4, bass: N.B2, bassDur: 4, drum: 'kick' },
      4: { lead: N.B4, leadDur: 4, harmony: N.D4, bass: N.Fs3, bassDur: 4, drum: 'hat' },
      8: { lead: N.Fs5, leadDur: 4, harmony: N.B4, bass: N.Fs3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 16 (Bm): "sen-za"
  ...buildBar(
    {
      0: { lead: N.Fs5, leadDur: 6, harmony: N.D5, bass: N.B2, bassDur: 4, drum: 'kick' },
      4: { bass: N.Fs3, bassDur: 4, drum: 'hat' },
      6: { lead: N.D5, leadDur: 2, harmony: N.B4 },
      8: { lead: N.B4, leadDur: 4, harmony: N.Fs4, bass: N.Fs3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 17 (Bm): "col-"
  ...buildBar(
    {
      0: { lead: N.B4, leadDur: 4, harmony: N.Fs4, bass: N.B2, bassDur: 4, drum: 'kick' },
      4: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.Fs3, bassDur: 4, drum: 'hat' },
      8: { lead: N.Fs5, leadDur: 4, harmony: N.D5, bass: N.Fs3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 18 (E7): "-pa"
  ...buildBar(
    {
      0: { lead: N.Gs5, leadDur: 6, harmony: N.B4, bass: N.E2, bassDur: 4, drum: 'kick' },
      4: { bass: N.B2, bassDur: 4, drum: 'hat' },
      6: { lead: N.Fs5, leadDur: 2, harmony: N.D5 },
      8: { lead: N.Gs5, leadDur: 4, harmony: N.E5, bass: N.Gs2, bassDur: 4, drum: 'snare' },
    },
    12
  ),

  // ── Estrofa 1 · "gli anarchici van via" (compases 19–22, E7) ──────────────
  // Compás 19 (E7): "gli a-nar-chi-"
  ...buildBar(
    {
      0: { lead: N.Gs5, leadDur: 6, harmony: N.E5, bass: N.E3, bassDur: 4, drum: 'kick' },
      4: { bass: N.B2, bassDur: 4, drum: 'hat' },
      6: { lead: N.Gs5, leadDur: 2, harmony: N.D5 },
      8: { lead: N.E5, leadDur: 4, harmony: N.B4, bass: N.B2, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 20 (E7): "-ci van"
  ...buildBar(
    {
      0: { lead: N.D5, leadDur: 4, harmony: N.Gs4, bass: N.B2, bassDur: 4, drum: 'kick' },
      4: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 21 (E7): "vi-"
  ...buildBar(
    {
      0: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.E3, bassDur: 4, drum: 'kick' },
      4: { lead: N.A4, leadDur: 4, harmony: N.Fs4, bass: N.B2, bassDur: 4, drum: 'hat' },
      8: { lead: N.Gs4, leadDur: 4, harmony: N.E4, bass: N.B2, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 22 (E7 → A): "-a!" (pickup "e par-")
  ...buildBar(
    {
      0: { lead: N.Gs4, leadDur: 4, harmony: N.E4, bass: N.B2, bassDur: 4, drum: 'kick' },
      4: { lead: N.A4, leadDur: 4, harmony: N.E4, bass: N.Gs2, bassDur: 4, drum: 'hat' },
      8: { lead: N.Gs4, leadDur: 2, harmony: N.E4, bass: N.E2, bassDur: 4, drum: 'snare' },
      10: { lead: N.A4, leadDur: 2, harmony: N.Cs4 },
    },
    12
  ),

  // ── Estribillo 1 · "e partono cantando / con la speranza in cor" (23–28) ─
  // Compás 23 (A): "e par-to-no"
  ...buildBar(
    {
      0: { lead: N.A4, leadDur: 4, harmony: N.Cs4, bass: N.A2, bassDur: 4, drum: 'kick' },
      4: { lead: N.A4, leadDur: 4, harmony: N.E4, bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { lead: N.E5, leadDur: 4, harmony: N.Cs5, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 24 (A/C#): "can-tan-"
  ...buildBar(
    {
      0: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.Cs3, bassDur: 4, drum: 'kick' },
      4: { lead: N.A4, leadDur: 4, harmony: N.E4, bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { lead: N.A4, leadDur: 4, harmony: N.Fs4, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 25 (A): "-do"
  ...buildBar(
    {
      0: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.A2, bassDur: 4, drum: 'kick' },
      4: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { lead: N.A4, leadDur: 4, harmony: N.E4, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 26 (Bm): "con la spe-"
  ...buildBar(
    {
      0: { lead: N.B4, leadDur: 4, harmony: N.Fs4, bass: N.B2, bassDur: 4, drum: 'kick' },
      4: { lead: N.D5, leadDur: 4, harmony: N.A4, bass: N.Fs3, bassDur: 4, drum: 'hat' },
      8: { lead: N.Fs5, leadDur: 4, harmony: N.B4, bass: N.Fs3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 27 (E7): "-ran-za in"
  ...buildBar(
    {
      0: { lead: N.E5, leadDur: 4, harmony: N.B4, bass: N.E3, bassDur: 4, drum: 'kick' },
      4: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.B2, bassDur: 4, drum: 'hat' },
      8: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.B2, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 28 (E7 → A): "cor"
  ...buildBar(
    {
      0: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.E3, bassDur: 4, drum: 'kick' },
      4: { lead: N.A4, leadDur: 4, harmony: N.Fs4, bass: N.Gs2, bassDur: 4, drum: 'hat' },
      8: { lead: N.Gs4, leadDur: 4, harmony: N.E4, bass: N.E2, bassDur: 4, drum: 'snare' },
    },
    12
  ),

  // ── Estribillo 2 · repetición (compases 29–34) ───────────────────────────
  // Compás 29 (A): "e par-to-no"
  ...buildBar(
    {
      0: { lead: N.A4, leadDur: 4, harmony: N.Cs4, bass: N.A2, bassDur: 4, drum: 'kick' },
      4: { lead: N.Gs4, leadDur: 2, harmony: N.E4, bass: N.E3, bassDur: 4, drum: 'hat' },
      6: { lead: N.A4, leadDur: 2, harmony: N.E4 },
      8: { lead: N.E5, leadDur: 4, harmony: N.Cs5, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 30 (A/C#): "can-tan-"
  ...buildBar(
    {
      0: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.Cs3, bassDur: 4, drum: 'kick' },
      4: { lead: N.A4, leadDur: 4, harmony: N.E4, bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 31 (A): "-do"
  ...buildBar(
    {
      0: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.A2, bassDur: 4, drum: 'kick' },
      4: { lead: N.D5, leadDur: 4, harmony: N.B4, bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 32 (Bm): "con la spe-"
  ...buildBar(
    {
      0: { lead: N.B4, leadDur: 4, harmony: N.Fs4, bass: N.B2, bassDur: 4, drum: 'kick' },
      4: { lead: N.D5, leadDur: 4, harmony: N.A4, bass: N.Fs3, bassDur: 4, drum: 'hat' },
      8: { lead: N.Fs5, leadDur: 4, harmony: N.B4, bass: N.Fs3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 33 (E7): "-ran-za in"
  ...buildBar(
    {
      0: { lead: N.E5, leadDur: 4, harmony: N.B4, bass: N.E3, bassDur: 4, drum: 'kick' },
      4: { lead: N.D5, leadDur: 4, harmony: N.Gs4, bass: N.B2, bassDur: 4, drum: 'hat' },
      8: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.B2, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 34 (E7): "cor!"
  ...buildBar(
    {
      0: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.E3, bassDur: 4, drum: 'kick' },
      4: { lead: N.Cs5, leadDur: 4, harmony: N.A4, bass: N.Gs2, bassDur: 4, drum: 'hat' },
      8: { lead: N.B4, leadDur: 4, harmony: N.Gs4, bass: N.E2, bassDur: 4, drum: 'snare' },
    },
    12
  ),

  // ── Resolución y enlace limpio al compás 1 (compases 35–36) ──────────────
  // Compás 35 (A): reposo en tónica
  ...buildBar(
    {
      0: { lead: N.A4, leadDur: 10, harmony: N.Cs4, bass: N.A2, bassDur: 4, drum: 'kick' },
      4: { bass: N.E3, bassDur: 4, drum: 'hat' },
      8: { harmony: N.E4, bass: N.E3, bassDur: 4, drum: 'hat' },
    },
    12
  ),

  // Compás 36 (A/C#): retorno de guitarra en vals para enlazar sin salto con el Compás 1
  ...buildBar(
    {
      0: { lead: N.A4, leadDur: 6, harmony: N.E4, bass: N.Cs3, bassDur: 4, drum: 'kick' },
      4: { bass: N.E3, bassDur: 4, drum: 'hat' },
      6: { lead: N.Cs5, leadDur: 6, harmony: N.A4 },
      8: { bass: N.E2, bassDur: 4, drum: 'hat' },
    },
    12
  ),
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const MUSIC_BASE_GAIN = 0.48;
const SFX_BASE_GAIN = 1.28;
const MASTER_GAIN_LEVEL = 0.25;

class ChiptuneEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private nextStepTime = 0;
  private muted = false;
  private musicMuted = false;
  private playing = false;
  private mood: MusicMood = 'TITLE';
  private stateListeners = new Set<(running: boolean) => void>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : MASTER_GAIN_LEVEL;
      this.masterGain.connect(this.ctx.destination);

      // Dedicated softer background music bus
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicMuted ? 0 : MUSIC_BASE_GAIN;
      this.musicGain.connect(this.masterGain);

      // Dedicated punchy SFX bus through gentle compressor so gameplay cues stay crisp above music
      const sfxCompressor = this.ctx.createDynamicsCompressor();
      sfxCompressor.threshold.value = -16;
      sfxCompressor.knee.value = 10;
      sfxCompressor.ratio.value = 4;
      sfxCompressor.attack.value = 0.003;
      sfxCompressor.release.value = 0.14;
      sfxCompressor.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = SFX_BASE_GAIN;
      this.sfxGain.connect(sfxCompressor);

      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
      this.ctx.addEventListener('statechange', () => {
        this.notifyStateChange();
      });
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx
        .resume()
        .then(() => {
          this.notifyStateChange();
        })
        .catch(() => {
          // Awaiting user gesture to unlock AudioContext
        });
    }
    return this.ctx;
  }

  private notifyStateChange(): void {
    const running = this.isAudioRunning();
    this.stateListeners.forEach((listener) => listener(running));
  }

  public isAudioRunning(): boolean {
    return this.ctx?.state === 'running';
  }

  public onAudioStateChange(listener: (running: boolean) => void): () => void {
    this.stateListeners.add(listener);
    listener(this.isAudioRunning());
    return () => {
      this.stateListeners.delete(listener);
    };
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 0.6;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public unlock(): boolean {
    const ctx = this.ensureContext();
    return ctx?.state === 'running';
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : MASTER_GAIN_LEVEL, this.ctx.currentTime, 0.03);
    }
    if (muted) {
      this.stopWindGust();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public isMusicMuted(): boolean {
    return this.musicMuted;
  }

  public setMusicMuted(musicMuted: boolean): void {
    this.musicMuted = musicMuted;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(musicMuted ? 0 : MUSIC_BASE_GAIN, this.ctx.currentTime, 0.04);
    }
  }

  public toggleMusicMute(): boolean {
    this.setMusicMuted(!this.musicMuted);
    return this.musicMuted;
  }

  private duckMusic(scale = 0.28, durationSec = 0.35): void {
    if (!this.ctx || !this.musicGain || this.muted || this.musicMuted) return;
    const t = this.ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(t);
    this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, t);
    this.musicGain.gain.linearRampToValueAtTime(MUSIC_BASE_GAIN * scale, t + 0.02);
    this.musicGain.gain.setTargetAtTime(MUSIC_BASE_GAIN, t + durationSec, 0.14);
  }

  public setMood(mood: MusicMood): void {
    if (this.mood !== mood) {
      this.mood = mood;
      this.stepIndex = 0;
    }
  }

  public startMusic(mood?: MusicMood): void {
    if (mood && this.mood !== mood) {
      this.mood = mood;
      this.stepIndex = 0;
    } else if (mood) {
      this.mood = mood;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.playing) {
      this.notifyStateChange();
      return;
    }
    this.playing = true;
    this.stepIndex = 0;
    this.nextStepTime = ctx.currentTime + 0.05;
    this.timerId = window.setInterval(() => this.scheduler(), 25);
    this.notifyStateChange();
  }

  public stopMusic(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private getStepDuration(): number {
    // 12 pasos = 1 compás de 3/4 (~1.01 s en el original a ~178 negras/min = 59 compases/min)
    const bpm =
      this.mood === 'ACT_4'
        ? 174
        : this.mood === 'VICTORY'
          ? 172
          : this.mood === 'ACT_1'
            ? 168
            : this.mood === 'TITLE'
              ? 158
              : this.mood === 'ACT_2'
                ? 156
                : 142;
    return 60 / bpm / 4;
  }

  private getTranspose(): number {
    if (this.mood === 'ACT_2') return -2; // Sol mayor
    if (this.mood === 'ACT_3') return -4; // Fa mayor (solemne, invernal)
    if (this.mood === 'ACT_4' || this.mood === 'VICTORY') return 2; // Si mayor (eco de la modulación original)
    return 0; // La mayor (tonalidad original del registro)
  }

  private scheduler(): void {
    if (!this.playing || !this.ctx) return;
    if (this.ctx.state !== 'running') {
      this.nextStepTime = this.ctx.currentTime + 0.05;
      return;
    }
    if (this.nextStepTime < this.ctx.currentTime - 0.35) {
      this.nextStepTime = this.ctx.currentTime + 0.05;
    }
    const lookahead = 0.14;
    const len = ADDIO_A_LUGANO_PATTERN.length;
    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      this.scheduleStep(this.stepIndex % len, this.nextStepTime);
      this.nextStepTime += this.getStepDuration();
      this.stepIndex = (this.stepIndex + 1) % len;
    }
  }

  private scheduleStep(idx: number, time: number): void {
    if (!this.ctx || !this.musicGain || this.muted || this.musicMuted) return;
    const step = ADDIO_A_LUGANO_PATTERN[idx % ADDIO_A_LUGANO_PATTERN.length];
    const dur = this.getStepDuration();
    const transpose = this.getTranspose();

    // Pulse Lead (8-bit warm triangle/filtered square melody)
    if (step.lead !== null) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const softMood = this.mood === 'TITLE' || this.mood === 'ACT_2' || this.mood === 'ACT_3';
      osc.type = softMood ? 'triangle' : 'square';
      const note = step.lead + transpose;
      osc.frequency.setValueAtTime(midiToFreq(note), time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(
        this.mood === 'ACT_3' ? 1250 : this.mood === 'TITLE' ? 1900 : this.mood === 'ACT_2' ? 1600 : 1700,
        time
      );

      const baseVol =
        this.mood === 'ACT_3'
          ? 0.095
          : this.mood === 'TITLE'
            ? 0.125
            : this.mood === 'ACT_2'
              ? 0.12
              : 0.105;
      const registerTrim = note >= 79 ? 0.72 : 1.0;
      const vol = baseVol * registerTrim;
      const span = Math.max(1, step.leadDur ?? 1);
      const len = dur * span * (softMood ? 0.92 : 0.89);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.016);
      gain.gain.setValueAtTime(vol * 0.88, time + Math.max(0.02, len * 0.74));
      gain.gain.exponentialRampToValueAtTime(0.001, time + len);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + len + 0.025);
    }

    // Soft 8-bit Duet Harmony Voice (terceras y sextas vocales de «Addio a Lugano»)
    if (step.harmony != null && this.mood !== 'ACT_3') {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(step.harmony + transpose), time);
      const span = Math.max(1, step.leadDur ?? 2);
      const len = dur * span * 0.9;
      const vol = this.mood === 'ACT_2' ? 0.048 : this.mood === 'TITLE' ? 0.068 : 0.058;
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.001, time + len);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + len + 0.02);
    }

    // Triangle Waltz Bass
    if (step.bass !== null) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(step.bass + transpose), time);
      const vol = this.mood === 'ACT_4' || this.mood === 'VICTORY' ? 0.185 : this.mood === 'TITLE' ? 0.165 : 0.155;
      const bassLen = dur * Math.max(2, step.bassDur ?? 4) * 0.9;
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(vol, time + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, time + bassLen);

      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + bassLen + 0.025);
    }

    // Soft 8-bit 3/4 Waltz Pulse
    if (step.drum && this.mood !== 'ACT_3') {
      if (step.drum === 'kick') {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(118, time);
        osc.frequency.exponentialRampToValueAtTime(42, time + 0.09);
        const kickVol = this.mood === 'TITLE' ? 0.12 : this.mood === 'ACT_2' ? 0.11 : 0.15;
        gain.gain.setValueAtTime(kickVol, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
        osc.connect(gain);
        gain.connect(this.musicGain);
        osc.start(time);
        osc.stop(time + 0.11);
      } else if (
        this.noiseBuffer &&
        (step.drum === 'snare' ||
          this.mood === 'TITLE' ||
          this.mood === 'ACT_1' ||
          this.mood === 'ACT_4' ||
          this.mood === 'VICTORY')
      ) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = step.drum === 'snare' ? 'bandpass' : 'highpass';
        filter.frequency.setValueAtTime(step.drum === 'snare' ? 1650 : 4600, time);
        const gain = this.ctx.createGain();
        const vol =
          step.drum === 'snare'
            ? this.mood === 'ACT_2'
              ? 0.036
              : this.mood === 'TITLE'
                ? 0.04
                : 0.062
            : this.mood === 'TITLE'
              ? 0.017
              : 0.022;
        const len = step.drum === 'snare' ? 0.075 : 0.028;
        gain.gain.setValueAtTime(vol, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + len);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.musicGain);
        src.start(time);
        src.stop(time + len + 0.01);
      }
    } else if (this.mood === 'ACT_3' && idx % 24 === 0 && this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(650, time);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.028, time + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.52);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      src.start(time);
      src.stop(time + 0.54);
    }
  }

  private playFilteredNoise(
    t: number,
    duration: number,
    filterType: BiquadFilterType,
    freqStart: number,
    freqEnd: number,
    q: number,
    peakGain: number
  ): void {
    if (!this.ctx || !this.sfxGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(freqStart, t);
    if (freqEnd !== freqStart) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + duration);
    }
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(peakGain, t + Math.min(0.008, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(t);
    src.stop(t + duration + 0.02);
  }

  private windSource: AudioBufferSourceNode | null = null;
  private windGain: GainNode | null = null;

  public stopWindGust(): void {
    if (this.windGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.windGain.gain.cancelScheduledValues(now);
        this.windGain.gain.setTargetAtTime(0.0001, now, 0.06);
      } catch {
        // Ignore stopped context
      }
    }
    if (this.windSource) {
      const src = this.windSource;
      this.windSource = null;
      this.windGain = null;
      try {
        src.stop(this.ctx ? this.ctx.currentTime + 0.18 : 0);
      } catch {
        // Already stopped
      }
    }
  }

  public playWindGust(durationSec: number, strength = 1): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || !this.noiseBuffer || this.muted) return;
    this.stopWindGust();

    const dur = Math.max(0.8, Math.min(9, durationSec));
    const t = ctx.currentTime;
    const peak = Math.max(0.015, Math.min(0.11, 0.085 * strength));

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.65;
    filter.frequency.setValueAtTime(190, t);
    filter.frequency.exponentialRampToValueAtTime(490, t + dur * 0.36);
    filter.frequency.exponentialRampToValueAtTime(360, t + dur * 0.72);
    filter.frequency.exponentialRampToValueAtTime(175, t + dur);

    const lowShelf = ctx.createBiquadFilter();
    lowShelf.type = 'lowpass';
    lowShelf.frequency.value = 1150;

    const gain = ctx.createGain();
    const fadeIn = Math.min(1.1, dur * 0.28);
    const fadeOut = Math.min(1.25, dur * 0.32);
    gain.gain.setValueAtTime(0.0005, t);
    gain.gain.linearRampToValueAtTime(peak, t + fadeIn);
    gain.gain.setValueAtTime(peak * 0.9, t + Math.max(fadeIn, dur - fadeOut));
    gain.gain.exponentialRampToValueAtTime(0.0005, t + dur);

    src.connect(filter);
    filter.connect(lowShelf);
    lowShelf.connect(gain);
    gain.connect(this.sfxGain);

    src.onended = () => {
      if (this.windSource === src) {
        this.windSource = null;
        this.windGain = null;
      }
    };

    this.windSource = src;
    this.windGain = gain;
    src.start(t);
    src.stop(t + dur + 0.06);
  }

  public playSfx(type: SfxType, volumeScale = 1): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;
    const t = ctx.currentTime;
    const v = Math.max(0.15, Math.min(1.5, volumeScale));

    switch (type) {
      case 'step_stone': {
        // Hard cobblestone sole tap + crisp grit transient
        const jitter = 0.92 + Math.random() * 0.16;
        this.playFilteredNoise(t, 0.032, 'bandpass', 1450 * jitter, 900 * jitter, 2.4, 0.14 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(165 * jitter, t);
        osc.frequency.exponentialRampToValueAtTime(68, t + 0.028);
        gain.gain.setValueAtTime(0.095 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.032);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.038);
        break;
      }

      case 'step_wood': {
        // Hollow wooden plank knock (balconies, barricades, Ushuaia dock)
        const jitter = 0.91 + Math.random() * 0.18;
        this.playFilteredNoise(t, 0.036, 'bandpass', 620 * jitter, 420 * jitter, 3.2, 0.11 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(215 * jitter, t);
        osc.frequency.exponentialRampToValueAtTime(92 * jitter, t + 0.042);
        gain.gain.setValueAtTime(0.14 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.046);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.052);
        break;
      }

      case 'step_snow': {
        // Crisp two-stage snow/ice crunch
        const jitter = 0.92 + Math.random() * 0.16;
        this.playFilteredNoise(t, 0.045, 'bandpass', 2400 * jitter, 1550 * jitter, 1.4, 0.14 * v);
        this.playFilteredNoise(t + 0.018, 0.048, 'highpass', 3200 * jitter, 2600 * jitter, 0.9, 0.1 * v);
        break;
      }

      case 'step_metal': {
        // Slate/sheet-metal rooftop tap with subtle short metallic ring
        const jitter = 0.94 + Math.random() * 0.12;
        this.playFilteredNoise(t, 0.028, 'highpass', 2600 * jitter, 1900, 1.8, 0.11 * v);
        [540 * jitter, 825 * jitter].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime((idx === 0 ? 0.055 : 0.035) * v, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.048);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t);
          osc.stop(t + 0.055);
        });
        break;
      }

      case 'jump': {
        // Athletic cloth/boot push-off whoosh + subtle upward pitch sweep
        this.playFilteredNoise(t, 0.07, 'bandpass', 650, 1450, 1.3, 0.13 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(165, t);
        osc.frequency.exponentialRampToValueAtTime(340, t + 0.09);
        gain.gain.setValueAtTime(0.11 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.11);
        break;
      }

      case 'land': {
        this.playFilteredNoise(t, 0.06, 'lowpass', 950, 320, 1.1, 0.2 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(132, t);
        osc.frequency.exponentialRampToValueAtTime(44, t + 0.08);
        gain.gain.setValueAtTime(0.2 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.1);
        break;
      }

      case 'land_wood': {
        this.playFilteredNoise(t, 0.065, 'bandpass', 540, 310, 2.8, 0.18 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(180, t);
        osc.frequency.exponentialRampToValueAtTime(68, t + 0.09);
        gain.gain.setValueAtTime(0.22 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.11);
        break;
      }

      case 'land_snow': {
        this.playFilteredNoise(t, 0.09, 'bandpass', 1800, 950, 1.1, 0.22 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(98, t);
        osc.frequency.exponentialRampToValueAtTime(42, t + 0.075);
        gain.gain.setValueAtTime(0.14 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.09);
        break;
      }

      case 'land_metal': {
        this.playFilteredNoise(t, 0.055, 'highpass', 2100, 1400, 1.5, 0.16 * v);
        [430, 675].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.88, t + 0.085);
          gain.gain.setValueAtTime((idx === 0 ? 0.12 : 0.07) * v, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t);
          osc.stop(t + 0.11);
        });
        break;
      }

      case 'ledge': {
        this.playFilteredNoise(t, 0.05, 'bandpass', 900, 1300, 1.8, 0.11 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, t);
        osc.frequency.setValueAtTime(325, t + 0.04);
        gain.gain.setValueAtTime(0.12 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.1);
        break;
      }

      case 'hurt': {
        this.duckMusic(0.25, 0.32);
        this.playFilteredNoise(t, 0.11, 'lowpass', 1400, 220, 1.0, 0.25 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(210, t);
        osc.frequency.linearRampToValueAtTime(66, t + 0.22);
        gain.gain.setValueAtTime(0.22 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.25);
        break;
      }

      case 'pickup_stone': {
        // Tactile double mineral click-clink as cobblestones drop into pouch
        this.playFilteredNoise(t, 0.04, 'bandpass', 2200, 1500, 2.6, 0.15 * v);
        [890, 1180].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          const start = t + idx * 0.045;
          osc.frequency.setValueAtTime(freq, start);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.15, start + 0.04);
          gain.gain.setValueAtTime(0.13 * v, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.065);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(start);
          osc.stop(start + 0.07);
        });
        break;
      }

      case 'pickup_bomb': {
        // Heavy iron/brass casing pickup + brief fuse spark hiss
        this.duckMusic(0.55, 0.25);
        this.playFilteredNoise(t + 0.04, 0.14, 'highpass', 3600, 4800, 1.2, 0.14 * v);
        [330, 495].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          const start = t + idx * 0.055;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.16 * v, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(start);
          osc.stop(start + 0.17);
        });
        break;
      }

      case 'pickup_pamphlet': {
        // Crisp broadsheet paper rustle + warm archival triad chime
        this.duckMusic(0.5, 0.3);
        this.playFilteredNoise(t, 0.09, 'bandpass', 2100, 3400, 1.5, 0.14 * v);
        [523.25, 659.25, 880.0].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          const start = t + 0.03 + idx * 0.055;
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.14 * v, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(start);
          osc.stop(start + 0.24);
        });
        break;
      }

      case 'gate_open': {
        // Heavy iron bolt clank + sliding rumble
        this.playFilteredNoise(t, 0.18, 'bandpass', 420, 260, 2.2, 0.24 * v);
        [290, 210].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          const start = t + idx * 0.06;
          osc.frequency.setValueAtTime(freq, start);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.65, start + 0.11);
          gain.gain.setValueAtTime(0.13 * v, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(start);
          osc.stop(start + 0.13);
        });
        break;
      }

      case 'checkpoint': {
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + i * 0.07);
          gain.gain.setValueAtTime(0.14 * v, t + i * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.07 + 0.18);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.07);
          osc.stop(t + i * 0.07 + 0.19);
        });
        break;
      }

      case 'alert': {
        // Suspicion rising: sharp upward metallic chirp clearly separated from BGM
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(520, t);
        osc.frequency.exponentialRampToValueAtTime(860, t + 0.12);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1200;
        filter.Q.value = 1.6;
        gain.gain.setValueAtTime(0.16 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.16);
        break;
      }

      case 'detected': {
        // Police whistle trill + urgent minor sting (unmistakable vs background chiptune)
        this.duckMusic(0.22, 0.45);
        this.playFilteredNoise(t, 0.16, 'bandpass', 2200, 2600, 4.5, 0.14 * v);
        const whistle = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const wGain = ctx.createGain();
        whistle.type = 'sine';
        whistle.frequency.setValueAtTime(1920, t);
        whistle.frequency.linearRampToValueAtTime(2180, t + 0.09);
        whistle.frequency.linearRampToValueAtTime(1880, t + 0.24);
        lfo.frequency.value = 34;
        lfoGain.gain.value = 95;
        lfo.connect(lfoGain);
        lfoGain.connect(whistle.frequency);

        wGain.gain.setValueAtTime(0.001, t);
        wGain.gain.linearRampToValueAtTime(0.19 * v, t + 0.015);
        wGain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);

        whistle.connect(wGain);
        wGain.connect(this.sfxGain);
        lfo.start(t);
        whistle.start(t);
        lfo.stop(t + 0.27);
        whistle.stop(t + 0.27);

        // Low tension punch underneath whistle
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = 'sawtooth';
        sub.frequency.setValueAtTime(155, t);
        sub.frequency.exponentialRampToValueAtTime(98, t + 0.22);
        subGain.gain.setValueAtTime(0.13 * v, t);
        subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.23);
        sub.connect(subGain);
        subGain.connect(this.sfxGain);
        sub.start(t);
        sub.stop(t + 0.24);
        break;
      }

      case 'stealth_hide': {
        // Soft cloak rustle when entering dark cover
        this.playFilteredNoise(t, 0.11, 'lowpass', 880, 240, 1.2, 0.085 * v);
        break;
      }

      case 'interact': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(460, t);
        osc.frequency.exponentialRampToValueAtTime(690, t + 0.09);
        gain.gain.setValueAtTime(0.16 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.12);
        break;
      }

      case 'explosion': {
        this.duckMusic(0.15, 0.6);
        if (this.noiseBuffer) {
          this.playFilteredNoise(t, 0.48, 'lowpass', 1100, 110, 0.9, 0.44 * v);
        }
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = 'triangle';
        sub.frequency.setValueAtTime(115, t);
        sub.frequency.exponentialRampToValueAtTime(28, t + 0.42);
        subGain.gain.setValueAtTime(0.36 * v, t);
        subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.44);
        sub.connect(subGain);
        subGain.connect(this.sfxGain);
        sub.start(t);
        sub.stop(t + 0.46);
        break;
      }

      case 'dialogue': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(340 + Math.random() * 85, t);
        gain.gain.setValueAtTime(0.045 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.028);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.032);
        break;
      }

      case 'victory': {
        this.duckMusic(0.35, 0.5);
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t + i * 0.11);
          gain.gain.setValueAtTime(0.17 * v, t + i * 0.11);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.11 + 0.28);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.11);
          osc.stop(t + i * 0.11 + 0.3);
        });
        break;
      }

      case 'stone_throw': {
        this.playFilteredNoise(t, 0.075, 'bandpass', 1400, 620, 1.5, 0.16 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(360, t);
        osc.frequency.exponentialRampToValueAtTime(145, t + 0.08);
        gain.gain.setValueAtTime(0.12 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.1);
        break;
      }

      case 'stone_hit': {
        this.playFilteredNoise(t, 0.09, 'bandpass', 1050, 520, 1.6, 0.24 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(195, t);
        osc.frequency.exponentialRampToValueAtTime(75, t + 0.08);
        gain.gain.setValueAtTime(0.17 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.1);
        break;
      }

      case 'melee': {
        // Sharp air-cut lunge whoosh + punchy transient
        this.playFilteredNoise(t, 0.095, 'bandpass', 1900, 480, 1.4, 0.2 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, t);
        osc.frequency.exponentialRampToValueAtTime(72, t + 0.09);
        gain.gain.setValueAtTime(0.14 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.11);
        break;
      }

      case 'rally': {
        [392.0, 523.25, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t + i * 0.06);
          gain.gain.setValueAtTime(0.15 * v, t + i * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.06 + 0.16);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.06);
          osc.stop(t + i * 0.06 + 0.17);
        });
        break;
      }

      case 'whistle': {
        // Shrill two-tone officer whistle blast to summon nearby sector guards
        this.playFilteredNoise(t, 0.24, 'bandpass', 2400, 2900, 5.2, 0.13 * v);
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(2280, t);
        osc.frequency.linearRampToValueAtTime(2540, t + 0.09);
        osc.frequency.linearRampToValueAtTime(2150, t + 0.34);
        lfo.frequency.value = 38;
        lfoGain.gain.value = 115;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.18 * v, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        lfo.start(t);
        osc.start(t);
        lfo.stop(t + 0.37);
        osc.stop(t + 0.37);
        break;
      }

      case 'aim_cue': {
        // Metallic hammer-cock telegraph warning before firearm shot
        [1450, 2100].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(freq, t + i * 0.045);
          gain.gain.setValueAtTime(0.12 * v, t + i * 0.045);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.045 + 0.055);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.045);
          osc.stop(t + i * 0.045 + 0.06);
        });
        break;
      }

      case 'gunshot': {
        // Crisp 1909 revolver/carbine crack
        this.duckMusic(0.32, 0.25);
        this.playFilteredNoise(t, 0.2, 'bandpass', 2400, 380, 0.9, 0.38 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(210, t);
        osc.frequency.exponentialRampToValueAtTime(48, t + 0.14);
        gain.gain.setValueAtTime(0.24 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.16);
        break;
      }

      case 'shield_block': {
        // Clanging wood-and-iron riot shield deflection
        this.playFilteredNoise(t, 0.08, 'highpass', 1800, 2600, 2.2, 0.18 * v);
        [620, 940].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.72, t + 0.11);
          gain.gain.setValueAtTime((i === 0 ? 0.18 : 0.12) * v, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t);
          osc.stop(t + 0.13);
        });
        break;
      }

      case 'pickup_medkit': {
        [440, 554.37, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + i * 0.065);
          gain.gain.setValueAtTime(0.16 * v, t + i * 0.065);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.065 + 0.22);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.065);
          osc.stop(t + i * 0.065 + 0.24);
        });
        break;
      }

      case 'pickup_key': {
        [880, 1174.66, 1396.91].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t + i * 0.05);
          gain.gain.setValueAtTime(0.15 * v, t + i * 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.05 + 0.16);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.05);
          osc.stop(t + i * 0.05 + 0.18);
        });
        break;
      }

      case 'empty_click': {
        // Crisp dry metallic revolver hammer click on an empty chamber
        this.playFilteredNoise(t, 0.028, 'highpass', 3400, 1800, 2.2, 0.24 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1480, t);
        osc.frequency.exponentialRampToValueAtTime(620, t + 0.042);
        gain.gain.setValueAtTime(0.22 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.048);
        osc.connect(gain);
        gain.connect(this.sfxGain!);
        osc.start(t);
        osc.stop(t + 0.055);
        break;
      }

      case 'locked': {
        // Low iron lock rattle when missing keys/conditions
        [155, 130].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(freq, t + i * 0.075);
          gain.gain.setValueAtTime(0.14 * v, t + i * 0.075);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.075 + 0.07);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t + i * 0.075);
          osc.stop(t + i * 0.075 + 0.08);
        });
        break;
      }

      case 'wire_cut': {
        // Crisp metallic cable snip + wire twang + brief electrical spark crackle
        this.playFilteredNoise(t, 0.055, 'highpass', 2600, 1400, 2.0, 0.22 * v);
        this.playFilteredNoise(t + 0.07, 0.085, 'bandpass', 3200, 1800, 3.0, 0.14 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(980, t);
        osc.frequency.exponentialRampToValueAtTime(290, t + 0.16);
        gain.gain.setValueAtTime(0.2 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
        osc.connect(gain);
        gain.connect(this.sfxGain!);
        osc.start(t);
        osc.stop(t + 0.18);
        break;
      }

      case 'car_horn': {
        // Short vintage 1920s Ford T bulb-horn double honk
        const bursts = [0, 0.21];
        for (const offset of bursts) {
          const start = t + offset;
          const dur = offset === 0 ? 0.14 : 0.2;
          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(680, start);
          filter.Q.value = 1.9;
          const master = ctx.createGain();
          master.gain.setValueAtTime(0.001, start);
          master.gain.linearRampToValueAtTime(0.14 * v, start + 0.018);
          master.gain.setValueAtTime(0.125 * v, start + dur - 0.04);
          master.gain.exponentialRampToValueAtTime(0.001, start + dur);
          filter.connect(master);
          master.connect(this.sfxGain!);

          [350, 442].forEach((freq) => {
            const osc = ctx.createOscillator();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq * 0.96, start);
            osc.frequency.linearRampToValueAtTime(freq, start + 0.03);
            osc.frequency.linearRampToValueAtTime(freq * 0.94, start + dur);
            osc.connect(filter);
            osc.start(start);
            osc.stop(start + dur + 0.02);
          });
        }
        break;
      }

      case 'horse_whistle': {
        // Silbido corto criollo de dos tonos para llamar al caballo
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1420, t);
        osc.frequency.exponentialRampToValueAtTime(1920, t + 0.11);
        osc.frequency.setValueAtTime(1880, t + 0.14);
        osc.frequency.exponentialRampToValueAtTime(2260, t + 0.28);
        osc.frequency.exponentialRampToValueAtTime(1780, t + 0.38);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.14 * v, t + 0.025);
        gain.gain.setValueAtTime(0.12 * v, t + 0.12);
        gain.gain.linearRampToValueAtTime(0.025 * v, t + 0.15);
        gain.gain.linearRampToValueAtTime(0.15 * v, t + 0.19);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
        osc.connect(gain);
        gain.connect(this.sfxGain!);
        osc.start(t);
        osc.stop(t + 0.42);
        this.playFilteredNoise(t, 0.34, 'bandpass', 2100, 2500, 5.5, 0.028 * v);
        break;
      }

      case 'hoof_trot': {
        // Pisada suave de casco sobre ripio patagónico (trote)
        this.playFilteredNoise(t, 0.045, 'bandpass', 720, 420, 1.8, 0.085 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(165, t);
        osc.frequency.exponentialRampToValueAtTime(72, t + 0.042);
        gain.gain.setValueAtTime(0.095 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.048);
        osc.connect(gain);
        gain.connect(this.sfxGain!);
        osc.start(t);
        osc.stop(t + 0.055);
        break;
      }

      case 'hoof_gallop': {
        // Doble toque rítmico de cascos sobre ripio al galope tendido
        [0, 0.072].forEach((offset, idx) => {
          const st = t + offset;
          this.playFilteredNoise(st, 0.052, 'bandpass', idx === 0 ? 840 : 660, 380, 1.6, 0.12 * v);
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(idx === 0 ? 190 : 148, st);
          osc.frequency.exponentialRampToValueAtTime(64, st + 0.05);
          gain.gain.setValueAtTime((idx === 0 ? 0.13 : 0.1) * v, st);
          gain.gain.exponentialRampToValueAtTime(0.001, st + 0.058);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(st);
          osc.stop(st + 0.065);
        });
        break;
      }

      case 'horse_shove': {
        // Golpe seco de pecho/envión al abrir paso al galope
        this.playFilteredNoise(t, 0.11, 'lowpass', 620, 180, 1.2, 0.24 * v);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(155, t);
        osc.frequency.exponentialRampToValueAtTime(48, t + 0.14);
        gain.gain.setValueAtTime(0.24 * v, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        osc.connect(gain);
        gain.connect(this.sfxGain!);
        osc.start(t);
        osc.stop(t + 0.17);
        break;
      }
    }
  }
}

export const chiptune = new ChiptuneEngine();
