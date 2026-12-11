import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Smartphone, Volume2, Wrench } from 'lucide-react';
import type {
  GuitarBand,
  MaracaFill,
  SizeLevel,
  TrumpetLength,
  WaveImpulse,
} from '../../audio/physicalSoundBank';
import {
  CupGuitarSVG,
  PaperTrumpetSVG,
  PlasticCupSVG,
  SpoonEggMaracaSVG,
} from '../InstrumentSVGs';
import { TactileStageCard } from '../TactileStageCard';

interface BuildItStationProps {
  onPlaySound: (key: string, gain: number, impulse: Omit<WaveImpulse, 'id'>) => void;
  onSpeak: (text: string) => void;
}

type DIYInstrument = 'maraca' | 'drums' | 'trumpet' | 'guitar';

const MARACA_META: Record<
  MaracaFill,
  { label: string; desc: string; freqHz: number; color: string }
> = {
  rice: {
    label: 'Dry Rice',
    desc: 'Tiny grains make a crisp, high shhh-shhh!',
    freqHz: 680,
    color: '#E11D48',
  },
  beans: {
    label: 'Dried Beans',
    desc: 'Chunky beans make a deeper, woody rattle!',
    freqHz: 280,
    color: '#4338CA',
  },
  beads: {
    label: 'Plastic Beads',
    desc: 'Hard beads make bright, sparkly clicks!',
    freqHz: 520,
    color: '#D97706',
  },
};

export const BuildItStation: React.FC<BuildItStationProps> = ({
  onPlaySound,
  onSpeak,
}) => {
  const [instrument, setInstrument] = useState<DIYInstrument>('maraca');
  const [maracaFill, setMaracaFill] = useState<MaracaFill>('rice');
  const [hasSpoonHandle, setHasSpoonHandle] = useState(true);
  const [shakeEnabled, setShakeEnabled] = useState(false);
  const [shakeAnimating, setShakeAnimating] = useState(false);

  const [trumpetLength, setTrumpetLength] = useState<TrumpetLength>('short');
  const [guitarBand, setGuitarBand] = useState<GuitarBand>('thin');
  const [plucking, setPlucking] = useState(false);

  const lastShakeAt = useRef(0);
  const fillRef = useRef(maracaFill);
  fillRef.current = maracaFill;

  const triggerMaraca = useCallback(() => {
    const fill = fillRef.current;
    const meta = MARACA_META[fill];
    onPlaySound(`maraca_${fill}`, 0.94, {
      label: `Spoon-Egg Maraca (${meta.label})`,
      description: meta.desc,
      pitchZone: fill === 'rice' ? 'high' : fill === 'beans' ? 'low' : 'mid',
      freqHz: meta.freqHz,
      color: meta.color,
      decayMs: 320,
      grainy: true,
    });
    setShakeAnimating(false);
    requestAnimationFrame(() => setShakeAnimating(true));
    window.setTimeout(() => setShakeAnimating(false), 380);
  }, [onPlaySound]);

  // Real iPad / mobile DeviceMotion shake listener for the Egg Maraca
  useEffect(() => {
    if (instrument !== 'maraca') return;

    const onMotion = (e: DeviceMotionEvent) => {
      const acc = e.accelerationIncludingGravity ?? e.acceleration;
      if (!acc) return;
      const mag = Math.hypot(acc.x ?? 0, acc.y ?? 0, acc.z ?? 0);
      const now = Date.now();
      if (mag > 18.5 && now - lastShakeAt.current > 260) {
        lastShakeAt.current = now;
        triggerMaraca();
      }
    };

    window.addEventListener('devicemotion', onMotion);
    return () => window.removeEventListener('devicemotion', onMotion);
  }, [instrument, triggerMaraca]);

  const requestShakePermission = async () => {
    const DME = window.DeviceMotionEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (DME && typeof DME.requestPermission === 'function') {
      try {
        const res = await DME.requestPermission();
        if (res === 'granted') {
          setShakeEnabled(true);
          onSpeak('Shake mode is ready! Gently shake your iPad to play the maraca!');
        }
      } catch {
        // User dismissed or unsupported
      }
    } else {
      setShakeEnabled(true);
      onSpeak('Shake your iPad or tap the egg maraca to shake it!');
    }
  };

  const triggerCupDrum = (sz: SizeLevel) => {
    const map = {
      small: {
        label: 'Small Cup Drum',
        description: 'High, snappy cup drum beat!',
        pitchZone: 'high' as const,
        freqHz: 510,
        color: '#E11D48',
        decayMs: 260,
      },
      medium: {
        label: 'Medium Cup Drum',
        description: 'Warm middle tenor drum beat!',
        pitchZone: 'mid' as const,
        freqHz: 325,
        color: '#D97706',
        decayMs: 300,
      },
      large: {
        label: 'Large Cup Drum',
        description: 'Deep, booming low drum beat!',
        pitchZone: 'low' as const,
        freqHz: 196,
        color: '#4338CA',
        decayMs: 360,
      },
    }[sz];
    onPlaySound(`cup_${sz}`, 0.94, map);
  };

  const triggerTrumpet = () => {
    const isShort = trumpetLength === 'short';
    onPlaySound(`trumpet_${trumpetLength}`, 0.94, {
      label: isShort ? 'Short Paper Cone Trumpet' : 'Long Paper Towel Roll Trumpet',
      description: isShort
        ? 'High brassy toot! Short air column vibrates fast.'
        : 'Deep low horn bwaah! Long cardboard tube makes a lower note.',
      pitchZone: isShort ? 'high' : 'low',
      freqHz: isShort ? 440 : 196,
      color: isShort ? '#E11D48' : '#4338CA',
      decayMs: isShort ? 460 : 540,
    });
  };

  const triggerGuitar = () => {
    const isThin = guitarBand === 'thin';
    setPlucking(false);
    requestAnimationFrame(() => setPlucking(true));
    window.setTimeout(() => setPlucking(false), 340);

    onPlaySound(`guitar_${guitarBand}`, 0.95, {
      label: isThin
        ? 'Thin Rubber-Band Cup Guitar'
        : 'Thick Rubber-Band Cup Guitar',
      description: isThin
        ? 'Higher bouncy pluck! Thin bands vibrate faster.'
        : 'Deep bass twang! Thick rubber bands vibrate slower.',
      pitchZone: isThin ? 'mid' : 'low',
      freqHz: isThin ? 262 : 138,
      color: isThin ? '#D97706' : '#4338CA',
      decayMs: 560,
    });
  };

  const tabs: Array<{ id: DIYInstrument; label: string }> = [
    { id: 'maraca', label: 'Egg Maraca' },
    { id: 'drums', label: 'Cup Drums' },
    { id: 'trumpet', label: 'Paper Trumpet' },
    { id: 'guitar', label: 'Cup Guitar' },
  ];

  return (
    <div className="space-y-5">
      {/* Engineer Vocabulary Banner */}
      <div className="rounded-2xl bg-teal-50/80 border border-teal-200 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-teal-800">
              Science Word · Be an Engineer
            </p>
            <p className="font-display text-lg md:text-xl font-bold text-stone-900">
              Engineer:{' '}
              <span className="font-sans font-medium text-stone-700 text-base">
                A person who uses science to solve problems.
              </span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            onSpeak(
              'An engineer is a person who uses science to solve problems! Build your own instrument with everyday objects.'
            );
          }}
          className="self-start sm:self-auto min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-teal-200 text-teal-900 text-xs font-bold flex items-center gap-2 whitespace-nowrap cursor-pointer hover:bg-teal-50"
        >
          <Volume2 className="w-4 h-4 shrink-0" />
          <span>Hear Word</span>
        </button>
      </div>

      {/* Instrument Workshop Selector */}
      <div
        role="tablist"
        aria-label="Choose DIY instrument to build"
        className="grid grid-cols-2 md:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-[#F1EFEA] border border-[#E7E5DF]"
      >
        {tabs.map((tab) => {
          const active = instrument === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onPointerDown={(e) => {
                e.preventDefault();
                setInstrument(tab.id);
              }}
              className={`min-h-[48px] px-3 py-2.5 rounded-xl text-sm md:text-base font-bold whitespace-nowrap cursor-pointer transition-all ${
                active
                  ? 'bg-white text-stone-950 shadow-sm ring-2 ring-teal-500/70'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-white/60'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. Spoon-Egg Maraca Workshop */}
      {instrument === 'maraca' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E7E5DF] p-5 md:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-stone-500">
                  Step 1 · Choose Filling Inside Egg
                </p>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {(['rice', 'beans', 'beads'] as MaracaFill[]).map((fill) => {
                    const active = maracaFill === fill;
                    return (
                      <button
                        key={fill}
                        type="button"
                        onPointerDown={(e) => {
                          e.preventDefault();
                          setMaracaFill(fill);
                          fillRef.current = fill;
                          triggerMaraca();
                        }}
                        className={`min-h-[52px] px-2.5 py-2 rounded-2xl border text-sm font-bold cursor-pointer transition-all ${
                          active
                            ? 'bg-amber-50 border-amber-400 text-amber-950 ring-2 ring-amber-300/60'
                            : 'bg-[#FAF9F5] border-[#E7E5DF] text-stone-700 hover:bg-[#F1EFEA]'
                        }`}
                      >
                        {MARACA_META[fill].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-stone-500">
                  Step 2 · Engineer a Handle
                </p>
                <button
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    const next = !hasSpoonHandle;
                    setHasSpoonHandle(next);
                    onSpeak(
                      next
                        ? 'Awesome! Two plastic spoons are taped around your egg to make a maraca handle!'
                        : 'You took off the spoon handle. Now it is a shaker egg!'
                    );
                  }}
                  className={`mt-2 w-full min-h-[54px] px-4 py-3 rounded-2xl border flex items-center justify-between gap-3 text-left cursor-pointer transition-all ${
                    hasSpoonHandle
                      ? 'bg-teal-50 border-teal-400 text-teal-950'
                      : 'bg-[#FAF9F5] border-[#E7E5DF] text-stone-700 hover:bg-[#F1EFEA]'
                  }`}
                >
                  <span className="text-sm font-bold">
                    Tape two plastic spoons for a handle
                  </span>
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      hasSpoonHandle
                        ? 'bg-teal-600 text-white'
                        : 'bg-white border border-stone-300'
                    }`}
                  >
                    {hasSpoonHandle && <Check className="w-4 h-4" />}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={requestShakePermission}
              className={`min-h-[48px] px-4 py-2.5 rounded-2xl border text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                shakeEnabled
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-[#FAF9F5] border-[#E7E5DF] text-stone-700 hover:bg-[#F1EFEA]'
              }`}
            >
              <Smartphone className="w-4 h-4 shrink-0" />
              <span>
                {shakeEnabled
                  ? 'iPad Shake Ready — Shake Gently!'
                  : 'Enable iPad Shake Motion'}
              </span>
            </button>
          </div>

          <TactileStageCard
            ariaLabel="Tap or shake Spoon-Egg Maraca"
            accentColor={MARACA_META[maracaFill].color}
            animationClass="animate-maraca-shake"
            onTrigger={triggerMaraca}
            className="lg:col-span-7 rounded-3xl bg-white border border-[#E7E5DF] hover:border-stone-300 p-6 md:p-8 flex flex-col items-center justify-center min-h-[300px] text-center shadow-xs"
          >
            <div className={shakeAnimating ? 'animate-maraca-shake' : ''}>
              <SpoonEggMaracaSVG
                fill={maracaFill}
                hasSpoonHandle={hasSpoonHandle}
              />
            </div>
            <h3 className="font-display text-2xl font-bold text-stone-900 mt-3">
              Tap or Shake Your Maraca!
            </h3>
            <p className="text-sm text-stone-600 mt-1">
              Filled with {MARACA_META[maracaFill].label.toLowerCase()} ·{' '}
              {hasSpoonHandle ? 'Taped spoon handle' : 'Egg shaker'}
            </p>
          </TactileStageCard>
        </div>
      )}

      {/* 2. Tenor Cup Drum Set (Multi-touch!) */}
      {instrument === 'drums' && (
        <div className="rounded-3xl bg-white border border-[#E7E5DF] p-5 md:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-stone-900">
                Tenor Cup Drum Set
              </h3>
              <p className="text-sm text-stone-600">
                Three upside-down plastic cups taped together! Tap with two
                hands at the same time.
              </p>
            </div>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 items-end">
            {/* Masking tape connector line on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute left-1/6 right-1/6 bottom-16 h-4 rounded-full bg-[#F5E6C4] border border-[#C2A774]/70 opacity-85"
            />
            {(['small', 'medium', 'large'] as SizeLevel[]).map((sz) => {
              const colors = {
                small: '#E11D48',
                medium: '#D97706',
                large: '#4338CA',
              }[sz];
              const px = { small: 88, medium: 112, large: 138 }[sz];
              return (
                <TactileStageCard
                  key={sz}
                  ariaLabel={`Tap ${sz} cup drum`}
                  accentColor={colors}
                  onTrigger={() => triggerCupDrum(sz)}
                  className="relative z-10 flex flex-col items-center justify-end rounded-3xl bg-[#FAF9F5] border border-[#E7E5DF] hover:border-stone-300 p-5 min-h-[240px]"
                >
                  <div className="flex items-end justify-center h-[146px]">
                    <PlasticCupSVG sizeLevel={sz} pixelSize={px} inverted />
                  </div>
                  <p className="font-display text-xl font-bold text-stone-900 mt-3">
                    {sz === 'small'
                      ? 'Small Cup'
                      : sz === 'medium'
                        ? 'Medium Cup'
                        : 'Large Cup'}
                  </p>
                  <p className="text-xs font-semibold" style={{ color: colors }}>
                    {sz === 'small'
                      ? 'High Drum'
                      : sz === 'medium'
                        ? 'Middle Drum'
                        : 'Low Drum'}
                  </p>
                </TactileStageCard>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Paper-Roll Trumpet */}
      {instrument === 'trumpet' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E7E5DF] p-5 md:p-6 flex flex-col justify-center gap-3">
            <p className="text-xs font-semibold text-stone-500">
              Choose Trumpet Tube Length
            </p>
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                setTrumpetLength('short');
                onPlaySound('trumpet_short', 0.94, {
                  label: 'Short Paper Cone Trumpet',
                  description: 'High brassy toot! Short air column vibrates fast.',
                  pitchZone: 'high',
                  freqHz: 440,
                  color: '#E11D48',
                  decayMs: 460,
                });
              }}
              className={`min-h-[68px] p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                trumpetLength === 'short'
                  ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-300/60'
                  : 'bg-[#FAF9F5] border-[#E7E5DF] hover:bg-[#F1EFEA]'
              }`}
            >
              <p className="font-display text-lg font-bold text-stone-900">
                Short Paper Cone
              </p>
              <p className="text-xs text-stone-600">
                Higher toot · Faster air vibration
              </p>
            </button>

            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                setTrumpetLength('long');
                onPlaySound('trumpet_long', 0.94, {
                  label: 'Long Paper Towel Roll Trumpet',
                  description:
                    'Deep low horn bwaah! Long cardboard tube makes a lower note.',
                  pitchZone: 'low',
                  freqHz: 196,
                  color: '#4338CA',
                  decayMs: 540,
                });
              }}
              className={`min-h-[68px] p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                trumpetLength === 'long'
                  ? 'bg-indigo-50 border-indigo-400 ring-2 ring-indigo-300/60'
                  : 'bg-[#FAF9F5] border-[#E7E5DF] hover:bg-[#F1EFEA]'
              }`}
            >
              <p className="font-display text-lg font-bold text-stone-900">
                Long Paper Towel Roll
              </p>
              <p className="text-xs text-stone-600">
                Lower deep horn · Longer air column
              </p>
            </button>
          </div>

          <TactileStageCard
            ariaLabel="Tap Paper-Roll Trumpet to toot"
            accentColor={trumpetLength === 'short' ? '#E11D48' : '#4338CA'}
            onTrigger={triggerTrumpet}
            className="lg:col-span-7 rounded-3xl bg-white border border-[#E7E5DF] hover:border-stone-300 p-6 md:p-8 flex flex-col items-center justify-center min-h-[280px] text-center shadow-xs"
          >
            <PaperTrumpetSVG length={trumpetLength} />
            <h3 className="font-display text-2xl font-bold text-stone-900 mt-4">
              Tap to Toot!
            </h3>
            <p className="text-sm text-stone-600 mt-1">
              {trumpetLength === 'short'
                ? 'Short paper cone makes a higher brassy note'
                : 'Long cardboard tube makes a deep, low horn sound'}
            </p>
          </TactileStageCard>
        </div>
      )}

      {/* 4. Rubber-Band Cup Guitar */}
      {instrument === 'guitar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E7E5DF] p-5 md:p-6 flex flex-col justify-center gap-3">
            <p className="text-xs font-semibold text-stone-500">
              Choose Rubber Band Thickness
            </p>
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                setGuitarBand('thin');
                onPlaySound('guitar_thin', 0.95, {
                  label: 'Thin Rubber-Band Cup Guitar',
                  description: 'Higher bouncy pluck! Thin bands vibrate faster.',
                  pitchZone: 'mid',
                  freqHz: 262,
                  color: '#D97706',
                  decayMs: 560,
                });
              }}
              className={`min-h-[68px] p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                guitarBand === 'thin'
                  ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-300/60'
                  : 'bg-[#FAF9F5] border-[#E7E5DF] hover:bg-[#F1EFEA]'
              }`}
            >
              <p className="font-display text-lg font-bold text-stone-900">
                Thin Rubber Band
              </p>
              <p className="text-xs text-stone-600">
                Higher bouncy pluck · Stretched tightly over the cup
              </p>
            </button>

            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                setGuitarBand('thick');
                onPlaySound('guitar_thick', 0.95, {
                  label: 'Thick Rubber-Band Cup Guitar',
                  description:
                    'Deep bass twang! Thick rubber bands vibrate slower.',
                  pitchZone: 'low',
                  freqHz: 138,
                  color: '#4338CA',
                  decayMs: 560,
                });
              }}
              className={`min-h-[68px] p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                guitarBand === 'thick'
                  ? 'bg-indigo-50 border-indigo-400 ring-2 ring-indigo-300/60'
                  : 'bg-[#FAF9F5] border-[#E7E5DF] hover:bg-[#F1EFEA]'
              }`}
            >
              <p className="font-display text-lg font-bold text-stone-900">
                Thick Rubber Band
              </p>
              <p className="text-xs text-stone-600">
                Deep bass pluck · Heavy band vibrates more slowly
              </p>
            </button>
          </div>

          <TactileStageCard
            ariaLabel="Tap Rubber-Band Cup Guitar to pluck"
            accentColor={guitarBand === 'thin' ? '#D97706' : '#4338CA'}
            onTrigger={triggerGuitar}
            className="lg:col-span-7 rounded-3xl bg-white border border-[#E7E5DF] hover:border-stone-300 p-6 md:p-8 flex flex-col items-center justify-center min-h-[290px] text-center shadow-xs"
          >
            <CupGuitarSVG band={guitarBand} plucking={plucking} />
            <h3 className="font-display text-2xl font-bold text-stone-900 mt-3">
              Tap to Pluck the Band!
            </h3>
            <p className="text-sm text-stone-600 mt-1">
              The hollow cup makes the rubber band vibration sound louder!
            </p>
          </TactileStageCard>
        </div>
      )}
    </div>
  );
};
