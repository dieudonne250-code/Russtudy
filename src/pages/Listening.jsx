import { useMemo, useRef, useState } from 'react';
import { Volume2, Repeat, Eye, ArrowRight, CircleCheck, CircleX, Gauge, Shuffle } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { useSpeech } from '../hooks/useSpeech.js';
import { useAnswerSound } from '../hooks/useAnswerSound.js';
import { shuffle, weightedSample } from '../lib/random.js';
import { buildQuestion } from '../lib/quiz.js';
import { practiceWeight } from '../lib/srs.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import SpeechNotice from '../components/learning/SpeechNotice.jsx';

const MAX_SECONDS_PER_ITEM = 60;

function Player({ text, rate, onPlayed }) {
  const { supported, speak, speakingText } = useSpeech();
  const play = (r) => { speak(text, { rate: r }); onPlayed?.(); };
  return (
    <div className="player">
      <button type="button" className={`play-btn ${speakingText === text ? 'playing' : ''}`} onClick={() => play(rate)} disabled={!supported} aria-label="Play audio">
        <Volume2 size={34} />
      </button>
      <div className="row-wrap" style={{ justifyContent: 'center' }}>
        <Button variant="secondary" size="sm" icon={Repeat} onClick={() => play(rate)} disabled={!supported}>Repeat</Button>
        <Button variant="secondary" size="sm" icon={Gauge} onClick={() => play(0.6)} disabled={!supported}>Play slowly</Button>
      </div>
    </div>
  );
}

function Options({ options, correctIndex, chosen, onChoose }) {
  const answered = chosen !== null;
  return (
    <div className="options">
      {options.map((text, i) => {
        let state = '';
        if (answered && i === correctIndex) state = 'correct';
        else if (answered && i === chosen) state = 'wrong';
        return (
          <button key={text} type="button" className={`option ${state}`} disabled={answered} onClick={() => onChoose(i)}>
            <span className="key">{i + 1}</span>
            <span>{text}</span>
            {state === 'correct' && <CircleCheck className="option-icon" size={20} color="var(--green)" />}
            {state === 'wrong' && <CircleX className="option-icon" size={20} color="var(--red)" />}
          </button>
        );
      })}
    </div>
  );
}

function useStudyClock() {
  const { actions } = useProgress();
  const last = useRef(Date.now());
  return () => {
    const seconds = Math.min(MAX_SECONDS_PER_ITEM, (Date.now() - last.current) / 1000);
    last.current = Date.now();
    actions.addStudyTime(seconds);
  };
}

function Comprehension({ rate }) {
  const { content, actions, progress } = useProgress();
  const [order, setOrder] = useState(() => shuffle(content.listening.map((_, i) => i)));
  const [pos, setPos] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [reveal, setReveal] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const tick = useStudyClock();
  const answerSound = useAnswerSound();
  const item = content.listening[order[pos]];

  function choose(i) {
    const correct = i === item.answer;
    answerSound(correct);
    setChosen(i);
    setReveal(true);
    setScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
    actions.answer({ correct, kind: 'listening' });
    tick();
  }

  function next() {
    setChosen(null);
    setReveal(false);
    if (pos < order.length - 1) setPos(pos + 1);
    else { setOrder(shuffle(order)); setPos(0); }
  }

  return (
    <div className="stack">
      <div className="row"><span className="small strong">Exercise {pos + 1} of {order.length}</span><span className="spacer" /><span className="small muted">This round: {score.correct}/{score.total} correct</span></div>
      <Card>
        <Player text={item.ru} rate={rate} />
        <div style={{ textAlign: 'center', minHeight: 24 }}>
          {reveal ? (
            <div className="stack-sm" style={{ alignItems: 'center' }}>
              <div className="ru strong" style={{ fontSize: '1.15rem', color: 'var(--navy)' }}>{item.ru}</div>
              {progress.settings.showTransliteration && <div className="small muted">{item.translit}</div>}
              {chosen !== null && <div className="small">{item.en}</div>}
            </div>
          ) : (
            <Button variant="ghost" size="sm" icon={Eye} onClick={() => setReveal(true)}>Show the text</Button>
          )}
        </div>
      </Card>
      <h3>{item.question}</h3>
      <Options options={item.options} correctIndex={item.answer} chosen={chosen} onChoose={choose} />
      {chosen !== null && <Button iconRight={ArrowRight} onClick={next} block>{pos < order.length - 1 ? 'Next exercise' : 'Start a new round'}</Button>}
    </div>
  );
}

function WordRecognition({ rate }) {
  const { content, progress, actions } = useProgress();
  const buildRound = () => {
    const studied = content.vocabulary.filter((w) => progress.words[w.id]);
    const base = studied.length >= 5 ? studied : content.vocabulary.filter((w) => w.difficulty === 1);
    return weightedSample(base, 5, (w) => practiceWeight(progress.words[w.id], Date.now())).map((w) => buildQuestion(w, content.vocabulary, 'ru-en'));
  };
  const [round, setRound] = useState(buildRound);
  const [pos, setPos] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const tick = useStudyClock();
  const answerSound = useAnswerSound();
  const q = round[pos];
  const word = useMemo(() => content.vocabulary.find((w) => w.id === q?.wordId), [q, content]);
  const done = pos >= round.length;

  function choose(i) {
    const correct = i === q.correctIndex;
    answerSound(correct);
    setChosen(i);
    if (correct) setCorrectCount((c) => c + 1);
    actions.answer({ wordId: q.wordId, correct, kind: 'listening' });
    tick();
  }

  if (done) {
    return (
      <Card className="stack" style={{ textAlign: 'center', alignItems: 'center' }}>
        <div className="result-score">{correctCount}/{round.length}</div>
        <p className="muted">Words you missed are scheduled for earlier review.</p>
        <Button icon={Shuffle} onClick={() => { setRound(buildRound()); setPos(0); setChosen(null); setCorrectCount(0); }}>New round</Button>
      </Card>
    );
  }

  return (
    <div className="stack">
      <div className="row"><span className="small strong">Word {pos + 1} of {round.length}</span><span className="spacer" /><span className="small muted">Listen and choose the meaning</span></div>
      <Card>
        <Player text={word.ru} rate={rate} />
        {chosen !== null && (
          <div style={{ textAlign: 'center' }}>
            <div className="ru strong" style={{ fontSize: '1.2rem', color: 'var(--navy)' }}>{word.stressed}</div>
            <div className="small muted">{word.translit}</div>
          </div>
        )}
      </Card>
      <Options options={q.options.map((o) => o.text)} correctIndex={q.correctIndex} chosen={chosen} onChoose={choose} />
      {chosen !== null && <Button iconRight={ArrowRight} onClick={() => { setChosen(null); setPos(pos + 1); }} block>{pos < round.length - 1 ? 'Next word' : 'See results'}</Button>}
    </div>
  );
}

export default function Listening() {
  const { progress, actions } = useProgress();
  const { supported } = useSpeech();
  const [tab, setTab] = useState('comprehension');
  const rate = progress.settings.speechRate;

  return (
    <div className="study">
      <PageHeader title="Listening" subtitle="Train your ear with short, realistic Russian sentences. Audio uses your device’s Russian voice." />
      <div className="stack">
        <SpeechNotice />
        <div className="row" style={{ flexWrap: 'wrap' }}>
          <div className="segmented" role="tablist" aria-label="Exercise type">
            <button type="button" role="tab" aria-selected={tab === 'comprehension'} className={tab === 'comprehension' ? 'active' : ''} onClick={() => setTab('comprehension')}>Comprehension</button>
            <button type="button" role="tab" aria-selected={tab === 'words'} className={tab === 'words' ? 'active' : ''} onClick={() => setTab('words')}>Word recognition</button>
          </div>
          <span className="spacer" />
          <label className="speed small" style={{ display: supported ? 'block' : 'none' }}>
            <span className="row" style={{ justifyContent: 'space-between' }}><span className="strong">Playback speed</span><span className="muted">{rate.toFixed(2)}×</span></span>
            <input type="range" min="0.5" max="1.25" step="0.05" value={rate} onChange={(e) => actions.updateSettings({ speechRate: Number(e.target.value) })} />
          </label>
        </div>
        {tab === 'comprehension' ? <Comprehension rate={rate} /> : <WordRecognition rate={rate} />}
      </div>
    </div>
  );
}
