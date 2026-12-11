export type StrikerType = 'hand' | 'spoon' | 'chopstick';
export type PlateMaterial = 'paper' | 'plastic' | 'metal';
export type SizeLevel = 'small' | 'medium' | 'large';
export type MaracaFill = 'rice' | 'beans' | 'beads';
export type TrumpetLength = 'short' | 'long';
export type GuitarBand = 'thin' | 'thick';

export interface SoundGroup {
  bufs: AudioBuffer[];
  idx: number;
}

export type SoundBank = Record<string, SoundGroup>;

export interface WaveImpulse {
  id: number;
  label: string;
  description: string;
  pitchZone: 'high' | 'mid' | 'low';
  freqHz: number;
  color: string;
  decayMs: number;
  metallic?: boolean;
  grainy?: boolean;
}

/**
 * Exact 44.1 kHz physical acoustic DSP sound bank preserved verbatim from specification.
 * Synthesizes 2nd-order IIR modal resonators, PhOLIES stochastic grain collisions,
 * Karplus-Strong elastomer string waveguides, and early room reflections with
 * 2 organic round-robin buffers per sound.
 */
export function buildPhysicalSoundBank(ctx: AudioContext): SoundBank {
  const SR = ctx.sampleRate || 44100;
  let seed = 12345;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2147483648.0 - 1.0;
  }
  function u01() {
    return (rand() + 1.0) * 0.5;
  }

  function biquadLP(sig: Float32Array, freq: number, q = 0.707) {
    const w0 = (2 * Math.PI * Math.min(freq, SR * 0.47)) / SR;
    const alpha = Math.sin(w0) / (2 * q),
      cosw = Math.cos(w0);
    const a0 = 1 + alpha;
    const b0 = (1 - cosw) / 2 / a0,
      b1 = (1 - cosw) / a0,
      b2 = b0;
    const a1 = (-2 * cosw) / a0,
      a2 = (1 - alpha) / a0;
    const out = new Float32Array(sig.length);
    let x1 = 0,
      x2 = 0,
      y1 = 0,
      y2 = 0;
    for (let i = 0; i < sig.length; i++) {
      const x0 = sig[i];
      const y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      out[i] = y0;
      x2 = x1;
      x1 = x0;
      y2 = y1;
      y1 = y0;
    }
    return out;
  }

  function biquadBP(sig: Float32Array, freq: number, q = 2.0) {
    const w0 = (2 * Math.PI * Math.max(30, Math.min(freq, SR * 0.47))) / SR;
    const alpha = Math.sin(w0) / (2 * q),
      cosw = Math.cos(w0);
    const a0 = 1 + alpha;
    const b0 = alpha / a0,
      b2 = -alpha / a0,
      a1 = (-2 * cosw) / a0,
      a2 = (1 - alpha) / a0;
    const out = new Float32Array(sig.length);
    let x1 = 0,
      x2 = 0,
      y1 = 0,
      y2 = 0;
    for (let i = 0; i < sig.length; i++) {
      const x0 = sig[i];
      const y0 = b0 * x0 + b2 * x2 - a1 * y1 - a2 * y2;
      out[i] = y0;
      x2 = x1;
      x1 = x0;
      y2 = y1;
      y1 = y0;
    }
    return out;
  }

  function modalBank(
    exc: Float32Array,
    modes: Array<[number, number, number]>,
    dur: number
  ) {
    const n = Math.floor(SR * dur);
    const out = new Float32Array(n);
    for (const [freq, amp, tau] of modes) {
      if (freq >= SR * 0.46) continue;
      const r = Math.exp(-1 / (tau * SR));
      const w = (2 * Math.PI * freq) / SR;
      const a1 = -2 * r * Math.cos(w),
        a2 = r * r;
      const b0 = amp * (1 - r) * Math.sin(w) * 1.8;
      let y1 = 0,
        y2 = 0;
      for (let i = 0; i < n; i++) {
        const x = i < exc.length ? exc[i] : 0;
        const y0 = b0 * x - a1 * y1 - a2 * y2;
        out[i] += y0;
        y2 = y1;
        y1 = y0;
      }
    }
    return out;
  }

  function strikerExc(striker: StrikerType) {
    const n = Math.floor(0.06 * SR);
    const exc = new Float32Array(n);
    if (striker === 'hand') {
      // Wide soft finger pad: smooth 9.5ms push + warm <520Hz skin thud (muffles high ring)
      const pn = Math.floor(0.0095 * SR);
      for (let i = 0; i < pn; i++)
        exc[i] += Math.pow(Math.sin((Math.PI * i) / pn), 2.2);
      const ns = new Float32Array(n);
      for (let i = 0; i < n; i++) ns[i] = rand() * Math.exp(-i / (0.006 * SR));
      const lp = biquadLP(ns, 520);
      for (let i = 0; i < n; i++) exc[i] += 0.3 * lp[i];
    } else if (striker === 'spoon') {
      // 2.5g hollow polystyrene spoon: 1.78kHz & 3.15kHz plastic shell clack + 21ms double-bounce chatter
      for (const [ms, g] of [
        [0, 1.0],
        [21, 0.35],
      ]) {
        const off = Math.floor((ms / 1000) * SR),
          pn = Math.floor(0.0018 * SR);
        for (let i = 0; i < pn && off + i < n; i++)
          exc[off + i] += g * Math.pow(Math.sin((Math.PI * i) / pn), 1.3);
        const ns = new Float32Array(n);
        for (let i = 0; i < Math.floor(0.012 * SR) && off + i < n; i++)
          ns[off + i] = rand() * Math.exp(-i / (0.0028 * SR));
        const s1 = biquadBP(ns, 1780, 4.5),
          s2 = biquadBP(ns, 3150, 5.0);
        for (let i = 0; i < n; i++) exc[i] += g * (0.75 * s1[i] + 0.55 * s2[i]);
      }
    } else {
      // Rigid 2mm hardwood chopstick tip: 0.45ms pinpoint impulse + crisp 4.8kHz wood click
      const pn = Math.max(4, Math.floor(0.00045 * SR));
      for (let i = 0; i < pn; i++)
        exc[i] += 1.15 * Math.sin((Math.PI * i) / pn);
      const ns = new Float32Array(n);
      for (let i = 0; i < n; i++)
        ns[i] = rand() * Math.exp(-i / (0.0009 * SR));
      const hi = biquadBP(ns, 4800, 2.6);
      for (let i = 0; i < n; i++) exc[i] += 0.7 * hi[i];
    }
    return exc;
  }

  function toBuffer(sig: Float32Array, peak = 0.85) {
    const extra = Math.floor(0.035 * SR);
    const out = new Float32Array(sig.length + extra);
    out.set(sig);
    for (const [ms, g] of [
      [7.3, 0.25],
      [14.1, -0.16],
      [23.5, 0.11],
    ]) {
      const d = Math.floor((ms / 1000) * SR);
      for (let i = 0; i < sig.length; i++) out[i + d] += sig[i] * g * 0.45;
    }
    let mx = 1e-5;
    for (let i = 0; i < out.length; i++)
      if (Math.abs(out[i]) > mx) mx = Math.abs(out[i]);
    const sc = peak / mx;
    const fade = Math.min(out.length, Math.floor(0.016 * SR));
    for (let i = 0; i < out.length; i++) out[i] *= sc;
    for (let i = 0; i < fade; i++)
      out[out.length - fade + i] *=
        0.5 * (1 + Math.cos((Math.PI * i) / fade));
    const ab = ctx.createBuffer(1, out.length, SR);
    ab.getChannelData(0).set(out);
    return ab;
  }

  function makePlate(mat: PlateMaterial, st: StrikerType) {
    const exc = strikerExc(st);
    if (mat === 'paper') {
      if (st === 'hand')
        return toBuffer(
          biquadLP(
            modalBank(
              exc,
              [
                [96, 1.1, 0.026],
                [158, 0.95, 0.024],
                [235, 0.45, 0.016],
              ],
              0.22
            ),
            1100
          ),
          0.64
        );
      if (st === 'spoon')
        return toBuffer(
          modalBank(
            exc,
            [
              [135, 0.75, 0.02],
              [215, 1.0, 0.022],
              [340, 0.7, 0.016],
              [1760, 0.52, 0.008],
              [2980, 0.34, 0.006],
            ],
            0.24
          ),
          0.82
        );
      return toBuffer(
        modalBank(
          exc,
          [
            [148, 0.55, 0.017],
            [245, 0.85, 0.019],
            [430, 0.75, 0.014],
            [1450, 0.45, 0.007],
            [3900, 0.38, 0.005],
          ],
          0.22
        ),
        0.88
      );
    }
    if (mat === 'plastic') {
      if (st === 'hand')
        return toBuffer(
          biquadLP(
            modalBank(
              exc,
              [
                [155, 1.0, 0.025],
                [268, 1.15, 0.028],
                [420, 0.55, 0.018],
              ],
              0.23
            ),
            920
          ),
          0.68
        );
      if (st === 'spoon')
        return toBuffer(
          modalBank(
            exc,
            [
              [295, 0.75, 0.02],
              [485, 0.95, 0.022],
              [820, 0.8, 0.015],
              [1540, 0.85, 0.011],
              [2480, 0.7, 0.008],
              [3550, 0.45, 0.006],
            ],
            0.25
          ),
          0.85
        );
      return toBuffer(
        modalBank(
          exc,
          [
            [330, 0.5, 0.018],
            [580, 0.75, 0.02],
            [1080, 0.85, 0.015],
            [1950, 0.75, 0.01],
            [3400, 0.65, 0.007],
            [5200, 0.45, 0.005],
          ],
          0.23
        ),
        0.9
      );
    }
    return makeTin('medium', st);
  }

  function makeTin(sz: SizeLevel, st: StrikerType) {
    const [f0, dur, dec] = {
      small: [720, 0.52, 0.1],
      medium: [485, 0.68, 0.14],
      large: [325, 0.84, 0.18],
    }[sz];
    const exc = strikerExc(st);
    const n = Math.floor(SR * dur);
    if (st === 'hand') {
      const m = modalBank(
        exc,
        [
          [165, 0.95, 0.032],
          [f0 * 0.68, 1.1, 0.045],
          [f0, 0.8, 0.05],
          [f0 * 1.52, 0.4, 0.034],
        ],
        0.28
      );
      const foil = new Float32Array(m.length);
      for (let k = 0; k < 24; k++) {
        const p = Math.floor(u01() * 0.045 * SR);
        foil[p] += rand() * Math.exp(-p / (0.02 * SR));
      }
      const fb = biquadBP(foil, 2100, 1.0);
      for (let i = 0; i < m.length; i++) m[i] += 0.35 * fb[i];
      return toBuffer(m, 0.68);
    }
    const ratios = [
      1.0, 1.018, 1.54, 1.56, 2.19, 2.87, 3.64, 4.52, 5.61, 6.85, 8.2, 9.65,
    ];
    const mult = st === 'spoon' ? 0.72 : 1.25;
    const modes: Array<[number, number, number]> = ratios.map((r, i) => [
      f0 * r,
      i < 2 ? 0.42 : 0.78 / (1 + 0.14 * i),
      dec * mult * (i < 2 ? 0.55 : 1.1 / (1 + 0.12 * i)),
    ]);
    const pan = modalBank(exc, modes, dur);
    const shimmer = new Float32Array(n);
    for (let i = 0; i < n; i++)
      shimmer[i] =
        rand() * Math.exp(-i / (dec * (st === 'spoon' ? 0.55 : 0.85) * SR));
    const sh = biquadBP(shimmer, st === 'spoon' ? 3200 : 5400, 1.1);
    for (let i = 0; i < n; i++) pan[i] += (st === 'spoon' ? 0.22 : 0.16) * sh[i];
    return toBuffer(pan, st === 'spoon' ? 0.84 : 0.92);
  }

  function makeCup(sz: SizeLevel) {
    const [f0, dur, tau] = {
      small: [510, 0.22, 0.025],
      medium: [325, 0.26, 0.033],
      large: [196, 0.3, 0.043],
    }[sz];
    const exc = strikerExc('spoon');
    return toBuffer(
      modalBank(
        exc,
        [
          [108, 0.45, 0.018],
          [f0, 1.1, tau],
          [f0 * 1.51, 0.68, tau * 0.62],
          [f0 * 2.19, 0.42, tau * 0.42],
          [f0 * 3.05, 0.24, tau * 0.28],
          [2450, 0.16, 0.005],
        ],
        dur
      ),
      0.88
    );
  }

  function makeMaraca(fill: MaracaFill) {
    const dur = 0.28,
      n = Math.floor(SR * dur);
    const imp = new Float32Array(n);
    const cfg: Record<
      MaracaFill,
      [number, Array<[number, number, number]>]
    > = {
      rice: [
        90,
        [
          [1850, 0.55, 0.0045],
          [3450, 0.95, 0.0038],
          [5850, 1.0, 0.003],
          [8400, 0.65, 0.0022],
        ],
      ],
      beans: [
        17,
        [
          [940, 0.8, 0.0075],
          [1680, 1.0, 0.0065],
          [2790, 0.72, 0.0045],
          [4100, 0.35, 0.003],
        ],
      ],
      beads: [
        32,
        [
          [1480, 0.65, 0.0055],
          [2880, 1.0, 0.0048],
          [4950, 0.92, 0.0036],
          [7200, 0.55, 0.0025],
        ],
      ],
    };
    const [grains, modes] = cfg[fill];
    for (let g = 0; g < grains; g++) {
      const main = u01() < 0.72;
      const t = Math.max(
        0.002,
        Math.min(
          dur - 0.03,
          (main ? 0.032 : 0.108) + rand() * (main ? 0.024 : 0.035)
        )
      );
      const idx = Math.floor(t * SR),
        w = Math.max(3, Math.floor(0.00035 * SR));
      const amp =
        (main ? 0.8 : 0.4) * (0.5 + 0.5 * u01()) * (u01() < 0.5 ? 1 : -1);
      for (let k = 0; k < w && idx + k < n; k++)
        imp[idx + k] += amp * Math.sin((Math.PI * k) / w);
    }
    return toBuffer(modalBank(imp, modes, dur), 0.85);
  }

  function makeTrumpet(len: TrumpetLength) {
    const dur = len === 'short' ? 0.44 : 0.52,
      n = Math.floor(SR * dur);
    const f0 = len === 'short' ? 440 : 196;
    const raw = new Float32Array(n);
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      ph +=
        (f0 *
          (1 - 0.025 * Math.exp(-t / 0.028)) *
          (1 + 0.0045 * Math.sin(2 * Math.PI * 5.2 * t))) /
        SR;
      let s = 0;
      const harms = [1.0, 0.82, 0.58, 0.36, 0.21, 0.12, 0.06];
      for (let h = 0; h < harms.length; h++)
        s += harms[h] * Math.sin(2 * Math.PI * (h + 1) * ph);
      const att = Math.min(1, Math.pow(t / 0.028, 1.15));
      const rel =
        t < dur - 0.13 ? 1 : Math.exp(-(t - (dur - 0.13)) / 0.042);
      raw[i] = (s * 0.4 + rand() * 0.08 * Math.exp(-t / 0.07)) * att * rel;
    }
    const c1 = biquadBP(raw, f0 * 1.1, 1.8),
      c2 = biquadBP(raw, f0 * 2.2, 2.0);
    const lp = biquadLP(raw, len === 'short' ? 2800 : 2000);
    for (let i = 0; i < n; i++)
      lp[i] = 0.65 * lp[i] + 0.35 * c1[i] + 0.22 * c2[i];
    return toBuffer(lp, 0.86);
  }

  function makeGuitar(band: GuitarBand) {
    const dur = 0.56,
      n = Math.floor(SR * dur);
    const f0 = band === 'thin' ? 262 : 138;
    const dlen = Math.floor(SR / f0);
    const buf = new Float32Array(dlen);
    const pp = Math.floor(0.31 * dlen);
    for (let i = 0; i < dlen; i++) {
      const tri = i <= pp ? i / pp : (dlen - i) / (dlen - pp);
      buf[i] = (tri - 0.5) * 1.6 + rand() * 0.14;
    }
    buf.set(biquadLP(buf, band === 'thin' ? 2100 : 1350));
    const str = new Float32Array(n);
    let ptr = 0,
      prev = 0;
    const damp = band === 'thin' ? 0.38 : 0.46,
      fb = 0.992;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const rate = 1 + 0.022 * Math.exp(-t / 0.048);
      const i0 = Math.floor(ptr) % dlen,
        i1 = (i0 + 1) % dlen,
        fr = ptr - Math.floor(ptr);
      const cur = buf[i0] * (1 - fr) + buf[i1] * fr;
      str[i] = cur * Math.exp(-t / 0.22);
      buf[i0] = ((1 - damp) * cur + damp * prev) * fb;
      prev = cur;
      ptr += rate;
      if (ptr >= dlen) ptr -= dlen;
    }
    const body = modalBank(
      str,
      [
        [195, 0.6, 0.04],
        [325, 0.9, 0.048],
        [540, 0.5, 0.032],
      ],
      dur
    );
    for (let i = 0; i < n; i++) str[i] = 0.55 * str[i] + 0.5 * body[i];
    return toBuffer(str, 0.88);
  }

  const groups: SoundBank = {};
  const add = (k: string, fn: () => AudioBuffer) => {
    groups[k] = { bufs: [fn(), fn()], idx: 0 };
  };
  for (const st of ['hand', 'spoon', 'chopstick'] as StrikerType[]) {
    add(`plate_paper_${st}`, () => makePlate('paper', st));
    add(`plate_plastic_${st}`, () => makePlate('plastic', st));
    add(`plate_metal_${st}`, () => makePlate('metal', st));
  }
  for (const sz of ['small', 'medium', 'large'] as SizeLevel[]) {
    add(`cup_${sz}`, () => makeCup(sz));
    add(`tin_${sz}`, () => makeTin(sz, 'chopstick'));
  }
  for (const fl of ['rice', 'beans', 'beads'] as MaracaFill[])
    add(`maraca_${fl}`, () => makeMaraca(fl));
  for (const tl of ['short', 'long'] as TrumpetLength[])
    add(`trumpet_${tl}`, () => makeTrumpet(tl));
  for (const bd of ['thin', 'thick'] as GuitarBand[])
    add(`guitar_${bd}`, () => makeGuitar(bd));
  return groups;
}

class SoundLabAudioEngine {
  private ctx: AudioContext | null = null;
  private bank: SoundBank | null = null;

  public ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.bank && this.ctx) {
      this.bank = buildPhysicalSoundBank(this.ctx);
    }
    return this.ctx;
  }

  public play(key: string, gainValue = 0.92): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.bank) return;
    const group = this.bank[key];
    if (!group || group.bufs.length === 0) return;

    const buf = group.bufs[group.idx % group.bufs.length];
    group.idx = (group.idx + 1) % group.bufs.length;

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const gain = ctx.createGain();
    gain.gain.value = gainValue;

    src.connect(gain);
    gain.connect(ctx.destination);
    src.start(0);
  }
}

export const soundEngine = new SoundLabAudioEngine();

export const STRIKER_GAIN: Record<StrikerType, number> = {
  hand: 0.72,
  spoon: 0.9,
  chopstick: 0.98,
};
