import { Check, Mic } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext.jsx';
import { useSpeech } from '../../hooks/useSpeech.js';
import Card from '../ui/Card.jsx';
import SpeakButton from '../learning/SpeakButton.jsx';
import SpeechNotice from '../learning/SpeechNotice.jsx';

/** Listen to each new expression (normal and slow) and repeat it aloud. */
export default function ListenPhase({ session, onToggle }) {
  const { index } = useProgress();
  const { supported, speak } = useSpeech();
  return (
    <div className="stack">
      <SpeechNotice />
      <p className="small muted"><Mic size={14} style={{ verticalAlign: -2 }} /> Play each expression, then say it aloud two or three times. Mark it when you have practised it.</p>
      <Card>
        <ul className="word-list">
          {session.plan.newIds.map((id) => {
            const w = index.wordsById.get(id);
            const done = session.listened.includes(id);
            return (
              <li key={id} className="word-item">
                <div className="word-main">
                  <div className="word-ru ru">{w.stressed}</div>
                  <div className="small muted">{w.translit} · {w.en}</div>
                </div>
                <div className="row" style={{ gap: 6 }}>
                  <SpeakButton text={w.ru} label="Play at normal speed" />
                  {supported && <button type="button" className="btn btn-ghost btn-sm" onClick={() => speak(w.ru, { rate: 0.55 })} aria-label={`Play ${w.translit} slowly`}>Slow</button>}
                </div>
                <button type="button" className={`btn btn-sm ${done ? 'btn-success' : 'btn-secondary'}`} onClick={() => onToggle(id)} aria-pressed={done}>
                  {done ? <><Check size={15} /> Practised</> : 'I said it'}
                </button>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
