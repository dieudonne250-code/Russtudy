/**
 * Short feedback sounds generated with the Web Audio API.
 * No audio files are downloaded (low-bandwidth friendly). Fails silently when audio is unavailable.
 */

let ctx = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    try {
      ctx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') ctx.resume?.().catch(() => {});
  return ctx;
}

export function isSoundSupported() {
  return typeof window !== 'undefined' && Boolean(window.AudioContext || window.webkitAudioContext);
}

function tone(audio, frequency, start, duration, volume) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

/** A bright two-note chime (E5 → B5) for a correct answer. */
export function playCorrectSound(volume = 0.18) {
  const audio = getContext();
  if (!audio) return false;
  try {
    const now = audio.currentTime + 0.01;
    tone(audio, 659.25, now, 0.16, volume);
    tone(audio, 987.77, now + 0.09, 0.28, volume);
    return true;
  } catch {
    return false;
  }
}
