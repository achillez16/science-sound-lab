import { soundEngine } from './physicalSoundBank';

const ttsBufferCache = new Map<string, AudioBuffer>();
const inflightRequests = new Map<string, Promise<AudioBuffer | null>>();
let activeVoiceSource: AudioBufferSourceNode | null = null;
let latestRequestId = 0;
let serverTtsUnavailable = false;

// Novelty/robotic voices to avoid in Web Speech offline fallback
const NOVELTY_VOICE_RE =
  /albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;

function pickNaturalWebSpeechVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const english = voices.filter(
    (v) =>
      /^en(-|_)/i.test(v.lang) && !NOVELTY_VOICE_RE.test(v.name)
  );
  if (!english.length) return null;

  const preferred = [
    /samantha/i,
    /ava/i,
    /allison/i,
    /susan/i,
    /karen/i,
    /google us english/i,
    /aria/i,
    /jenny/i,
  ];
  for (const re of preferred) {
    const match = english.find((v) => re.test(v.name));
    if (match) return match;
  }
  return english.find((v) => v.localService) ?? english[0];
}

function speakWithWebSpeechFallback(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickNaturalWebSpeechVoice();
    if (voice) utter.voice = voice;
    utter.lang = 'en-US';
    utter.pitch = 1.0;
    utter.rate = 0.95;
    utter.volume = 1.0;
    window.speechSynthesis.speak(utter);
  } catch {
    // Silent graceful fallback if speech synthesis is blocked
  }
}

export function stopTeacherVoice(): void {
  latestRequestId += 1;
  if (activeVoiceSource) {
    try {
      activeVoiceSource.stop();
    } catch {
      // ignore if already stopped
    }
    activeVoiceSource = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

async function fetchAndDecodeTts(
  text: string,
  ctx: AudioContext
): Promise<AudioBuffer | null> {
  if (serverTtsUnavailable) return null;
  if (ttsBufferCache.has(text)) {
    return ttsBufferCache.get(text) ?? null;
  }
  const existing = inflightRequests.get(text);
  if (existing) return existing;

  const task = (async () => {
    try {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        return null;
      }
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (res.status === 404 || res.status === 405) {
        serverTtsUnavailable = true;
        return null;
      }
      if (!res.ok) return null;
      const data = (await res.json()) as { audioBase64?: string };
      if (!data.audioBase64) return null;

      const bin = atob(data.audioBase64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }

      const decoded = await ctx.decodeAudioData(bytes.buffer.slice(0));
      ttsBufferCache.set(text, decoded);
      return decoded;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(text);
    }
  })();

  inflightRequests.set(text, task);
  return task;
}

export async function speakTeacherLine(
  text: string,
  enabled: boolean,
  onSpeakingChange?: (isSpeaking: boolean) => void
): Promise<void> {
  if (!enabled || !text.trim()) return;

  stopTeacherVoice();
  const reqId = latestRequestId;
  const ctx = soundEngine.ensureContext();

  if (!ctx) {
    speakWithWebSpeechFallback(text);
    return;
  }

  onSpeakingChange?.(true);

  const decoded = await fetchAndDecodeTts(text, ctx);

  // If a newer speech request superseded this one while loading, skip
  if (reqId !== latestRequestId) return;

  if (decoded) {
    if (ctx.state === 'suspended') {
      await ctx.resume().catch(() => {});
    }
    const src = ctx.createBufferSource();
    src.buffer = decoded;
    src.connect(ctx.destination);
    src.onended = () => {
      if (activeVoiceSource === src) {
        activeVoiceSource = null;
        onSpeakingChange?.(false);
      }
    };
    activeVoiceSource = src;
    src.start(0);
    return;
  }

  // Offline or API error graceful fallback
  speakWithWebSpeechFallback(text);
  window.setTimeout(() => {
    if (reqId === latestRequestId) {
      onSpeakingChange?.(false);
    }
  }, Math.min(4500, Math.max(1800, text.length * 60)));
}
