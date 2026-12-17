import { Volume2 } from 'lucide-react';
import { useSpeech } from '../../hooks/useSpeech.js';

/** Plays Russian text with speech synthesis. Stops click events from flipping parent cards. */
export default function SpeakButton({ text, label = 'Play pronunciation', size = 18, className = '', rate }) {
  const { supported, speak, speakingText } = useSpeech();
  return (
    <button
      type="button"
      className={`icon-btn ${speakingText === text ? 'speaking' : ''} ${className}`}
      onClick={(e) => { e.stopPropagation(); speak(text, rate ? { rate } : undefined); }}
      disabled={!supported}
      aria-label={supported ? label : 'Audio not supported in this browser'}
      title={supported ? label : 'Audio not supported in this browser: use the transliteration'}
    >
      <Volume2 size={size} aria-hidden="true" />
    </button>
  );
}
