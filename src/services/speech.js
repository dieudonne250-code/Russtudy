/**
 * Browser speech synthesis wrapper. Never assumes a Russian voice exists:
 * callers get { ok, reason } and should always show transliteration as a fallback.
 */
import { speechText } from '../lib/transliterate.js';

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
}

export function getRussianVoices() {
  if (!isSpeechSupported()) return [];
  return window.speechSynthesis.getVoices().filter((v) => (v.lang || '').toLowerCase().replace('_', '-').startsWith('ru'));
}

export function cancelSpeech() {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}

export function speak(text, { rate = 0.85, voiceURI = null, lang = 'ru-RU' } = {}) {
  return new Promise((resolve) => {
    if (!isSpeechSupported()) {
      resolve({ ok: false, reason: 'unsupported' });
      return;
    }
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      const utterance = new window.SpeechSynthesisUtterance(speechText(text));
      utterance.lang = lang;
      utterance.rate = Math.min(2, Math.max(0.5, rate));
      const voices = getRussianVoices();
      const voice = voices.find((v) => v.voiceURI === voiceURI) || voices.find((v) => v.lang === lang) || voices[0];
      if (voice) utterance.voice = voice;
      let settled = false;
      const done = (result) => {
        if (!settled) {
          settled = true;
          resolve(result);
        }
      };
      utterance.onend = () => done({ ok: true, voice: voice ? voice.name : null });
      utterance.onerror = (e) => done({ ok: e.error === 'interrupted' || e.error === 'canceled', reason: e.error || 'error' });
      synth.speak(utterance);
      // Some engines never fire onend; don't leave callers waiting forever.
      setTimeout(() => done({ ok: true, voice: voice ? voice.name : null, timedOut: true }), 15000);
    } catch (err) {
      resolve({ ok: false, reason: err.message || 'error' });
    }
  });
}
