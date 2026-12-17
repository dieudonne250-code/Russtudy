import { useCallback, useEffect, useState } from 'react';
import { isSpeechSupported, getRussianVoices, speak as speakText, cancelSpeech } from '../services/speech.js';
import { useProgress } from '../context/ProgressContext.jsx';

/** Speech state for components: support, Russian voice availability and a speak() bound to user settings. */
export function useSpeech() {
  const { progress } = useProgress();
  const supported = isSpeechSupported();
  const [voices, setVoices] = useState(() => getRussianVoices());
  const [speakingText, setSpeakingText] = useState(null);
  const [lastError, setLastError] = useState(null);

  useEffect(() => {
    if (!supported) return undefined;
    const update = () => setVoices(getRussianVoices());
    update();
    window.speechSynthesis.addEventListener?.('voiceschanged', update);
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', update);
  }, [supported]);

  useEffect(() => () => cancelSpeech(), []);

  const speak = useCallback(async (text, overrides = {}) => {
    setSpeakingText(text);
    setLastError(null);
    const result = await speakText(text, {
      rate: overrides.rate ?? progress.settings.speechRate,
      voiceURI: progress.settings.voiceURI,
    });
    setSpeakingText((current) => (current === text ? null : current));
    if (!result.ok) setLastError(result.reason);
    return result;
  }, [progress.settings.speechRate, progress.settings.voiceURI]);

  return { supported, voices, hasRussianVoice: voices.length > 0, speak, speakingText, lastError };
}
