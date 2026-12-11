import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Disc,
  Download,
  Music,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  WifiOff,
  Wrench,
} from 'lucide-react';
import { soundEngine, type WaveImpulse } from './audio/physicalSoundBank';
import { speakTeacherLine, stopTeacherVoice } from './audio/teacherVoice';
import { OscilloscopeBar } from './components/OscilloscopeBar';
import { PWAInstallModal } from './components/PWAInstallModal';
import { BigSmallStation } from './components/Stations/BigSmallStation';
import { BuildItStation } from './components/Stations/BuildItStation';
import { PlatesStation } from './components/Stations/PlatesStation';
import { RhythmBandStation } from './components/Stations/RhythmBandStation';
import { usePWAInstall } from './hooks/usePWAInstall';

type StationId = 'plates' | 'bigsmall' | 'build' | 'rhythm';

const STATIONS: Array<{
  id: StationId;
  shortLabel: string;
  navLabel: string;
  teacherPrompt: string;
  icon: React.FC<{ className?: string }>;
}> = [
  {
    id: 'plates',
    shortLabel: 'Plates',
    navLabel: '1. Plates',
    teacherPrompt:
      'Tap the paper plate, plastic plate, and metal pie tin! Try your fingers, plastic spoon, and chopstick to hear how materials change the sound.',
    icon: Disc,
  },
  {
    id: 'bigsmall',
    shortLabel: 'Big & Small',
    navLabel: '2. Big & Small',
    teacherPrompt:
      'Tap the small, medium, and large cups or pie tins! Small objects make higher sounds, and big objects make lower sounds.',
    icon: SlidersHorizontal,
  },
  {
    id: 'build',
    shortLabel: 'Build It',
    navLabel: '3. Build It',
    teacherPrompt:
      'Be an engineer! Build and play your own egg maraca, cup drums, paper trumpet, and rubber band guitar.',
    icon: Wrench,
  },
  {
    id: 'rhythm',
    shortLabel: 'Rhythm',
    navLabel: '4. Rhythm Band',
    teacherPrompt:
      'Rhythm is a repeating pattern of sounds! Tap the stars on beats one, two, three, and four, then press Play Band!',
    icon: Music,
  },
];

export default function App() {
  const [station, setStation] = useState<StationId>('plates');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [impulse, setImpulse] = useState<WaveImpulse | null>(null);
  const [installModalOpen, setInstallModalOpen] = useState(false);

  const impulseIdRef = useRef(0);
  const { isInstallable, isInstalled, isOnline, install } = usePWAInstall();

  // Auto-unlock AudioContext on every pointerdown for iPadOS Safari reliability
  useEffect(() => {
    const unlock = () => {
      soundEngine.ensureContext();
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, []);

  const handlePlaySound = useCallback(
    (key: string, gain: number, meta: Omit<WaveImpulse, 'id'>) => {
      soundEngine.play(key, gain);
      impulseIdRef.current += 1;
      setImpulse({ ...meta, id: impulseIdRef.current });
    },
    []
  );

  const handleSpeak = useCallback(
    (text: string) => {
      if (!voiceEnabled) return;
      void speakTeacherLine(text, voiceEnabled, setIsSpeaking);
    },
    [voiceEnabled]
  );

  const handleSelectStation = (next: StationId) => {
    setStation(next);
    const found = STATIONS.find((s) => s.id === next);
    if (found && voiceEnabled) {
      void speakTeacherLine(found.teacherPrompt, true, setIsSpeaking);
    }
  };

  const handleReplayStationPrompt = () => {
    const found = STATIONS.find((s) => s.id === station);
    if (!found) return;
    if (!voiceEnabled) {
      setVoiceEnabled(true);
    }
    void speakTeacherLine(found.teacherPrompt, true, setIsSpeaking);
  };

  const toggleVoice = () => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (!next) {
        stopTeacherVoice();
        setIsSpeaking(false);
      }
      return next;
    });
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FAF9F5] text-stone-900">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#E7E5DF]">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <span className="font-display text-xl md:text-2xl font-extrabold tracking-tight text-stone-950 whitespace-nowrap shrink-0">
            Join the Band!
          </span>

          {/* Zone 2: 4 Single-line Station Links (Desktop & iPad Landscape) */}
          <nav
            aria-label="Science lab stations"
            className="hidden md:flex items-center gap-1.5"
          >
            {STATIONS.map((s) => {
              const active = station === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    handleSelectStation(s.id);
                  }}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:text-stone-950 hover:bg-[#F1EFEA]'
                  }`}
                >
                  {s.navLabel}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Voice & Install Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label={voiceEnabled ? 'Mute teacher voice' : 'Unmute teacher voice'}
              onPointerDown={(e) => {
                e.preventDefault();
                toggleVoice();
              }}
              className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                voiceEnabled
                  ? 'bg-white border-[#E7E5DF] text-stone-800 hover:bg-[#F1EFEA]'
                  : 'bg-[#F1EFEA] border-stone-300 text-stone-500'
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="w-4 h-4 shrink-0 text-teal-700" />
              ) : (
                <VolumeX className="w-4 h-4 shrink-0" />
              )}
              <span className="hidden sm:inline">
                {voiceEnabled ? 'Voice On' : 'Voice Off'}
              </span>
            </button>

            {!isInstalled && (
              <button
                type="button"
                onClick={() => setInstallModalOpen(true)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-stone-950 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>iPad App</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Interactive Science Stage */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 pt-4 md:pt-6 pb-24 md:pb-10 space-y-5 md:space-y-6">
        {/* Curriculum Big Idea Metadata Line (Zero-Pill Clean Typography) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs md:text-sm text-stone-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-stone-700">
              TK Sound Science Lab
            </span>
            <span aria-hidden="true">·</span>
            <span>Big Idea: We can make music with everyday objects</span>
          </div>
          {!isOnline && (
            <span className="inline-flex items-center gap-1.5 text-amber-800 font-semibold">
              <WifiOff className="w-3.5 h-3.5" />
              Offline Sound Engine Active
            </span>
          )}
        </div>

        {/* Live Sound-Wave Oscilloscope Bar */}
        <OscilloscopeBar
          impulse={impulse}
          onReplayTeacher={handleReplayStationPrompt}
          isSpeaking={isSpeaking}
        />

        {/* Active Station View */}
        {station === 'plates' && (
          <PlatesStation
            onPlaySound={handlePlaySound}
            onSpeak={handleSpeak}
          />
        )}
        {station === 'bigsmall' && (
          <BigSmallStation
            onPlaySound={handlePlaySound}
            onSpeak={handleSpeak}
          />
        )}
        {station === 'build' && (
          <BuildItStation
            onPlaySound={handlePlaySound}
            onSpeak={handleSpeak}
          />
        )}
        {station === 'rhythm' && (
          <RhythmBandStation
            onPlaySound={handlePlaySound}
            onSpeak={handleSpeak}
          />
        )}
      </main>

      {/* Ergonomic Bottom Tab Bar for Mobile / Compact iPad Portrait */}
      <nav
        aria-label="Mobile station switcher"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5DF]"
      >
        <div className="grid grid-cols-4 h-16 items-center px-1">
          {STATIONS.map((s) => {
            const Icon = s.icon;
            const active = station === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleSelectStation(s.id);
                }}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl cursor-pointer transition-colors ${
                  active ? 'text-stone-950 font-bold' : 'text-stone-500'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${active ? 'text-teal-700' : ''}`}
                />
                <span className="text-[11px] leading-none whitespace-nowrap">
                  {s.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* iPad / PWA Install Helper Modal */}
      <PWAInstallModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        isInstallable={isInstallable}
        onInstallNative={install}
      />
    </div>
  );
}
