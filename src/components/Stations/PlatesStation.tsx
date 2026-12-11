import React, { useState } from 'react';
import {
  STRIKER_GAIN,
  type PlateMaterial,
  type StrikerType,
  type WaveImpulse,
} from '../../audio/physicalSoundBank';
import {
  MetalPieTinSVG,
  PaperPlateSVG,
  PlasticPlateSVG,
  StrikerIconSVG,
} from '../InstrumentSVGs';
import { TactileStageCard } from '../TactileStageCard';

interface PlatesStationProps {
  onPlaySound: (key: string, gain: number, impulse: Omit<WaveImpulse, 'id'>) => void;
  onSpeak: (text: string) => void;
}

const STRIKERS: Array<{
  id: StrikerType;
  label: string;
  feel: string;
}> = [
  { id: 'hand', label: 'Fingers', feel: 'Soft skin pad' },
  { id: 'spoon', label: 'Plastic Spoon', feel: 'Hollow double-bounce' },
  { id: 'chopstick', label: 'Chopstick', feel: 'Hard wood tip' },
];

const MATRIX_META: Record<
  PlateMaterial,
  Record<
    StrikerType,
    {
      label: string;
      description: string;
      pitchZone: 'high' | 'mid' | 'low';
      freqHz: number;
      color: string;
      decayMs: number;
      metallic?: boolean;
    }
  >
> = {
  paper: {
    hand: {
      label: 'Paper Plate + Fingers',
      description: 'Soft, quiet paper thud — low and muffled!',
      pitchZone: 'low',
      freqHz: 158,
      color: '#4338CA',
      decayMs: 240,
    },
    spoon: {
      label: 'Paper Plate + Plastic Spoon',
      description: 'Light hollow tap-tap with a quick spoon bounce!',
      pitchZone: 'mid',
      freqHz: 265,
      color: '#D97706',
      decayMs: 260,
    },
    chopstick: {
      label: 'Paper Plate + Chopstick',
      description: 'Dry, crisp wood tick on stiff paper!',
      pitchZone: 'mid',
      freqHz: 340,
      color: '#D97706',
      decayMs: 240,
    },
  },
  plastic: {
    hand: {
      label: 'Plastic Plate + Fingers',
      description: 'Warm, muffled pat — soft fingers stop the bright click.',
      pitchZone: 'low',
      freqHz: 220,
      color: '#4338CA',
      decayMs: 260,
    },
    spoon: {
      label: 'Plastic Plate + Plastic Spoon',
      description: 'Bouncy dish clack-chk! Plastic spoon rattles on plastic.',
      pitchZone: 'mid',
      freqHz: 485,
      color: '#0284C7',
      decayMs: 300,
    },
    chopstick: {
      label: 'Plastic Plate + Chopstick',
      description: 'Sharp, bright high tick from the hard wood tip!',
      pitchZone: 'high',
      freqHz: 620,
      color: '#E11D48',
      decayMs: 280,
    },
  },
  metal: {
    hand: {
      label: 'Metal Pie Tin + Fingers',
      description: 'Muffled foil-crinkle thud! Soft fingers damp the bell ring.',
      pitchZone: 'low',
      freqHz: 240,
      color: '#4338CA',
      decayMs: 310,
    },
    spoon: {
      label: 'Metal Pie Tin + Plastic Spoon',
      description: 'Splashy metallic clink-shhh with a foil shimmer!',
      pitchZone: 'high',
      freqHz: 560,
      color: '#E11D48',
      decayMs: 580,
      metallic: true,
    },
    chopstick: {
      label: 'Metal Pie Tin + Chopstick',
      description: 'Bright, long-ringing metallic PING!',
      pitchZone: 'high',
      freqHz: 710,
      color: '#E11D48',
      decayMs: 760,
      metallic: true,
    },
  },
};

export const PlatesStation: React.FC<PlatesStationProps> = ({
  onPlaySound,
  onSpeak,
}) => {
  const [striker, setStriker] = useState<StrikerType>('spoon');

  const handleSelectStriker = (next: StrikerType) => {
    setStriker(next);
    const prompts: Record<StrikerType, string> = {
      hand: 'Now tap the plates with your soft fingers! Listen closely.',
      spoon: 'Try tapping each plate with the plastic spoon!',
      chopstick: 'Tap each plate with the hard wooden chopstick! Hear the difference?',
    };
    onSpeak(prompts[next]);
  };

  const triggerPlate = (material: PlateMaterial) => {
    const key = `plate_${material}_${striker}`;
    const meta = MATRIX_META[material][striker];
    onPlaySound(key, STRIKER_GAIN[striker], meta);
  };

  const plates: Array<{
    id: PlateMaterial;
    name: string;
    materialNote: string;
    accent: string;
    renderSVG: () => React.ReactNode;
  }> = [
    {
      id: 'paper',
      name: 'Paper Plate',
      materialNote: 'Soft pleated paper',
      accent: '#D97706',
      renderSVG: () => <PaperPlateSVG size={136} />,
    },
    {
      id: 'plastic',
      name: 'Plastic Plate',
      materialNote: 'Smooth sturdy dish',
      accent: '#0284C7',
      renderSVG: () => <PlasticPlateSVG size={136} />,
    },
    {
      id: 'metal',
      name: 'Metal Pie Tin',
      materialNote: 'Shiny aluminum foil',
      accent: '#E11D48',
      renderSVG: () => <MetalPieTinSVG size={136} />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Striker Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-stone-900">
            Tap with Different Tools
          </h2>
          <p className="text-sm md:text-base text-stone-600 mt-0.5">
            Pick a tapper, then tap each plate to compare materials.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Choose striker tool"
          className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#F1EFEA] border border-[#E7E5DF] self-start sm:self-auto"
        >
          {STRIKERS.map((st) => {
            const active = striker === st.id;
            return (
              <button
                key={st.id}
                type="button"
                role="radio"
                aria-checked={active}
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleSelectStriker(st.id);
                }}
                className={`min-h-[48px] px-3.5 md:px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                  active
                    ? 'bg-white text-stone-950 shadow-sm ring-2 ring-amber-400'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-white/60'
                }`}
              >
                <StrikerIconSVG striker={st.id} size={26} />
                <span>{st.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Large Tappable Plates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {plates.map((plate) => {
          const preview = MATRIX_META[plate.id][striker];
          return (
            <TactileStageCard
              key={plate.id}
              ariaLabel={`Tap ${plate.name} with ${striker}`}
              accentColor={plate.accent}
              onTrigger={() => triggerPlate(plate.id)}
              className="group flex flex-col items-center justify-between rounded-3xl bg-white border border-[#E7E5DF] hover:border-stone-300 p-6 md:p-8 min-h-[270px] md:min-h-[310px] text-center shadow-xs active:shadow-none"
            >
              <div className="text-xs font-semibold text-stone-500">
                {plate.materialNote}
              </div>

              <div className="my-3 transition-transform duration-150 group-hover:scale-[1.03]">
                {plate.renderSVG()}
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  {plate.name}
                </h3>
                <p className="text-xs md:text-sm text-stone-500 mt-1">
                  {preview.pitchZone === 'high'
                    ? 'Bright, ringing sound'
                    : preview.pitchZone === 'low'
                      ? 'Soft, muffled sound'
                      : 'Crisp, lively tap'}
                </p>
              </div>
            </TactileStageCard>
          );
        })}
      </div>
    </div>
  );
};
