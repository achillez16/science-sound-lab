import React, { useEffect, useRef } from 'react';
import { Volume2 } from 'lucide-react';
import type { WaveImpulse } from '../audio/physicalSoundBank';

interface OscilloscopeBarProps {
  impulse: WaveImpulse | null;
  onReplayTeacher: () => void;
  isSpeaking: boolean;
}

export const OscilloscopeBar: React.FC<OscilloscopeBarProps> = ({
  impulse,
  onReplayTeacher,
  isSpeaking,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    amplitude: 0.08,
    targetFreq: 2.4,
    currentFreq: 2.4,
    phase: 0,
    color: '#0D9488',
    decayRate: 0.94,
    metallic: false,
    grainy: false,
  });

  useEffect(() => {
    if (!impulse) return;
    // Map acoustic frequency (120Hz..760Hz+) into unmistakable visual wave density
    const visualCycles = Math.max(1.5, Math.min(9.5, impulse.freqHz / 78));
    stateRef.current.amplitude = 1.0;
    stateRef.current.targetFreq = visualCycles;
    stateRef.current.color = impulse.color;
    stateRef.current.decayRate = Math.pow(0.08, 16 / Math.max(220, impulse.decayMs));
    stateRef.current.metallic = Boolean(impulse.metallic);
    stateRef.current.grainy = Boolean(impulse.grainy);
  }, [impulse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(120, Math.floor(rect.width));
      const height = Math.max(48, Math.floor(rect.height));

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const st = stateRef.current;
      st.currentFreq += (st.targetFreq - st.currentFreq) * 0.16;
      st.phase += 0.09 + st.currentFreq * 0.025;
      st.amplitude = Math.max(0.06, st.amplitude * st.decayRate);

      const midY = height / 2;

      // Subtle horizontal center reference axis
      ctx.strokeStyle = '#E7E5DF';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      // Secondary ghost harmonic line when active
      if (st.amplitude > 0.12) {
        ctx.strokeStyle = `${st.color}38`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 3) {
          const norm = x / width;
          const env = Math.sin(norm * Math.PI);
          const wave =
            Math.sin(norm * Math.PI * 2 * st.currentFreq * 1.5 - st.phase * 1.4) *
            (height * 0.34) *
            st.amplitude *
            env;
          if (x === 0) ctx.moveTo(x, midY + wave);
          else ctx.lineTo(x, midY + wave);
        }
        ctx.stroke();
      }

      // Main oscilloscope acoustic wave
      ctx.strokeStyle = st.color;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let x = 0; x <= width; x += 2) {
        const norm = x / width;
        const env = Math.pow(Math.sin(norm * Math.PI), 0.75);
        let y = Math.sin(norm * Math.PI * 2 * st.currentFreq - st.phase);
        if (st.metallic) {
          y =
            y * 0.68 +
            Math.sin(norm * Math.PI * 2 * st.currentFreq * 2.7 - st.phase * 2.1) *
              0.32;
        }
        if (st.grainy && st.amplitude > 0.14) {
          y += Math.sin(x * 0.9 + st.phase * 5) * 0.28;
        }
        const py = midY + y * (height * 0.39) * st.amplitude * env;
        if (x === 0) ctx.moveTo(x, py);
        else ctx.lineTo(x, py);
      }
      ctx.stroke();

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const pitchLabel = impulse
    ? impulse.pitchZone === 'high'
      ? 'High / Fast Wave'
      : impulse.pitchZone === 'low'
        ? 'Low / Wide Wave'
        : 'Middle Wave'
    : 'Ready to Listen';

  return (
    <section
      aria-label="Live sound wave visualizer"
      className="w-full rounded-2xl bg-white border border-[#E7E5DF] px-4 py-3 md:px-5 md:py-3.5"
    >
      <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-5">
        {/* Live Canvas Waveform */}
        <div className="relative h-14 md:h-16 md:w-[44%] shrink-0 rounded-xl bg-[#FAF9F5] border border-[#ECEAE4] px-2 overflow-hidden">
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            aria-hidden="true"
          />
        </div>

        {/* Clean Unboxed Acoustic Observation Readout */}
        <div className="flex-1 min-w-0 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
              <span
                className="font-semibold"
                style={{ color: impulse?.color ?? '#0D9488' }}
              >
                {pitchLabel}
              </span>
              {impulse && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    ~{Math.round(impulse.freqHz)} Hz
                  </span>
                </>
              )}
            </div>
            <p className="font-display text-base md:text-lg font-bold text-stone-900 truncate mt-0.5">
              {impulse ? impulse.label : 'Tap any object to see its sound wave!'}
            </p>
            <p className="text-xs md:text-sm text-stone-600 truncate">
              {impulse
                ? impulse.description
                : 'Big objects make slow, low waves. Small objects make fast, high waves.'}
            </p>
          </div>

          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              onReplayTeacher();
            }}
            className={`shrink-0 min-h-[44px] px-3.5 py-2 rounded-xl border text-xs md:text-sm font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors ${
              isSpeaking
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-[#FAF9F5] border-[#E7E5DF] text-stone-800 hover:bg-[#F1EFEA]'
            }`}
          >
            <Volume2 className="w-4 h-4 shrink-0" />
            <span>{isSpeaking ? 'Speaking...' : 'Hear Prompt'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
