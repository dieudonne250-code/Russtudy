import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext.jsx';
import Card from '../ui/Card.jsx';
import SpeakButton from '../learning/SpeakButton.jsx';

/** Presents each new expression with everything needed to learn it. */
export default function LearnPhase({ session, onIndex }) {
  const { index, progress } = useProgress();
  const ids = session.plan.newIds;
  const i = Math.min(session.learnIndex, ids.length - 1);
  const word = index.wordsById.get(ids[i]);
  const showTranslit = progress.settings.showTransliteration;
  return (
    <div className="stack">
      {session.plan.practiceOnly && <p className="small muted">You have seen every word in the course, so this session practises your weakest words.</p>}
      <div className="row">
        <span className="small strong">Expression {i + 1} of {ids.length}</span>
        <span className="spacer" />
        <span className="small muted">{index.categoriesById.get(word.category).title}</span>
      </div>
      <Card className="stack" style={{ textAlign: 'center', alignItems: 'center', padding: '28px 20px' }}>
        <div className="prompt-word ru">{word.stressed}</div>
        {showTranslit && <div className="muted">{word.translit}</div>}
        <SpeakButton text={word.ru} />
        <div className="strong" style={{ fontSize: '1.25rem' }}>{word.en}</div>
        {word.literal && <div className="small muted">Literally: {word.literal}</div>}
        <div style={{ maxWidth: 480 }}>
          <div className="row" style={{ justifyContent: 'center', gap: 8 }}>
            <span className="ru strong">{word.example.ru}</span>
            <SpeakButton text={word.example.ru} size={16} label="Play example" />
          </div>
          {showTranslit && <div className="small muted">{word.example.translit}</div>}
          <div className="small">{word.example.en}</div>
        </div>
        {(word.pron || word.note) && <div className="tiny muted" style={{ maxWidth: 480 }}>{word.pron && <>Pronunciation: {word.pron} </>}{word.note}</div>}
      </Card>
      <div className="row" style={{ justifyContent: 'center' }}>
        <button type="button" className="icon-btn" onClick={() => onIndex(i - 1)} disabled={i === 0} aria-label="Previous expression"><ChevronLeft size={20} /></button>
        <div className="row" style={{ gap: 6 }} aria-hidden="true">
          {ids.map((id, k) => <span key={id} style={{ width: 8, height: 8, borderRadius: 4, background: k === i ? 'var(--navy)' : k < i ? 'var(--blue-300)' : 'var(--border)' }} />)}
        </div>
        <button type="button" className="icon-btn" onClick={() => onIndex(i + 1)} disabled={i === ids.length - 1} aria-label="Next expression"><ChevronRight size={20} /></button>
      </div>
    </div>
  );
}
