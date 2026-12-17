import { useEffect, useState } from 'react';
import { CircleCheck, CircleX, ArrowRight, Volume2 } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext.jsx';
import { useSpeech } from '../../hooks/useSpeech.js';
import { useAnswerSound } from '../../hooks/useAnswerSound.js';
import { questionInstruction } from '../../lib/quiz.js';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import ProgressBar from '../ui/ProgressBar.jsx';
import SpeakButton from './SpeakButton.jsx';

/**
 * Multiple-choice quiz. Controlled: the parent owns `answers` ({ [questionIndex]: optionIndex })
 * so a quiz can survive navigation (five-minute session) or live in local state (lessons).
 * A question can be answered once; the first choice counts.
 */
export default function QuizRunner({ questions, answers, onChoose, onFinish, finishLabel = 'See results' }) {
  const { index } = useProgress();
  const { supported, speak } = useSpeech();
  const answerSound = useAnswerSound();
  const answeredCount = Object.keys(answers).length;
  const [current, setCurrent] = useState(() => Math.min(answeredCount, questions.length - 1));
  const q = questions[current];
  const chosen = answers[current];
  const answered = chosen !== undefined;
  const word = index.wordsById.get(q.wordId);

  useEffect(() => {
    if (q.type === 'listen' && !answered && supported) speak(word.ru);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('input, textarea, select')) return;
      const n = Number(e.key);
      if (!answered && n >= 1 && n <= q.options.length) choose(n - 1);
      if (answered && e.key === 'Enter') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function choose(optionIndex) {
    if (answered) return;
    answerSound(optionIndex === q.correctIndex);
    onChoose(current, optionIndex, optionIndex === q.correctIndex, q);
  }

  function next() {
    if (current < questions.length - 1) setCurrent(current + 1);
    else onFinish?.();
  }

  const correct = chosen === q.correctIndex;
  const isLast = current === questions.length - 1;

  return (
    <div className="stack">
      <div className="row">
        <span className="small strong">Question {current + 1} of {questions.length}</span>
        <span className="spacer" />
        <span className="small muted">{questionInstruction(q.type)}</span>
      </div>
      <ProgressBar value={(current + (answered ? 1 : 0)) / questions.length} label="Quiz progress" />
      <Card className="prompt-card">
        {q.type === 'listen' ? (
          <div className="stack-sm" style={{ alignItems: 'center' }}>
            <button type="button" className="play-btn" onClick={() => speak(word.ru)} aria-label="Play the audio again" disabled={!supported}>
              <Volume2 size={34} />
            </button>
            {!supported && <p className="small muted">Audio is unavailable here. Transliteration: <strong>{word.translit}</strong></p>}
            {supported && answered && <p className="small muted">{word.translit}</p>}
          </div>
        ) : (
          <>
            <div className={`prompt-word ${q.type === 'ru-en' ? 'ru' : ''}`}>{q.type === 'ru-en' ? word.stressed : q.prompt}</div>
            {q.promptTranslit && <div className="muted" style={{ marginTop: 6 }}>{q.promptTranslit}</div>}
            {q.type === 'ru-en' && <div style={{ marginTop: 10 }}><SpeakButton text={word.ru} /></div>}
          </>
        )}
      </Card>
      <div className="options" role="group" aria-label="Answer options">
        {q.options.map((opt, i) => {
          let state = '';
          if (answered && i === q.correctIndex) state = 'correct';
          else if (answered && i === chosen) state = 'wrong';
          return (
            <button key={opt.wordId} type="button" className={`option ${state}`} onClick={() => choose(i)} disabled={answered}>
              <span className="key">{i + 1}</span>
              <span>
                <span className={q.type === 'ru-en' ? '' : 'ru'}>{opt.text}</span>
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
            <span className="ru">{word.stressed}</span> ({word.translit}) means “{word.en}”.
            <div className="small" style={{ marginTop: 4 }}>
              <span className="ru">{word.example.ru}</span> · {word.example.en}
            </div>
            {!correct && <div className="small" style={{ marginTop: 4 }}>This word will come back sooner in your reviews.</div>}
          </div>
        </div>
      )}
      {answered && (
        <Button variant="primary" iconRight={ArrowRight} onClick={next} block>
          {isLast ? finishLabel : 'Next question'}
        </Button>
      )}
    </div>
  );
}
