# Transfer Guide & Master Blueprint: *Join the Band!* (TK Sound Science App) → Google AI Studio

This document ensures **zero work goes to waste** when moving your finished interactive science app into **Google AI Studio Build** (`https://aistudio.google.com/apps`) to publish a clean, standalone **`https://<your-app>.run.app`** iPad app link (Google's equivalent to `*.chatgpt.site`).

> [!TIP]
> You can **both** transfer our exact working code directly into AI Studio's Code Editor in ~60 seconds **and** attach this `.md` file in AI Studio's chat whenever you want Gemini in AI Studio to add new features (like Gemini 3.8 human teacher TTS or illustrated characters) without breaking our custom sound physics!

---

## Part 1: How to Transfer Your Exact Code into Google AI Studio (3 Ways)

### Method A: Exact 1:1 Code Paste in AI Studio's `Code` Tab (Fastest — Keeps 100% of Current UI & Physics)

Google AI Studio Build does not have an "Upload `.zip`" button yet, **but it gives you full read/write access to every file in its `Code` tab**:

1. **Open your single-file export here in Antigravity:**
   Click [join-the-band-gemini-canvas.html](file:///Users/preetesh/.gemini/antigravity/brain/69115007-d1c7-420c-a1da-9ceffa4b22eb/scratch/join-the-band-gemini-canvas.html), press **`⌘A`** (Select All), then **`⌘C`** (Copy).
2. **Create a minimal starter shell in Google AI Studio Build:**
   - Go to **https://aistudio.google.com/apps** (sign in with your Google account).
   - In the Build prompt box, enter:
     ```text
     Create a minimal static HTML/JS Vite app where index.html serves the entire application directly with no React root override.
     ```
3. **Replace `index.html` in the `Code` tab:**
   - Once AI Studio finishes creating the starter files, switch from **Preview** to the **`Code`** tab at the top.
   - Click `index.html` in the left file tree.
   - Press **`⌘A` → Delete**, then press **`⌘V`** to paste our complete [join-the-band-gemini-canvas.html](file:///Users/preetesh/.gemini/antigravity/brain/69115007-d1c7-420c-a1da-9ceffa4b22eb/scratch/join-the-band-gemini-canvas.html).
   - *(Optional — to also keep the 47 lossless studio recordings instead of the pure-JS DSP engine)*: In AI Studio's `Code` file tree, create a new file `public/sounds.js`, paste the contents of [sounds.js](file:///Users/preetesh/.gemini/antigravity/brain/69115007-d1c7-420c-a1da-9ceffa4b22eb/scratch/join-the-band-ipad-pwa/sounds.js), and add `<script src="/sounds.js"></script>` right above the main `<script>` tag in `index.html`.
4. **Publish your standalone iPad URL (`*.run.app`):**
   - Switch back to **Preview** to verify the plates, strikers, cups, maraca, trumpet, guitar, and rhythm band work.
   - Click **Publish / Deploy to Cloud Run** in the top-right corner of AI Studio.
   - Open the resulting **`https://<app-name>.run.app`** link in **Safari on your iPad** → tap **Share (⬆️) → Add to Home Screen**!

---

### Method B: Attach Code + This Spec `.md` Directly to AI Studio's Build Prompt (Best if You Also Want Gemini Human Voiceover!)

Because Google AI Studio Build automatically wires `process.env.GEMINI_API_KEY` into your app on the backend, AI Studio can **upgrade the voiceover to real `gemini-3.8-flash-tts` studio human teacher audio** while keeping all of our sound physics intact!

1. Go to **https://aistudio.google.com/apps**.
2. Click the **`+` (Attach files)** button in the Build prompt box and attach **both**:
   - This file: [ai-studio-transfer-guide.md](file:///Users/preetesh/.gemini/antigravity/brain/69115007-d1c7-420c-a1da-9ceffa4b22eb/ai-studio-transfer-guide.md)
   - The working single-file app: [join-the-band-gemini-canvas.html](file:///Users/preetesh/.gemini/antigravity/brain/69115007-d1c7-420c-a1da-9ceffa4b22eb/scratch/join-the-band-gemini-canvas.html)
3. Paste this exact prompt into AI Studio Build:
   ```text
   Build the "Join the Band! — TK Sound Science Lab" iPad PWA using the attached join-the-band-gemini-canvas.html and ai-studio-transfer-guide.md specification.
   CRITICAL RULES:
   1. Keep the EXACT 44.1 kHz physical acoustic DSP sound engine (buildPhysicalSoundBank) from join-the-band-gemini-canvas.html verbatim — DO NOT replace it with basic Web Audio sine/sawtooth oscillators, and preserve the distinct Fingers, Plastic Spoon, and Chopstick striker physics.
   2. Keep all 4 stations (1. Plates/Materials, 2. Big & Small High/Low Pitch + Prediction Game, 3. Engineer Instrument Builder with Maraca/Cup Drums/Paper Trumpet/Rubber-Band Cup Guitar + iPad DeviceMotion shake, 4. 4-Beat Rhythm Band Sequencer).
   3. Upgrade the speak() teacher voiceover function to call Gemini TTS (gemini-3.8-flash-tts, voice "Sulafat", warm kindergarten teacher style) with client-side AudioBuffer caching so every prompt only synthesizes once and plays instantly thereafter, falling back gracefully to the filtered Web Speech voice selector if offline.
   4. Include full iPadOS standalone PWA support (manifest.webmanifest, apple-mobile-web-app-capable, custom SVG/canvas-generated PNG apple-touch-icon, safe-area insets, zero text selection/zoom).
   ```
4. Click **Run / Build**, test in Preview, and click **Publish** (top-right) to get your **`https://...run.app`** link!

---

### Method C: GitHub Sync into AI Studio Build

Google AI Studio Build supports two-way **GitHub sync**:
1. Push the folder [join-the-band-ipad-pwa](file:///Users/preetesh/.gemini/antigravity/brain/69115007-d1c7-420c-a1da-9ceffa4b22eb/scratch/join-the-band-ipad-pwa) (`index.html`, `sounds.js`, `sw.js`, `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png`) to a GitHub repository.
2. Connect that GitHub repo inside Google AI Studio Build settings (or GitHub Pages / Netlify) to publish directly.

---

## Part 2: Complete Curriculum & UX Specification (For AI Studio Agent Context)

 Everything below is written so **Google AI Studio's coding agent** can read this `.md` file directly and understand every educational, visual, acoustic, and iPad requirement.

### 1. Source Lesson Metadata
- **Curriculum:** *Science is Elementary* — Transitional Kindergarten (TK, ages 4–5), **Lesson 7: Join the Band**
- **Big Idea:** *"We can make music with everyday objects."*
- **CA PTK Learning Foundations:**
  - *Physical Science 2.2:* Sound Waves
  - *Science & Engineering Practices:* 1.1 Making Observations, 1.2 Comparing & Contrasting, 1.5 Making Predictions, 1.6 Investigations, 1.10 Formulating & Communicating Explanations and Solutions
- **Core Objectives:**
  1. Explore and describe differences in sounds made by manipulating different objects (**Paper Plate vs. Plastic Plate vs. Metal Pie Tin**) using different strikers (**Fingers vs. Plastic Spoon vs. Chopstick**).
  2. Observe and predict how the **size** of an object affects pitch when tapped (**Small = Higher sound 🐦**, **Medium = Middle sound 🎵**, **Large = Lower sound 🐻**) across **Plastic Cups** and **Aluminum Pie Tins**.
  3. Act as an **Engineer** to design, combine everyday materials, and play DIY musical instruments (**Spoon-Egg Maraca**, **Tenor Cup Drum Set**, **Paper-Roll Trumpet**, **Rubber-Band Cup Guitar**).
- **Key Vocabulary (Highlighted Visually & Spoken Aloud):**
  - **Rhythm:** A repeating pattern of sounds.
  - **Engineer:** A person who uses science to solve problems.

---

### 2. Child-Friendly UX & iPad PWA Requirements (Age 5 / Non-Readers)
- **Touch Latency & Gestures:**
  - Bind all playable instruments and buttons to `pointerdown` (never `click`) for `< 10 ms` touch-to-sound response and multi-finger drumming.
  - Set `touch-action: manipulation`, `user-select: none`, `-webkit-user-select: none`, and `-webkit-touch-callout: none` globally so rapid 5-year-old multi-touch tapping never triggers iPad Safari double-tap zoom, text selection, or magnifier loupes.
  - Auto-unlock `AudioContext` (`ctx.resume()`) on every `pointerdown` in case iPadOS backgrounded the app.
- **iPad Home Screen Standalone Mode:**
  - Include `<meta name="apple-mobile-web-app-capable" content="yes" />`, `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />`, and `env(safe-area-inset-*)` body padding.
  - Provide an **"📲 Save as iPad App"** helper modal (auto-hidden when `window.navigator.standalone === true` or `(display-mode: standalone)` matches) explaining **Safari → Share (⬆️) → Add to Home Screen**.
- **Visual Feedback on Every Sound:**
  - Live `<canvas>` sound-wave oscilloscope bar whose wave frequency, amplitude, color, and descriptive badge dynamically reflect the physics of what was just tapped (slow wide indigo waves for Low sounds, fast tight rose/violet waves for High/Metallic sounds).
  - Elastic scale-bounce animation (`popBounce`), expanding colored ripple ring, and floating emoji musical notes on every tap.

---

### 3. The 4 Interactive Stations

#### Station 1: `🍽️ 1. Plates` (Comparing Materials & Strikers)
- **Striker Selector (3 large buttons):** `✋ Fingers`, `🥄 Plastic Spoon` (default), `🥢 Chopstick`.
- **3 Tappable Plates (SVG-illustrated cards):**
  1. **Paper Plate** (white pleated-rim SVG)
  2. **Plastic Plate** (glossy sky-blue dish SVG)
  3. **Metal Pie Tin** (crimped shiny aluminum foil pan SVG)
- **Crucial Acoustic Rule — Striker × Material Matrix (9 distinct sounds!):**
  - **✋ Fingers (`gain = 0.72`):** Soft 9.5 ms skin-pad impact that physically **muffles/damps** high frequencies (`< 950–1550 Hz`). On the metal pie tin, fingers must **NOT** trigger a bright bell ping — they flex the thin aluminum sheet into a muffled *foil-crinkle thud*!
  - **🥄 Plastic Spoon (`gain = 0.90`):** Lightweight 2.5 g hollow polystyrene bowl (`1,780 Hz` & `3,150 Hz` own-shell resonances) with a signature **`~21 ms` double-bounce micro-chatter** (*clack-chk* dish clatter on plastic; splashy *clink-shhh* on the foil pie tin).
  - **🥢 Chopstick (`gain = 0.98`):** Hard 2 mm wooden point (`0.45 ms` sharp impulse, zero damping, zero chatter) — dry *tick-tup* on paper, crisp high *tick* on plastic, and bright, long-ringing crystalline metallic *PING!* on the pie tin.

#### Station 2: `🥤 2. Big & Small` (Size vs. Pitch + Prediction Mini-Game)
- **Object Switcher:** Toggle between **`🥤 Plastic Cups`** and **`🥧 Metal Pie Tins`**.
- **Visual Pitch Reference Meters:**
  - `🐦 HIGH Sound — Smaller objects vibrate faster!` (lights up rose when Small is tapped)
  - `🐻 LOW Sound — Bigger objects make lower sounds!` (lights up indigo when Large is tapped)
- **3 Graduated Tappable Sizes:** `Small` (`68–70px` SVG, High pitch), `Medium` (`96–98px` SVG, Middle pitch), `Large` (`124–126px` SVG, Low pitch).
- **"🌟 Play Guess High or Low!" Prediction Mode:**
  - Alternates asking the child to predict and tap which cup/pie tin makes the **higher** sound or **lower** sound, celebrating right observations and gently prompting them to compare again if they tap another size first.

#### Station 3: `🛠️ 3. Build It!` (Be an Engineer — DIY Instrument Workshop)
Displays the **Engineer** vocabulary banner and lets kids customize & play the 4 DIY everyday instruments from Lesson 7 (Pages 5–7):
1. **🥚 Spoon-Egg Maraca:**
   - Step 1: Choose filling inside the plastic egg: **`🍚 Dry Rice`** (~90 crisp high-frequency micro-grains), **`🫘 Dried Beans`** (~17 chunky low-mid hollow knocks), or **`📿 Beads`** (~32 bright acrylic clicks).
   - Step 2: Toggle **`🥄🩹 Tape two plastic spoons for a handle`** (updates the live SVG showing two spoons taped around the yellow plastic egg with masking tape).
   - Play by **tapping** the giant Maraca card **OR physically shaking the iPad** (`DeviceMotionEvent` with iOS `requestPermission()` on first tap).
2. **🥁 Tenor Cup Drum Set:**
   - 3 upside-down colored plastic cups taped together (`Small Cup`, `Medium Cup`, `Large Cup`) playable simultaneously with multi-touch.
3. **🎺 Paper-Roll Trumpet:**
   - Choose **`📜 Short Paper Cone`** (higher `440 Hz` brassy horn toot) or **`🧻 Long Paper Towel Roll`** (deep `196 Hz` cardboard-tube horn bwaah), then tap to toot.
4. **🎸 Rubber-Band Cup Guitar:**
   - Choose **`〰️ Thin Rubber Band`** (higher `262 Hz` bouncy rubber pluck) or **`➖ Thick Rubber Band`** (deep `138 Hz` bass rubber pluck stretched vertically across a cup), then tap to pluck.

#### Station 4: `🎶 4. Rhythm Band` (4-Beat Visual Pattern Sequencer)
- Displays the **Rhythm** vocabulary banner (*"Rhythm: A repeating pattern of sounds! 1 - 2 - 3 - 4"*).
- 4 tracks (`🥁 Cup Drum`, `🥚 Egg Maraca`, `🥧 Pie Tin`, `🎺 Paper Trumpet`) × 4 big tappable beat cells (`⭐ 1`, `⭐ 2`, `⭐ 3`, `⭐ 4`) at `~125 BPM` (`480 ms` per step).
- Controls: **`▶️ PLAY BAND / ⏹️ STOP BAND`**, **`🎲 Fun Pattern`** (cycles curated rhythm grooves), and **`🧹 Clear`**.

---

## Part 3: Complete 44.1 kHz Physical Acoustic DSP Engine (Preserve Verbatim!)

> [!IMPORTANT]
> Never replace this engine with plain `OscillatorNode` (`sine` / `triangle` / `sawtooth`) pitch sweeps — plain oscillators sound like 8-bit video-game lasers. The pure-JS engine below synthesizes true 44.1 kHz `AudioBuffer`s at startup using 2nd-order IIR modal resonators, Perry Cook's PhOLIES stochastic grain collisions, Karplus-Strong elastomer string waveguides, and room early reflections, with 2 organic round-robin variations per sound.

```javascript
window.buildPhysicalSoundBank = function (ctx) {
  const SR = ctx.sampleRate || 44100;
  let seed = 12345;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2147483648.0 - 1.0;
  }
  function u01() {
    return (rand() + 1.0) * 0.5;
  }

  function biquadLP(sig, freq, q = 0.707) {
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
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < sig.length; i++) {
      const x0 = sig[i];
      const y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      out[i] = y0;
      x2 = x1; x1 = x0; y2 = y1; y1 = y0;
    }
    return out;
  }

  function biquadBP(sig, freq, q = 2.0) {
    const w0 = (2 * Math.PI * Math.max(30, Math.min(freq, SR * 0.47))) / SR;
    const alpha = Math.sin(w0) / (2 * q),
      cosw = Math.cos(w0);
    const a0 = 1 + alpha;
    const b0 = alpha / a0,
      b2 = -alpha / a0,
      a1 = (-2 * cosw) / a0,
      a2 = (1 - alpha) / a0;
    const out = new Float32Array(sig.length);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < sig.length; i++) {
      const x0 = sig[i];
      const y0 = b0 * x0 + b2 * x2 - a1 * y1 - a2 * y2;
      out[i] = y0;
      x2 = x1; x1 = x0; y2 = y1; y1 = y0;
    }
    return out;
  }

  function modalBank(exc, modes, dur) {
    const n = Math.floor(SR * dur);
    const out = new Float32Array(n);
    for (const [freq, amp, tau] of modes) {
      if (freq >= SR * 0.46) continue;
      const r = Math.exp(-1 / (tau * SR));
      const w = (2 * Math.PI * freq) / SR;
      const a1 = -2 * r * Math.cos(w),
        a2 = r * r;
      const b0 = amp * (1 - r) * Math.sin(w) * 1.8;
      let y1 = 0, y2 = 0;
      for (let i = 0; i < n; i++) {
        const x = i < exc.length ? exc[i] : 0;
        const y0 = b0 * x - a1 * y1 - a2 * y2;
        out[i] += y0;
        y2 = y1; y1 = y0;
      }
    }
    return out;
  }

  function strikerExc(striker) {
    const n = Math.floor(0.06 * SR);
    const exc = new Float32Array(n);
    if (striker === 'hand') {
      // Wide soft finger pad: smooth 9.5ms push + warm <520Hz skin thud (muffles high ring)
      const pn = Math.floor(0.0095 * SR);
      for (let i = 0; i < pn; i++) exc[i] += Math.pow(Math.sin((Math.PI * i) / pn), 2.2);
      const ns = new Float32Array(n);
      for (let i = 0; i < n; i++) ns[i] = rand() * Math.exp(-i / (0.006 * SR));
      const lp = biquadLP(ns, 520);
      for (let i = 0; i < n; i++) exc[i] += 0.3 * lp[i];
    } else if (striker === 'spoon') {
      // 2.5g hollow polystyrene spoon: 1.78kHz & 3.15kHz plastic shell clack + 21ms double-bounce chatter
      for (const [ms, g] of [[0, 1.0], [21, 0.35]]) {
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
      for (let i = 0; i < pn; i++) exc[i] += 1.15 * Math.sin((Math.PI * i) / pn);
      const ns = new Float32Array(n);
      for (let i = 0; i < n; i++) ns[i] = rand() * Math.exp(-i / (0.0009 * SR));
      const hi = biquadBP(ns, 4800, 2.6);
      for (let i = 0; i < n; i++) exc[i] += 0.7 * hi[i];
    }
    return exc;
  }

  function toBuffer(sig, peak = 0.85) {
    const extra = Math.floor(0.035 * SR);
    const out = new Float32Array(sig.length + extra);
    out.set(sig);
    for (const [ms, g] of [[7.3, 0.25], [14.1, -0.16], [23.5, 0.11]]) {
      const d = Math.floor((ms / 1000) * SR);
      for (let i = 0; i < sig.length; i++) out[i + d] += sig[i] * g * 0.45;
    }
    let mx = 1e-5;
    for (let i = 0; i < out.length; i++) if (Math.abs(out[i]) > mx) mx = Math.abs(out[i]);
    const sc = peak / mx;
    const fade = Math.min(out.length, Math.floor(0.016 * SR));
    for (let i = 0; i < out.length; i++) out[i] *= sc;
    for (let i = 0; i < fade; i++)
      out[out.length - fade + i] *= 0.5 * (1 + Math.cos((Math.PI * i) / fade));
    const ab = ctx.createBuffer(1, out.length, SR);
    ab.getChannelData(0).set(out);
    return ab;
  }

  function makePlate(mat, st) {
    const exc = strikerExc(st);
    if (mat === 'paper') {
      if (st === 'hand') return toBuffer(biquadLP(modalBank(exc, [[96,1.1,0.026],[158,0.95,0.024],[235,0.45,0.016]], 0.22), 1100), 0.64);
      if (st === 'spoon') return toBuffer(modalBank(exc, [[135,0.75,0.02],[215,1.0,0.022],[340,0.7,0.016],[1760,0.52,0.008],[2980,0.34,0.006]], 0.24), 0.82);
      return toBuffer(modalBank(exc, [[148,0.55,0.017],[245,0.85,0.019],[430,0.75,0.014],[1450,0.45,0.007],[3900,0.38,0.005]], 0.22), 0.88);
    }
    if (mat === 'plastic') {
      if (st === 'hand') return toBuffer(biquadLP(modalBank(exc, [[155,1.0,0.025],[268,1.15,0.028],[420,0.55,0.018]], 0.23), 920), 0.68);
      if (st === 'spoon') return toBuffer(modalBank(exc, [[295,0.75,0.02],[485,0.95,0.022],[820,0.8,0.015],[1540,0.85,0.011],[2480,0.7,0.008],[3550,0.45,0.006]], 0.25), 0.85);
      return toBuffer(modalBank(exc, [[330,0.5,0.018],[580,0.75,0.02],[1080,0.85,0.015],[1950,0.75,0.01],[3400,0.65,0.007],[5200,0.45,0.005]], 0.23), 0.90);
    }
    return makeTin('medium', st);
  }

  function makeTin(sz, st) {
    const [f0, dur, dec] = { small: [720, 0.52, 0.10], medium: [485, 0.68, 0.14], large: [325, 0.84, 0.18] }[sz];
    const exc = strikerExc(st);
    const n = Math.floor(SR * dur);
    if (st === 'hand') {
      const m = modalBank(exc, [[165,0.95,0.032],[f0*0.68,1.1,0.045],[f0,0.8,0.05],[f0*1.52,0.4,0.034]], 0.28);
      const foil = new Float32Array(m.length);
      for (let k = 0; k < 24; k++) { const p = Math.floor(u01()*0.045*SR); foil[p] += rand()*Math.exp(-p/(0.02*SR)); }
      const fb = biquadBP(foil, 2100, 1.0);
      for (let i = 0; i < m.length; i++) m[i] += 0.35 * fb[i];
      return toBuffer(m, 0.68);
    }
    const ratios = [1.0, 1.018, 1.54, 1.56, 2.19, 2.87, 3.64, 4.52, 5.61, 6.85, 8.20, 9.65];
    const mult = st === 'spoon' ? 0.72 : 1.25;
    const modes = ratios.map((r, i) => [f0 * r, i < 2 ? 0.42 : 0.78 / (1 + 0.14 * i), dec * mult * (i < 2 ? 0.55 : 1.1 / (1 + 0.12 * i))]);
    const pan = modalBank(exc, modes, dur);
    const shimmer = new Float32Array(n);
    for (let i = 0; i < n; i++) shimmer[i] = rand() * Math.exp(-i / (dec * (st === 'spoon' ? 0.55 : 0.85) * SR));
    const sh = biquadBP(shimmer, st === 'spoon' ? 3200 : 5400, 1.1);
    for (let i = 0; i < n; i++) pan[i] += (st === 'spoon' ? 0.22 : 0.16) * sh[i];
    return toBuffer(pan, st === 'spoon' ? 0.84 : 0.92);
  }

  function makeCup(sz) {
    const [f0, dur, tau] = { small: [510, 0.22, 0.025], medium: [325, 0.26, 0.033], large: [196, 0.30, 0.043] }[sz];
    const exc = strikerExc('spoon');
    return toBuffer(modalBank(exc, [[108,0.45,0.018],[f0,1.1,tau],[f0*1.51,0.68,tau*0.62],[f0*2.19,0.42,tau*0.42],[f0*3.05,0.24,tau*0.28],[2450,0.16,0.005]], dur), 0.88);
  }

  function makeMaraca(fill) {
    const dur = 0.28, n = Math.floor(SR * dur);
    const imp = new Float32Array(n);
    const [grains, modes] = {
      rice: [90, [[1850,0.55,0.0045],[3450,0.95,0.0038],[5850,1.0,0.003],[8400,0.65,0.0022]]],
      beans: [17, [[940,0.8,0.0075],[1680,1.0,0.0065],[2790,0.72,0.0045],[4100,0.35,0.003]]],
      beads: [32, [[1480,0.65,0.0055],[2880,1.0,0.0048],[4950,0.92,0.0036],[7200,0.55,0.0025]]]
    }[fill];
    for (let g = 0; g < grains; g++) {
      const main = u01() < 0.72;
      const t = Math.max(0.002, Math.min(dur - 0.03, (main ? 0.032 : 0.108) + rand() * (main ? 0.024 : 0.035)));
      const idx = Math.floor(t * SR), w = Math.max(3, Math.floor(0.00035 * SR));
      const amp = (main ? 0.8 : 0.4) * (0.5 + 0.5 * u01()) * (u01() < 0.5 ? 1 : -1);
      for (let k = 0; k < w && idx + k < n; k++) imp[idx + k] += amp * Math.sin((Math.PI * k) / w);
    }
    return toBuffer(modalBank(imp, modes, dur), 0.85);
  }

  function makeTrumpet(len) {
    const dur = len === 'short' ? 0.44 : 0.52, n = Math.floor(SR * dur);
    const f0 = len === 'short' ? 440 : 196;
    const raw = new Float32Array(n);
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      ph += (f0 * (1 - 0.025 * Math.exp(-t / 0.028)) * (1 + 0.0045 * Math.sin(2 * Math.PI * 5.2 * t))) / SR;
      let s = 0;
      const harms = [1.0, 0.82, 0.58, 0.36, 0.21, 0.12, 0.06];
      for (let h = 0; h < harms.length; h++) s += harms[h] * Math.sin(2 * Math.PI * (h + 1) * ph);
      const att = Math.min(1, Math.pow(t / 0.028, 1.15));
      const rel = t < dur - 0.13 ? 1 : Math.exp(-(t - (dur - 0.13)) / 0.042);
      raw[i] = (s * 0.4 + rand() * 0.08 * Math.exp(-t / 0.07)) * att * rel;
    }
    const c1 = biquadBP(raw, f0 * 1.1, 1.8), c2 = biquadBP(raw, f0 * 2.2, 2.0);
    const lp = biquadLP(raw, len === 'short' ? 2800 : 2000);
    for (let i = 0; i < n; i++) lp[i] = 0.65 * lp[i] + 0.35 * c1[i] + 0.22 * c2[i];
    return toBuffer(lp, 0.86);
  }

  function makeGuitar(band) {
    const dur = 0.56, n = Math.floor(SR * dur);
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
    let ptr = 0, prev = 0;
    const damp = band === 'thin' ? 0.38 : 0.46, fb = 0.992;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const rate = 1 + 0.022 * Math.exp(-t / 0.048);
      const i0 = Math.floor(ptr) % dlen, i1 = (i0 + 1) % dlen, fr = ptr - Math.floor(ptr);
      const cur = buf[i0] * (1 - fr) + buf[i1] * fr;
      str[i] = cur * Math.exp(-t / 0.22);
      buf[i0] = ((1 - damp) * cur + damp * prev) * fb;
      prev = cur;
      ptr += rate;
      if (ptr >= dlen) ptr -= dlen;
    }
    const body = modalBank(str, [[195,0.6,0.04],[325,0.9,0.048],[540,0.5,0.032]], dur);
    for (let i = 0; i < n; i++) str[i] = 0.55 * str[i] + 0.5 * body[i];
    return toBuffer(str, 0.88);
  }

  const groups = {};
  const add = (k, fn) => { groups[k] = { bufs: [fn(), fn()], idx: 0 }; };
  for (const st of ['hand', 'spoon', 'chopstick']) {
    add(`plate_paper_${st}`, () => makePlate('paper', st));
    add(`plate_plastic_${st}`, () => makePlate('plastic', st));
    add(`plate_metal_${st}`, () => makePlate('metal', st));
  }
  for (const sz of ['small', 'medium', 'large']) {
    add(`cup_${sz}`, () => makeCup(sz));
    add(`tin_${sz}`, () => makeTin(sz, 'chopstick'));
  }
  for (const fl of ['rice', 'beans', 'beads']) add(`maraca_${fl}`, () => makeMaraca(fl));
  for (const tl of ['short', 'long']) add(`trumpet_${tl}`, () => makeTrumpet(tl));
  for (const bd of ['thin', 'thick']) add(`guitar_${bd}`, () => makeGuitar(bd));
  return groups;
};
```

---

## Part 4: Gemini 3.8 Human Teacher Voiceover Integration (For Google AI Studio Build)

Inside **Google AI Studio Build**, `@google/genai` and `process.env.GEMINI_API_KEY` are natively available (and securely proxied when deployed to Cloud Run). Use **`gemini-3.8-flash-tts`** with the warm **`Sulafat`** studio voice and in-memory `AudioBuffer` caching so every teacher prompt sounds like a real, caring kindergarten teacher:

```typescript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { apiVersion: "v1beta" },
});

const ttsBufferCache = new Map<string, AudioBuffer>();
let activeVoiceSource: AudioBufferSourceNode | null = null;

export async function speakTeacherLine(text: string, audioCtx: AudioContext, fallbackSpeak: (t: string) => void) {
  if (activeVoiceSource) {
    try { activeVoiceSource.stop(); } catch {}
    activeVoiceSource = null;
  }

  // 1. Play instantly from cache if already synthesized
  if (ttsBufferCache.has(text)) {
    const src = audioCtx.createBufferSource();
    src.buffer = ttsBufferCache.get(text)!;
    src.connect(audioCtx.destination);
    src.start(0);
    activeVoiceSource = src;
    return;
  }

  // 2. Synthesize warm human kindergarten teacher voice via Gemini 3.8 Flash TTS
  try {
    const interaction = await ai.interactions.create({
      model: "gemini-3.8-flash-tts",
      input: [{
        type: "user_input",
        content: [{
          type: "text",
          text,
          annotations: [{
            type: "speech_metadata",
            style: "warm, gentle, joyful kindergarten teacher speaking clearly to 5-year-olds",
          }],
        }],
      }],
      response_format: { type: "audio" }, // returns 24 kHz 16-bit WAV
      generation_config: {
        speech_config: [{ voice: "Sulafat" }],
      },
      store: false,
    });

    const b64 = interaction.output_audio?.data;
    if (!b64) throw new Error("Empty audio");
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

    const decoded = await audioCtx.decodeAudioData(bytes.buffer);
    ttsBufferCache.set(text, decoded);

    const src = audioCtx.createBufferSource();
    src.buffer = decoded;
    src.connect(audioCtx.destination);
    src.start(0);
    activeVoiceSource = src;
  } catch {
    // Offline fallback: filtered non-novelty Web Speech voice at natural pitch = 1.0
    fallbackSpeak(text);
  }
}
```

---

## Part 5: Quick File Map of Everything Built Locally on Your Mac

| File | Purpose |
| :--- | :--- |
| [join-the-band-gemini-canvas.html](file:///Users/preetesh/.gemini/antigravity/brain/69115007-d1c7-420c-a1da-9ceffa4b22eb/scratch/join-the-band-gemini-canvas.html) | **62 KB single-file app** — self-contained CSS + full 44.1 kHz JS physical acoustic engine. Best file to paste or attach into Google AI Studio Build or Gemini Canvas. |
| [join-the-band-ipad-pwa](file:///Users/preetesh/.gemini/antigravity/brain/69115007-d1c7-420c-a1da-9ceffa4b22eb/scratch/join-the-band-ipad-pwa) | Multi-file offline PWA folder (`index.html`, `sounds.js` with 47 lossless 16-bit FLAC recordings, `sw.js`, `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png`). |
| [join-the-band-ipad-pwa.zip](file:///Users/preetesh/.gemini/antigravity/brain/69115007-d1c7-420c-a1da-9ceffa4b22eb/scratch/join-the-band-ipad-pwa.zip) | Ready-to-drop archive for Netlify (`https://join-the-band-tk-science.netlify.app`) or static hosts. |
| [join-the-band.html](file:///Users/preetesh/.gemini/antigravity/brain/69115007-d1c7-420c-a1da-9ceffa4b22eb/join-the-band.html) | Live Antigravity side-pane interactive preview artifact. |
