import { useEffect, useRef, useState } from 'react';
import { CircleCheck, CircleX, ArrowRight, Trophy, RotateCcw } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext.jsx';
import { useAnswerSound } from '../../hooks/useAnswerSound.js';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';
import SpeakButton from './SpeakButton.jsx';

/**
 * Generic multiple-choice exercise used by the alphabet, grammar, conjugation and reading sections.
 * question: { prompt, ru?: string (Russian text shown large), sub?: string, speak?: string,
 *             options: [{ text, ru?: boolean, sub? }], correctIndex, explain?: ReactNode }
 * Each answer is recorded (activity, accuracy); the result is saved under `practiceKey` at the end.
 */
export default function ExerciseRunner({ questions, practiceKey, onRestart, onDone, title }) {
  const { actions } = useProgress();
  const answerSound = useAnswerSound();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const startedAt = useRef(Date.now());

  const q = questions[current];
  const chosen = answers[current];
  const answered = chosen !== undefined;
  const score = questions.filter((qq, i) => answers[i] === qq.correctIndex).length;

  useEffect(() => {
    const onKey = (e) => {
      if (finished || e.target.closest('input, textarea, select')) return;
      const n = Number(e.key);
      if (!answered && n >= 1 && n <= q.options.length) choose(n - 1);
      if (answered && e.key === 'Enter') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function choose(i) {
    if (answered) return;
    const correct = i === q.correctIndex;
    answerSound(correct);
    setAnswers((prev) => ({ ...prev, [current]: i }));
    actions.answer({ correct, kind: 'quiz' });
  }

  function next() {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      return;
    }
    setFinished(true);
    actions.completePractice(practiceKey, { score, total: questions.length, seconds: (Date.now() - startedAt.current) / 1000 });
    onDone?.(score);
  }

  if (finished) {
    const good = score / questions.length >= 0.6;
    return (
      <Card className="stack" style={{ textAlign: 'center', alignItems: 'center' }}>
        <div className="empty-icon" style={{ background: good ? 'var(--green-50)' : 'var(--amber-50)', color: good ? 'var(--green)' : 'var(--amber)' }}><Trophy size={26} /></div>
        <div className="result-score">{score}/{questions.length}</div>
        <h2>{good ? 'Well done. Молодец!' : 'Keep practising'}</h2>
        <p className="muted">{good ? 'Your result is saved in your progress.' : 'Read the explanation again, then try a new set of questions.'}</p>
        {onRestart && <Button icon={RotateCcw} onClick={onRestart}>New set of questions</Button>}
      </Card>
    );
  }

  const correct = chosen === q.correctIndex;
  return (
    <div className="stack">
      <div className="row">
        <span className="small strong">{title ? `${title} · ` : ''}Question {current + 1} of {questions.length}</span>
      </div>
      <ProgressBar value={(current + (answered ? 1 : 0)) / questions.length} label="Exercise progress" />
      <Card className="prompt-card">
        <div className="small muted" style={{ marginBottom: 8 }}>{q.prompt}</div>
        {q.ru && <div className="prompt-word ru">{q.ru}</div>}
        {q.sub && <div className="muted" style={{ marginTop: 6 }}>{q.sub}</div>}
        {q.speak && <div style={{ marginTop: 10 }}><SpeakButton text={q.speak} /></div>}
      </Card>
      <div className="options" role="group" aria-label="Answer options">
        {q.options.map((opt, i) => {
          let state = '';
          if (answered && i === q.correctIndex) state = 'correct';
          else if (answered && i === chosen) state = 'wrong';
          return (
            <button key={`${i}-${opt.text}`} type="button" className={`option ${state}`} onClick={() => choose(i)} disabled={answered}>
              <span className="key">{i + 1}</span>
              <span>
                <span className={opt.ru ? 'ru' : ''}>{opt.text}</span>
                {opt.sub && <span className="option-sub">{opt.sub}</span>}
              </span>
              {state === 'correct' && <CircleCheck className="option-icon" size={20} color="var(--green)" aria-label="Correct answer" />}
              {state === 'wrong' && <CircleX className="option-icon" size={20} color="var(--red)" aria-label="Your answer" />}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={`feedback ${correct ? 'good' : 'bad'}`} role="status">
          {correct ? <CircleCheck size={18} /> : <CircleX size={18} />}
          <div>
            <strong>{correct ? 'Correct!' : 'Not quite.'}</strong>{' '}
            {!correct && <>The answer is <span className="ru strong">{q.options[q.correctIndex].text}</span>. </>}
            {q.explain}
          </div>
        </div>
      )}
      {answered && (
        <Button variant="primary" iconRight={ArrowRight} onClick={next} block>
          {current === questions.length - 1 ? 'See results' : 'Next question'}
        </Button>
      )}
    </div>
  );
}
