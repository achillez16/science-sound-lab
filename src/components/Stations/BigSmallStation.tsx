import React, { useState } from 'react';
import { Bird, Sparkles, Star, Volume2 } from 'lucide-react';
import type { SizeLevel, WaveImpulse } from '../../audio/physicalSoundBank';
import { MetalPieTinSVG, PlasticCupSVG } from '../InstrumentSVGs';
import { TactileStageCard } from '../TactileStageCard';

interface BigSmallStationProps {
  onPlaySound: (key: string, gain: number, impulse: Omit<WaveImpulse, 'id'>) => void;
  onSpeak: (text: string) => void;
}

type CompareObject = 'cup' | 'tin';

const SIZE_ORDER: SizeLevel[] = ['small', 'medium', 'large'];

const SIZE_META: Record<
  CompareObject,
  Record<
    SizeLevel,
    {
      label: string;
      pitchWord: string;
      freqHz: number;
      pitchZone: 'high' | 'mid' | 'low';
      color: string;
      decayMs: number;
      description: string;
      pixelSize: number;
    }
  >
> = {
  cup: {
    small: {
      label: 'Small Cup',
      pitchWord: 'High Sound',
      freqHz: 510,
      pitchZone: 'high',
      color: '#E11D48',
      decayMs: 260,
      description: 'High pitch! Smaller cups vibrate faster.',
      pixelSize: 72,
    },
    medium: {
      label: 'Medium Cup',
      pitchWord: 'Middle Sound',
      freqHz: 325,
      pitchZone: 'mid',
      color: '#D97706',
      decayMs: 300,
      description: 'Middle pitch — right in between high and low!',
      pixelSize: 100,
    },
    large: {
      label: 'Large Cup',
      pitchWord: 'Low Sound',
      freqHz: 196,
      pitchZone: 'low',
      color: '#4338CA',
      decayMs: 360,
      description: 'Low pitch! Bigger cups make deeper, slower waves.',
      pixelSize: 130,
    },
  },
  tin: {
    small: {
      label: 'Small Pie Tin',
      pitchWord: 'High Ring',
      freqHz: 720,
      pitchZone: 'high',
      color: '#E11D48',
      decayMs: 560,
      description: 'High metallic ring! The small tin vibrates very fast.',
      pixelSize: 72,
    },
    medium: {
      label: 'Medium Pie Tin',
      pitchWord: 'Middle Ring',
      freqHz: 485,
      pitchZone: 'mid',
      color: '#D97706',
      decayMs: 680,
      description: 'Medium metallic ring — brighter than large, lower than small.',
      pixelSize: 100,
    },
    large: {
      label: 'Large Pie Tin',
      pitchWord: 'Low Gong',
      freqHz: 325,
      pitchZone: 'low',
      color: '#4338CA',
      decayMs: 840,
      description: 'Low deep metal ring! Bigger pie tins sound lower.',
      pixelSize: 130,
    },
  },
};

export const BigSmallStation: React.FC<BigSmallStationProps> = ({
  onPlaySound,
  onSpeak,
}) => {
  const [objectType, setObjectType] = useState<CompareObject>('cup');
  const [lastTapped, setLastTapped] = useState<SizeLevel | null>(null);
  const [quizActive, setQuizActive] = useState(false);
  const [targetPitch, setTargetPitch] = useState<'high' | 'low'>('high');
  const [quizFeedback, setQuizFeedback] = useState<{
    kind: 'prompt' | 'correct' | 'tryAgain';
    message: string;
  } | null>(null);
  const [stars, setStars] = useState(0);

  const objectNoun = objectType === 'cup' ? 'plastic cup' : 'metal pie tin';

  const startQuizRound = (nextTarget: 'high' | 'low', nextObj: CompareObject) => {
    const noun = nextObj === 'cup' ? 'plastic cup' : 'metal pie tin';
    const word = nextTarget === 'high' ? 'HIGHER' : 'LOWER';
    const prompt = `Predict! Which ${noun} makes the ${word} sound? Tap it to test!`;
    setTargetPitch(nextTarget);
    setQuizFeedback({ kind: 'prompt', message: prompt });
    onSpeak(prompt);
  };

  const toggleQuiz = () => {
    if (quizActive) {
      setQuizActive(false);
      setQuizFeedback(null);
      return;
    }
    setQuizActive(true);
    startQuizRound('high', objectType);
  };

  const handleSwitchObject = (next: CompareObject) => {
    setObjectType(next);
    setLastTapped(null);
    if (quizActive) {
      startQuizRound(targetPitch, next);
    } else {
      onSpeak(
        next === 'cup'
          ? 'Tap the small, medium, and large plastic cups! Which one sounds highest?'
          : 'Now compare the small, medium, and large metal pie tins!'
      );
    }
  };

  const handleTapSize = (size: SizeLevel) => {
    setLastTapped(size);
    const meta = SIZE_META[objectType][size];
    onPlaySound(`${objectType}_${size}`, 0.94, {
      label: meta.label,
      description: meta.description,
      pitchZone: meta.pitchZone,
      freqHz: meta.freqHz,
      color: meta.color,
      decayMs: meta.decayMs,
      metallic: objectType === 'tin',
    });

    if (!quizActive) return;

    const expectedSize: SizeLevel = targetPitch === 'high' ? 'small' : 'large';
    if (size === expectedSize) {
      setStars((s) => s + 1);
      const praise =
        targetPitch === 'high'
          ? `Yes! The small ${objectNoun} makes the higher sound!`
          : `Great job! The large ${objectNoun} makes the lower sound!`;
      setQuizFeedback({ kind: 'correct', message: praise });
      onSpeak(praise);

      const nextTarget = targetPitch === 'high' ? 'low' : 'high';
      window.setTimeout(() => {
        setQuizActive((stillOn) => {
          if (stillOn) {
            startQuizRound(nextTarget, objectType);
          }
          return stillOn;
        });
      }, 2400);
    } else {
      const hint =
        targetPitch === 'high'
          ? `Listen closely! Try tapping a smaller ${objectNoun} for a higher sound.`
          : `Good listening! Now try tapping a bigger ${objectNoun} for a lower sound.`;
      setQuizFeedback({ kind: 'tryAgain', message: hint });
      onSpeak(hint);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Controls: Object Switcher + Prediction Game Button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
            Big & Small: High or Low?
          </h2>
          <p className="text-sm md:text-base text-stone-600 mt-0.5">
            Compare how size changes pitch when you tap.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="tablist"
            aria-label="Choose object family"
            className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[#F1EFEA] border border-[#E7E5DF]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={objectType === 'cup'}
              onPointerDown={(e) => {
                e.preventDefault();
                handleSwitchObject('cup');
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer transition-all ${
                objectType === 'cup'
                  ? 'bg-white text-stone-950 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Plastic Cups
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={objectType === 'tin'}
              onPointerDown={(e) => {
                e.preventDefault();
                handleSwitchObject('tin');
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer transition-all ${
                objectType === 'tin'
                  ? 'bg-white text-stone-950 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Metal Pie Tins
            </button>
          </div>

          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              toggleQuiz();
            }}
            className={`min-h-[48px] px-4 py-2 rounded-2xl text-sm font-bold flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors ${
              quizActive
                ? 'bg-amber-500 text-white hover:bg-amber-600'
                : 'bg-stone-900 text-white hover:bg-stone-800'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              {quizActive ? 'Stop Guessing Game' : 'Play Guess High or Low!'}
            </span>
          </button>
        </div>
      </div>

      {/* Prediction Game Banner */}
      {quizActive && quizFeedback && (
        <div
          className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transition-colors ${
            quizFeedback.kind === 'correct'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : quizFeedback.kind === 'tryAgain'
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-white border-stone-300 text-stone-900'
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Repeat prediction question"
              onPointerDown={(e) => {
                e.preventDefault();
                onSpeak(quizFeedback.message);
              }}
              className="w-11 h-11 rounded-xl bg-white border border-stone-200 flex items-center justify-center shrink-0 cursor-pointer hover:bg-stone-50"
            >
              <Volume2 className="w-5 h-5 text-stone-800" />
            </button>
            <p className="font-display text-lg md:text-xl font-bold">
              {quizFeedback.message}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-bold font-mono tabular-nums text-amber-700 shrink-0">
            <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
            <span>{stars} Stars</span>
          </div>
        </div>
      )}

      {/* Visual Pitch Reference Meters (High vs Low) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div
          className={`rounded-2xl border px-4 py-3 flex items-center gap-3 transition-all ${
            lastTapped === 'small'
              ? 'bg-rose-50 border-rose-400 ring-2 ring-rose-300/70'
              : 'bg-white border-[#E7E5DF]'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              lastTapped === 'small'
                ? 'bg-rose-600 text-white'
                : 'bg-rose-100 text-rose-700'
            }`}
          >
            <Bird className="w-5 h-5" />
          </div>
          <div>
            <p className="font-display text-base font-bold text-rose-900">
              HIGH Sound
            </p>
            <p className="text-xs md:text-sm text-stone-600">
              Smaller objects vibrate faster!
            </p>
          </div>
        </div>

        <div
          className={`rounded-2xl border px-4 py-3 flex items-center gap-3 transition-all ${
            lastTapped === 'large'
              ? 'bg-indigo-50 border-indigo-400 ring-2 ring-indigo-300/70'
              : 'bg-white border-[#E7E5DF]'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-display text-lg font-extrabold ${
              lastTapped === 'large'
                ? 'bg-indigo-700 text-white'
                : 'bg-indigo-100 text-indigo-800'
            }`}
          >
            <span aria-hidden="true">🐻</span>
          </div>
          <div>
            <p className="font-display text-base font-bold text-indigo-950">
              LOW Sound
            </p>
            <p className="text-xs md:text-sm text-stone-600">
              Bigger objects make lower sounds!
            </p>
          </div>
        </div>
      </div>

      {/* 3 Graduated Tappable Objects */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
        {SIZE_ORDER.map((size) => {
          const meta = SIZE_META[objectType][size];
          const isLast = lastTapped === size;
          return (
            <TactileStageCard
              key={`${objectType}-${size}`}
              ariaLabel={`Tap ${meta.label}`}
              accentColor={meta.color}
              onTrigger={() => handleTapSize(size)}
              className={`flex flex-col items-center justify-between rounded-3xl bg-white border p-6 md:p-7 min-h-[260px] md:min-h-[296px] text-center shadow-xs transition-colors ${
                isLast ? 'border-stone-400' : 'border-[#E7E5DF] hover:border-stone-300'
              }`}
            >
              <div
                className="text-xs font-bold tracking-wide"
                style={{ color: meta.color }}
              >
                {meta.pitchWord}
              </div>

              <div className="flex items-end justify-center h-[144px] my-2">
                {objectType === 'cup' ? (
                  <PlasticCupSVG sizeLevel={size} pixelSize={meta.pixelSize} />
                ) : (
                  <MetalPieTinSVG size={meta.pixelSize} />
                )}
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  {size === 'small'
                    ? 'Small'
                    : size === 'medium'
                      ? 'Medium'
                      : 'Large'}
                </h3>
                <p className="text-xs md:text-sm text-stone-500 mt-0.5">
                  {objectType === 'cup' ? 'Plastic Cup' : 'Metal Pie Tin'}
                </p>
              </div>
            </TactileStageCard>
          );
        })}
      </div>
    </div>
  );
};
