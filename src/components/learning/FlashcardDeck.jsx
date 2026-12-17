import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Check, RotateCcw } from 'lucide-react';
import Flashcard from './Flashcard.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';
import Button from '../ui/Button.jsx';
import { useProgress } from '../../context/ProgressContext.jsx';

/**
 * Flashcards with flip, previous/next, "I know it" and "Needs revision".
 * Grading updates the spaced-repetition schedule; simply viewing a card does not.
 */
export default function FlashcardDeck({ words, onGraded, onFinished, finishLabel = 'Finish' }) {
  const { progress, actions } = useProgress();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [grades, setGrades] = useState({});

  const word = words[Math.min(index, words.length - 1)];

  useEffect(() => {
    setIndex((i) => Math.min(i, Math.max(0, words.length - 1)));
  }, [words.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!word) return null;

  function go(delta) {
    setFlipped(false);
    setIndex((i) => Math.min(words.length - 1, Math.max(0, i + delta)));
  }

  function grade(g) {
    actions.review(word.id, g);
    const next = { ...grades, [word.id]: g };
    setGrades(next);
    onGraded?.(word.id, g);
    if (index < words.length - 1) go(1);
    else onFinished?.(next);
  }

  const graded = Object.keys(grades).length;
  const known = Object.values(grades).filter((g) => g === 'good').length;
  const current = grades[word.id];

  return (
    <div className="stack">
      <div className="row">
        <span className="small strong" aria-live="polite">Card {index + 1} of {words.length}</span>
        <span className="spacer" />
        <span className="small muted">{known} known · {graded - known} to revise</span>
      </div>
      <ProgressBar value={graded / words.length} label="Cards graded" tone="green" />
      <Flashcard
        key={word.id}
        word={word}
        flipped={flipped}
        onFlip={() => setFlipped((f) => !f)}
        showTranslit={progress.settings.showTransliteration}
        card={progress.words[word.id]}
      />
      <div className="card-actions">
        <button type="button" className="icon-btn" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous card"><ChevronLeft size={20} /></button>
        <Button variant="warn" icon={RotateCcw} className="grade-again" onClick={() => grade('again')}>
          Needs revision
        </Button>
        <Button variant="success" icon={Check} className="grade-good" onClick={() => grade('good')}>
          I know it
        </Button>
        <button type="button" className="icon-btn" onClick={() => go(1)} disabled={index === words.length - 1} aria-label="Next card"><ChevronRight size={20} /></button>
      </div>
      {current && <p className="small muted" style={{ textAlign: 'center' }}>You marked this card as {current === 'good' ? '“I know it”' : '“Needs revision”'}. Grading again updates it.</p>}
      {onFinished && graded > 0 && index === words.length - 1 && current && (
        <Button variant="primary" block onClick={() => onFinished(grades)}>{finishLabel}</Button>
      )}
    </div>
  );
}
