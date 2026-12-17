import Notice from '../ui/Notice.jsx';
import { useSpeech } from '../../hooks/useSpeech.js';

/** Explains audio limitations honestly; renders nothing when a Russian voice is available. */
export default function SpeechNotice() {
  const { supported, hasRussianVoice } = useSpeech();
  if (!supported) {
    return <Notice tone="warn">This browser does not support speech synthesis, so audio is unavailable. Use the Latin transliteration shown with each expression.</Notice>;
  }
  if (!hasRussianVoice) {
    return (
      <Notice tone="warn">
        No Russian (ru-RU) voice was found on this device. Audio may be silent or read with a non-Russian accent: rely on the transliteration.
        You can usually add a Russian voice in your operating system’s speech or language settings.
      </Notice>
    );
  }
  return null;
}
