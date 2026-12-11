import React, { useEffect, useRef, useState } from 'react';
import { Play, Shuffle, Square, Star, Trash2, Volume2 } from 'lucide-react';
import type { WaveImpulse } from '../../audio/physicalSoundBank';

interface RhythmBandStationProps {
  onPlaySound: (key: string, gain: number, impulse: Omit<WaveImpulse, 'id'>) => void;
  onSpeak: (text: string) => void;
}

interface TrackDef {
  id: string;
  name: string;
  soundKey: string;
  color: string;
  bgActive: string;
  borderActive: string;
  impulse: Omit<WaveImpulse, 'id'>;
}

const TRACKS: TrackDef[] = [
  {
    id: 'drum',
    name: 'Cup Drum',
    soundKey: 'cup_large',
    color: '#4338CA',
    bgActive: 'bg-indigo-600 text-white',
    borderActive: 'border-indigo-700',
    impulse: {
      label: 'Cup Drum Beat',
      description: 'Steady low drum pulse!',
      pitchZone: 'low',
      freqHz: 196,
      color: '#4338CA',
      decayMs: 320,
    },
  },
  {
    id: 'maraca',
    name: 'Egg Maraca',
    soundKey: 'maraca_rice',
    color: '#D97706',
    bgActive: 'bg-amber-500 text-white',
    borderActive: 'border-amber-600',
    impulse: {
      label: 'Egg Maraca Shake',
      description: 'Crisp rice-grain shaker beat!',
      pitchZone: 'high',
      freqHz: 640,
      color: '#D97706',
      decayMs: 280,
      grainy: true,
    },
  },
  {
    id: 'tin',
    name: 'Pie Tin',
    soundKey: 'tin_small',
    color: '#E11D48',
    bgActive: 'bg-rose-600 text-white',
    borderActive: 'border-rose-700',
    impulse: {
      label: 'Pie Tin Ping',
      description: 'Bright metallic cymbal accent!',
      pitchZone: 'high',
      freqHz: 720,
      color: '#E11D48',
      decayMs: 460,
      metallic: true,
    },
  },
  {
    id: 'trumpet',
    name: 'Paper Trumpet',
    soundKey: 'trumpet_short',
    color: '#0D9488',
    bgActive: 'bg-teal-600 text-white',
    borderActive: 'border-teal-700',
    impulse: {
      label: 'Paper Trumpet Toot',
      description: 'Joyful brassy horn accent!',
      pitchZone: 'mid',
      freqHz: 440,
      color: '#0D9488',
      decayMs: 420,
    },
  },
];

const FUN_PATTERNS: Array<{ name: string; grid: boolean[][] }> = [
  {
    name: 'Marching Band',
    grid: [
      [true, false, true, false],
      [false, true, false, true],
      [false, false, false, true],
      [true, false, false, false],
    ],
  },
  {
    name: 'Shaker Groove',
    grid: [
      [true, false, false, true],
      [true, true, true, true],
      [false, false, true, false],
      [false, true, false, false],
    ],
  },
  {
    name: 'Pie Tin Parade',
    grid: [
      [true, false, true, false],
      [false, true, false, true],
      [true, false, true, true],
      [false, false, false, true],
    ],
  },
  {
    name: 'Full Band Party',
    grid: [
      [true, true, false, true],
      [false, true, true, false],
      [true, false, false, true],
      [true, false, true, false],
    ],
  },
];

export const RhythmBandStation: React.FC<RhythmBandStationProps> = ({
  onPlaySound,
  onSpeak,
}) => {
  const [grid, setGrid] = useState<boolean[][]>(() =>
    FUN_PATTERNS[0].grid.map((row) => [...row])
  );
  const [patternIdx, setPatternIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(-1);

  const gridRef = useRef(grid);
  gridRef.current = grid;

  const playSoundRef = useRef(onPlaySound);
  playSoundRef.current = onPlaySound;

  useEffect(() => {
    if (!isPlaying) {
      setCurrentBeat(-1);
      return;
    }

    let beat = 0;
    const triggerStep = (step: number) => {
      setCurrentBeat(step);
      const currentGrid = gridRef.current;
      let strongestTrack: TrackDef | null = null;
      TRACKS.forEach((track, rowIdx) => {
        if (currentGrid[rowIdx]?.[step]) {
          strongestTrack = track;
          playSoundRef.current(track.soundKey, 0.88, track.impulse);
        }
      });
      if (!strongestTrack) {
        // Silent rest beat
      }
    };

    triggerStep(0);
    const intervalId = window.setInterval(() => {
      beat = (beat + 1) % 4;
      triggerStep(beat);
    }, 480); // 125 BPM

    return () => window.clearInterval(intervalId);
  }, [isPlaying]);

  const toggleCell = (row: number, col: number) => {
    setGrid((prev) => {
      const next = prev.map((r) => [...r]);
      const turnedOn = !next[row][col];
      next[row][col] = turnedOn;
      if (turnedOn) {
        const track = TRACKS[row];
        onPlaySound(track.soundKey, 0.9, track.impulse);
      }
      return next;
    });
  };

  const handleFunPattern = () => {
    const nextIdx = (patternIdx + 1) % FUN_PATTERNS.length;
    setPatternIdx(nextIdx);
    setGrid(FUN_PATTERNS[nextIdx].grid.map((row) => [...row]));
    onSpeak(`Let's try the ${FUN_PATTERNS[nextIdx].name} rhythm! Tap Play Band!`);
  };

  const handleClear = () => {
    setIsPlaying(false);
    setGrid(TRACKS.map(() => [false, false, false, false]));
  };

  return (
    <div className="space-y-5">
      {/* Rhythm Vocabulary Banner */}
      <div className="rounded-2xl bg-indigo-50/80 border border-indigo-200 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-indigo-800">
            Science Word · Make a Repeating Pattern
          </p>
          <p className="font-display text-lg md:text-xl font-bold text-stone-900">
            Rhythm:{' '}
            <span className="font-sans font-medium text-stone-700 text-base">
              A repeating pattern of sounds! 1 - 2 - 3 - 4
            </span>
          </p>
        </div>

        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            onSpeak(
              'Rhythm is a repeating pattern of sounds! Count one, two, three, four and tap the stars to build your band!'
            );
          }}
          className="self-start sm:self-auto min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-indigo-200 text-indigo-900 text-xs font-bold flex items-center gap-2 whitespace-nowrap cursor-pointer hover:bg-indigo-50"
        >
          <Volume2 className="w-4 h-4 shrink-0" />
          <span>Hear Word</span>
        </button>
      </div>

      {/* Transport Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              setIsPlaying((p) => !p);
            }}
            className={`min-h-[52px] px-6 py-2.5 rounded-2xl font-display text-base md:text-lg font-bold flex items-center gap-2.5 whitespace-nowrap cursor-pointer transition-colors ${
              isPlaying
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-teal-700 hover:bg-teal-800 text-white'
            }`}
          >
            {isPlaying ? (
              <>
                <Square className="w-5 h-5 fill-current shrink-0" />
                <span>Stop Band</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current shrink-0" />
                <span>Play Band</span>
              </>
            )}
          </button>

          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              handleFunPattern();
            }}
            className="min-h-[52px] px-4 py-2.5 rounded-2xl bg-white border border-[#E7E5DF] hover:bg-[#F1EFEA] text-stone-900 text-sm font-bold flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Shuffle className="w-4 h-4 shrink-0 text-amber-600" />
            <span>Fun Pattern</span>
          </button>

          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              handleClear();
            }}
            className="min-h-[52px] px-4 py-2.5 rounded-2xl bg-white border border-[#E7E5DF] hover:bg-[#F1EFEA] text-stone-700 text-sm font-bold flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Trash2 className="w-4 h-4 shrink-0" />
            <span>Clear</span>
          </button>
        </div>

        <div className="text-xs md:text-sm font-medium text-stone-500 font-mono tabular-nums">
          <span>{FUN_PATTERNS[patternIdx].name}</span>
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          <span>125 BPM</span>
        </div>
      </div>

      {/* 4x4 Sequencer Grid */}
      <div className="rounded-3xl bg-white border border-[#E7E5DF] p-4 md:p-6 overflow-x-auto">
        <div className="min-w-[460px] space-y-3">
          {/* Beat Number Header Row */}
          <div className="grid grid-cols-[140px_repeat(4,1fr)] md:grid-cols-[176px_repeat(4,1fr)] gap-2.5 md:gap-3 items-center">
            <div className="text-xs font-semibold text-stone-500 pl-2">
              Instrument
            </div>
            {[0, 1, 2, 3].map((beat) => {
              const active = currentBeat === beat;
              return (
                <div
                  key={beat}
                  className={`py-2 rounded-xl text-center font-mono tabular-nums text-sm md:text-base font-bold transition-colors ${
                    active
                      ? 'bg-amber-400 text-stone-950'
                      : 'bg-[#FAF9F5] text-stone-600'
                  }`}
                >
                  Beat {beat + 1}
                </div>
              );
            })}
          </div>

          {/* 4 Instrument Rows */}
          {TRACKS.map((track, rowIdx) => (
            <div
              key={track.id}
              className="grid grid-cols-[140px_repeat(4,1fr)] md:grid-cols-[176px_repeat(4,1fr)] gap-2.5 md:gap-3 items-center"
            >
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  onPlaySound(track.soundKey, 0.92, track.impulse);
                }}
                className="min-h-[60px] px-3 py-2 rounded-2xl bg-[#FAF9F5] hover:bg-[#F1EFEA] border border-[#E7E5DF] text-left flex items-center gap-2.5 cursor-pointer transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="w-3 h-8 rounded-full shrink-0"
                  style={{ backgroundColor: track.color }}
                />
                <span className="font-display text-sm md:text-base font-bold text-stone-900 truncate">
                  {track.name}
                </span>
              </button>

              {[0, 1, 2, 3].map((colIdx) => {
                const isOn = grid[rowIdx][colIdx];
                const isNow = currentBeat === colIdx;
                return (
                  <button
                    key={colIdx}
                    type="button"
                    aria-label={`${track.name} beat ${colIdx + 1} ${isOn ? 'on' : 'off'}`}
                    aria-pressed={isOn}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      toggleCell(rowIdx, colIdx);
                    }}
                    className={`min-h-[64px] md:min-h-[72px] rounded-2xl border-2 flex items-center justify-center gap-1.5 font-mono tabular-nums text-base font-bold cursor-pointer transition-all ${
                      isOn
                        ? `${track.bgActive} ${track.borderActive} ${
                            isNow ? 'scale-[1.04] ring-4 ring-amber-300' : ''
                          }`
                        : `bg-[#FAF9F5] border-[#E7E5DF] text-stone-400 hover:border-stone-300 ${
                            isNow ? 'bg-amber-50 border-amber-300' : ''
                          }`
                    }`}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        isOn ? 'fill-current' : 'opacity-35'
                      }`}
                    />
                    <span>{colIdx + 1}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
