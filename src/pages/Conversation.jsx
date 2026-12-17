import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CircleCheck, CircleX, RotateCcw, Trophy, Eye, EyeOff } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { useAnswerSound } from '../hooks/useAnswerSound.js';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import SpeakButton from '../components/learning/SpeakButton.jsx';
import SpeechNotice from '../components/learning/SpeechNotice.jsx';
import NotFound from './NotFound.jsx';

function nextYouIndex(steps, from) {
  for (let i = from; i < steps.length; i += 1) if (steps[i].speaker === 'you') return i;
  return steps.length;
}

export default function Conversation() {
  const { conversationId } = useParams();
  const { progress, index, actions } = useProgress();
  const conv = index.conversationsById.get(conversationId);
  const [pointer, setPointer] = useState(() => (conv ? nextYouIndex(conv.steps, 0) : 0));
  const [tries, setTries] = useState({}); // stepIndex -> [optionIndex, ...]
  const [showEnglish, setShowEnglish] = useState(true);
  const showTranslit = progress.settings.showTransliteration;
  const startedAt = useRef(Date.now());
  const saved = useRef(false);
  const endRef = useRef(null);
  const answerSound = useAnswerSound();

  const finished = conv ? pointer >= conv.steps.length : false;
  const youSteps = conv ? conv.steps.map((s, i) => (s.speaker === 'you' ? i : null)).filter((i) => i !== null) : [];
  const firstTry = youSteps.filter((i) => tries[i] && conv.steps[i].options[tries[i][0]].correct).length;

  useEffect(() => {
    if (finished && !saved.current) {
      saved.current = true;
      actions.completeConversation(conv.id, { score: firstTry, total: youSteps.length, seconds: (Date.now() - startedAt.current) / 1000 });
    }
  }, [finished]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [pointer, tries]);

  if (!conv) return <NotFound />;

  const visible = conv.steps.slice(0, Math.min(pointer + 1, conv.steps.length));
  const current = finished ? null : conv.steps[pointer];
  const currentTries = tries[pointer] || [];
  const solved = current && currentTries.some((i) => current.options[i].correct);
  const lastTry = currentTries.length ? current.options[currentTries[currentTries.length - 1]] : null;

  function choose(i) {
    if (solved || currentTries.includes(i)) return;
    answerSound(current.options[i].correct);
    setTries((prev) => ({ ...prev, [pointer]: [...(prev[pointer] || []), i] }));
  }

  function advance() {
    setPointer(nextYouIndex(conv.steps, pointer + 1));
  }

  function restart() {
    setTries({});
    setPointer(nextYouIndex(conv.steps, 0));
    saved.current = false;
    startedAt.current = Date.now();
  }

  const done = youSteps.filter((i) => i < pointer).length;

  return (
    <div className="study">
      <Link to="/conversations" className="btn btn-ghost btn-sm" style={{ marginBottom: 12, paddingLeft: 4 }}><ArrowLeft size={16} /> All conversations</Link>
      <div className="row" style={{ marginBottom: 8, flexWrap: 'wrap' }}>
        <h1 style={{ flex: 1 }}>{conv.title}</h1>
        <Button variant="ghost" size="sm" icon={showEnglish ? EyeOff : Eye} onClick={() => setShowEnglish((v) => !v)}>
          {showEnglish ? 'Hide English' : 'Show English'}
        </Button>
      </div>
      <ProgressBar value={done / youSteps.length} label="Conversation progress" />
      <div className="stack" style={{ marginTop: 16 }}>
        <SpeechNotice />
        <Card className="scenario small"><strong>Scenario:</strong> {conv.scenario}</Card>
        <div className="chat" aria-live="polite">
          {visible.map((step, i) => {
            if (step.speaker === 'npc') {
              return (
                <div key={i} className="bubble npc">
                  <div className="bubble-row">
                    <div style={{ flex: 1 }}>
                      <div className="bubble-ru ru">{step.ru}</div>
                      {showTranslit && <div className="small muted">{step.translit}</div>}
                      {showEnglish && <div className="small">{step.en}</div>}
                      {showEnglish && step.literal && <div className="tiny muted">Literally: {step.literal}</div>}
                    </div>
                    <SpeakButton text={step.ru} size={16} label="Play this line" />
                  </div>
                </div>
              );
            }
            const t = tries[i] || [];
            const correctChoice = t.find((o) => step.options[o].correct);
            if (correctChoice === undefined) return null;
            const opt = step.options[correctChoice];
            return (
              <div key={i} className="bubble you">
                <div className="bubble-ru ru">{opt.ru}</div>
                {showTranslit && <div className="small muted">{opt.translit}</div>}
                {showEnglish && <div className="small muted">{opt.en}</div>}
              </div>
            );
          })}
        </div>

        {current && (
          <Card className="stack-sm">
            <div className="small strong">Your turn: {current.prompt}</div>
            <div className="options">
              {current.options.map((opt, i) => {
                const tried = currentTries.includes(i);
                const state = tried ? (opt.correct ? 'correct' : 'wrong') : '';
                return (
                  <div key={i} className="row" style={{ gap: 8 }}>
                    <button type="button" className={`option ${state}`} style={{ flex: 1 }} onClick={() => choose(i)} disabled={solved || tried}>
                      <span className="key">{i + 1}</span>
                      <span style={{ flex: 1 }}>
                        <span className="ru">{opt.ru}</span>
                        {showTranslit && <span className="option-sub">{opt.translit}</span>}
                        {(showEnglish || tried) && <span className="option-sub">{opt.en}</span>}
                      </span>
                    </button>
                    <SpeakButton text={opt.ru} size={15} label="Play this reply" />
                  </div>
                );
              })}
            </div>
            {lastTry && (
              <div className={`feedback ${lastTry.correct ? 'good' : 'bad'}`} role="status">
                {lastTry.correct ? <CircleCheck size={18} /> : <CircleX size={18} />}
                <div><strong>{lastTry.correct ? 'Good choice. ' : 'Not the best reply. '}</strong>{lastTry.feedback}{!lastTry.correct && ' Try another option.'}</div>
              </div>
            )}
            {solved && <Button iconRight={ArrowRight} onClick={advance} block>Continue</Button>}
          </Card>
        )}

        {finished && (
          <Card className="stack" style={{ textAlign: 'center', alignItems: 'center' }}>
            <div className="empty-icon" style={{ background: 'var(--green-50)', color: 'var(--green)' }}><Trophy size={26} /></div>
            <div className="result-score">{firstTry}/{youSteps.length}</div>
            <h2>Conversation complete</h2>
            <p className="muted">Replies chosen correctly on the first try. Practise again until it feels natural, then try saying each line aloud.</p>
            <div className="row-wrap" style={{ justifyContent: 'center' }}>
              <Button variant="secondary" icon={RotateCcw} onClick={restart}>Practise again</Button>
              <Button to="/conversations" iconRight={ArrowRight}>More conversations</Button>
            </div>
          </Card>
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}
