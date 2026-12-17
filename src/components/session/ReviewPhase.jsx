import { useState } from 'react';
import { Check, RotateCcw, Eye } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext.jsx';
import Card from '../ui/Card.jsx';
import Button from '../ui/Button.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import SpeakButton from '../learning/SpeakButton.jsx';

/** Quick recall check of due words: see the Russian, recall the meaning, then grade yourself. */
export default function ReviewPhase({ session, onGrade }) {
  const { index, progress } = useProgress();
  const ids = session.plan.reviewIds;
  const nextId = ids.find((id) => !session.reviewGrades[id]);
  const [shown, setShown] = useState(false);

  if (ids.length === 0) {
    return <Card><EmptyState icon={Check} title="Nothing to review yet">Once you have learned some words, they will come back here at the right time.</EmptyState></Card>;
  }
  if (!nextId) {
    const good = ids.filter((id) => session.reviewGrades[id] === 'good').length;
    return <Card><EmptyState icon={Check} title="Review done">You remembered {good} of {ids.length}. Forgotten words will come back sooner.</EmptyState></Card>;
  }
  const word = index.wordsById.get(nextId);
  const n = ids.indexOf(nextId) + 1;
  return (
    <Card className="prompt-card stack" style={{ alignItems: 'center' }}>
      <span className="small muted">Review {n} of {ids.length}: do you remember this?</span>
      <div className="prompt-word ru">{word.stressed}</div>
      {progress.settings.showTransliteration && <div className="muted">{word.translit}</div>}
      <SpeakButton text={word.ru} />
      {shown ? (
        <>
          <div className="strong" style={{ fontSize: '1.2rem' }}>{word.en}</div>
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <Button variant="warn" icon={RotateCcw} onClick={() => { setShown(false); onGrade(word.id, 'again'); }}>I forgot</Button>
            <Button variant="success" icon={Check} onClick={() => { setShown(false); onGrade(word.id, 'good'); }}>I remembered</Button>
          </div>
        </>
      ) : (
        <Button variant="secondary" icon={Eye} onClick={() => setShown(true)}>Show meaning</Button>
      )}
    </Card>
  );
}
