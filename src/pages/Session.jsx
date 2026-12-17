import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Timer, ArrowLeft, ArrowRight, RotateCcw, LayoutDashboard, Trophy, CircleCheck, CircleX, Play, Flame } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { useSpeech } from '../hooks/useSpeech.js';
import { useNow } from '../hooks/useNow.js';
import { loadActiveSession, saveActiveSession } from '../services/progressRepository.js';
import {
  SESSION_PHASES, SESSION_SECONDS, planSession, createActiveSession, elapsedSeconds,
  pauseSession, resumeSession, quizScore,
} from '../lib/session.js';
import { formatDuration } from '../lib/dates.js';
import { getStats } from '../lib/progress.js';
import SessionTimerBar from '../components/session/SessionTimerBar.jsx';
import ReviewPhase from '../components/session/ReviewPhase.jsx';
import LearnPhase from '../components/session/LearnPhase.jsx';
import ListenPhase from '../components/session/ListenPhase.jsx';
import QuizRunner from '../components/learning/QuizRunner.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';

function loadValidSession(index) {
  const s = loadActiveSession();
  if (!s || s.committed || !s.plan) return null;
  // Discard sessions that reference words no longer in the content.
  const ids = [...s.plan.reviewIds, ...s.plan.newIds];
  return ids.every((id) => index.wordsById.has(id)) ? s : null;
}

function StartScreen({ existing, onStart, onResume }) {
  return (
    <div className="study">
      <PageHeader title="Five-minute session" subtitle="A complete, structured mini-lesson that fits into a short break." />
      <Card className="stack">
        <ol className="stack-sm" style={{ margin: 0, paddingLeft: 20 }}>
          {SESSION_PHASES.map((p) => (
            <li key={p.id}><strong>{p.title}</strong> <span className="muted">· {p.goal} · {p.seconds >= 60 ? `${p.seconds / 60} min` : `${p.seconds} s`}</span></li>
          ))}
        </ol>
        <p className="small muted">The timer is a guide: you can pause, and you can always finish after the five minutes are up. Your place is saved if you leave the page.</p>
        {existing ? (
          <div className="row-wrap">
            <Button size="lg" icon={Play} onClick={onResume}>Resume session ({formatDuration(Math.max(0, SESSION_SECONDS - elapsedSeconds(existing)))} left)</Button>
            <Button size="lg" variant="secondary" icon={RotateCcw} onClick={onStart}>Start a new one</Button>
          </div>
        ) : (
          <Button size="lg" icon={Timer} onClick={onStart}>Start the timer</Button>
        )}
      </Card>
    </div>
  );
}

export default function Session() {
  const { progress, content, index, actions } = useProgress();
  const { supported, hasRussianVoice } = useSpeech();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [existing, setExisting] = useState(() => loadValidSession(index));
  const latest = useRef(null);
  latest.current = session;

  const running = Boolean(session && !session.pausedAt && !session.committed);
  const now = useNow(500, running);
  const elapsed = session ? elapsedSeconds(session, now) : 0;

  // Persist every change.
  useEffect(() => {
    if (session) saveActiveSession(session.committed ? null : session);
  }, [session]);

  // Leaving the page pauses the clock; it resumes automatically when you come back.
  // Closing or reloading the tab is treated the same way.
  useEffect(() => {
    const current = latest.current;
    if (current) saveActiveSession(current);
    const autoPause = () => {
      const s = latest.current;
      if (s && !s.pausedAt && !s.committed) saveActiveSession({ ...pauseSession(s, Date.now()), autoPaused: true });
    };
    const restored = () => { if (latest.current) saveActiveSession(latest.current); };
    window.addEventListener('pagehide', autoPause);
    window.addEventListener('pageshow', restored);
    return () => {
      window.removeEventListener('pagehide', autoPause);
      window.removeEventListener('pageshow', restored);
      autoPause();
    };
  }, []);

  function resume() {
    const s = existing;
    setExisting(null);
    setSession(s.pausedAt && s.autoPaused ? { ...resumeSession(s, Date.now()), autoPaused: false } : s);
  }

  // Coming back to a session that was auto-paused when you left: resume it straight away.
  useEffect(() => {
    if (existing && existing.autoPaused) resume();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function start() {
    const plan = planSession(progress, content, { allowAudio: supported && hasRussianVoice });
    const s = createActiveSession(plan, Date.now());
    s.phaseEnteredAt = 0;
    setExisting(null);
    setSession(s);
  }

  const update = (fn) => setSession((s) => fn(s));

  // Side effects (saving the result) happen here, never inside a state updater,
  // so React StrictMode's double-invoked updaters cannot record a session twice.
  function goToPhase(phase) {
    const s = latest.current;
    if (!s || s.committed) return;
    const t = Date.now();
    let next = { ...s, phase, phaseEnteredAt: elapsedSeconds(s, t) };
    if (phase === 4) {
      const pausedMs = s.pausedAt ? s.pausedMs + (t - s.pausedAt) : s.pausedMs;
      next = { ...next, finishedAt: t, pausedAt: null, pausedMs, committed: true };
      const { correct, total } = quizScore(next);
      actions.completeSession({
        id: s.id,
        startedAt: s.startedAt,
        durationSeconds: Math.round(elapsedSeconds(next, t)),
        score: correct,
        total,
        newWords: s.plan.newIds.length,
        reviewed: Object.keys(s.reviewGrades).length,
        practiceOnly: s.plan.practiceOnly,
      });
    }
    setSession(next);
  }

  // Introduce new words as soon as the learn phase is shown (also when the session starts there).
  useEffect(() => {
    if (session && session.phase >= 1 && !session.introduced) {
      actions.introduce(session.plan.newIds);
      update((s) => ({ ...s, introduced: true }));
    }
  }, [session?.phase]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!session) return <StartScreen existing={existing} onStart={start} onResume={resume} />;

  const phase = SESSION_PHASES[session.phase];
  const reviewDone = session.plan.reviewIds.every((id) => session.reviewGrades[id]);
  const quizDone = Object.keys(session.answers).length === session.plan.questions.length;

  let canNext = true;
  if (phase.id === 'review') canNext = reviewDone;
  if (phase.id === 'quiz') canNext = quizDone;

  return (
    <div className="study">
      <SessionTimerBar
        session={session}
        elapsed={elapsed}
        onPause={() => update((s) => pauseSession(s, Date.now()))}
        onResume={() => update((s) => ({ ...resumeSession(s, Date.now()), autoPaused: false }))}
      />
      <div className="row" style={{ marginBottom: 14 }}>
        <div>
          <h1 style={{ fontSize: '1.3rem' }}>{session.phase + 1}. {phase.title}</h1>
          <p className="small muted">{phase.goal} · suggested {phase.seconds >= 60 ? `${phase.seconds / 60} min` : `${phase.seconds} s`}</p>
        </div>
      </div>

      {session.pausedAt ? (
        <Card className="stack" style={{ textAlign: 'center', alignItems: 'center' }}>
          <h2>Session paused</h2>
          <p className="muted">The timer is stopped. Resume when you are ready.</p>
          <Button icon={Play} onClick={() => update((s) => ({ ...resumeSession(s, Date.now()), autoPaused: false }))}>Resume</Button>
        </Card>
      ) : (
        <>
          {phase.id === 'review' && (
            <ReviewPhase
              session={session}
              onGrade={(id, grade) => {
                actions.review(id, grade);
                update((s) => ({ ...s, reviewGrades: { ...s.reviewGrades, [id]: grade } }));
              }}
            />
          )}
          {phase.id === 'learn' && <LearnPhase session={session} onIndex={(i) => update((s) => ({ ...s, learnIndex: i }))} />}
          {phase.id === 'listen' && (
            <ListenPhase
              session={session}
              onToggle={(id) => update((s) => ({ ...s, listened: s.listened.includes(id) ? s.listened.filter((x) => x !== id) : [...s.listened, id] }))}
            />
          )}
          {phase.id === 'quiz' && (
            <QuizRunner
              questions={session.plan.questions}
              answers={session.answers}
              onChoose={(qi, oi, correct, q) => {
                actions.answer({ wordId: q.wordId, correct, kind: 'quiz' });
                update((s) => (s.answers[qi] !== undefined ? s : { ...s, answers: { ...s.answers, [qi]: oi } }));
              }}
              onFinish={() => goToPhase(4)}
            />
          )}
          {phase.id === 'results' && <Results session={session} onAgain={() => { saveActiveSession(null); setSession(null); setExisting(null); setTimeout(start, 0); }} onHome={() => { saveActiveSession(null); navigate('/'); }} />}
        </>
      )}

      {!session.pausedAt && phase.id !== 'results' && phase.id !== 'quiz' && (
        <div className="row" style={{ marginTop: 18 }}>
          {session.phase > 0 && phase.id !== 'quiz' && (
            <Button variant="secondary" icon={ArrowLeft} onClick={() => goToPhase(session.phase - 1)}>Previous</Button>
          )}
          <span className="spacer" />
          <Button iconRight={ArrowRight} onClick={() => goToPhase(session.phase + 1)} disabled={!canNext}>
            {phase.id === 'listen' ? 'Start the quiz' : 'Next'}
          </Button>
        </div>
      )}
      {phase.id === 'review' && !reviewDone && <p className="small muted" style={{ textAlign: 'right', marginTop: 6 }}>Grade each review word to continue.</p>}
      {phase.id === 'quiz' && !quizDone && (
        <div className="row" style={{ marginTop: 14 }}>
          <Button variant="ghost" size="sm" icon={ArrowLeft} onClick={() => goToPhase(2)}>Back to listening</Button>
        </div>
      )}
    </div>
  );
}

function Results({ session, onAgain, onHome }) {
  const { progress, content, index } = useProgress();
  const { correct, total } = quizScore(session);
  const stats = getStats(progress, content, Date.now());
  const duration = elapsedSeconds(session);
  const ratio = total ? correct / total : 0;
  const message = ratio === 1 ? 'Perfect score. Отлично!' : ratio >= 0.6 ? 'Good work. Хорошо!' : 'Every session counts. The words you missed will come back soon.';
  return (
    <div className="stack">
      <Card className="stack" style={{ textAlign: 'center', alignItems: 'center' }}>
        <div className="empty-icon" style={{ background: 'var(--green-50)', color: 'var(--green)' }}><Trophy size={26} /></div>
        <div className="result-score">{correct}/{total}</div>
        <h2>{message}</h2>
        <p className="muted">
          Finished in {formatDuration(duration)} · {session.plan.newIds.length} expressions {session.plan.practiceOnly ? 'practised' : 'introduced'} · {Object.keys(session.reviewGrades).length} reviewed
        </p>
        <p className="row" style={{ justifyContent: 'center', gap: 6 }}><Flame size={18} color="var(--amber)" /> <strong>{stats.streak.current}-day streak</strong></p>
      </Card>
      <Card title="Quiz review">
        <ul className="word-list">
          {session.plan.questions.map((q, i) => {
            const w = index.wordsById.get(q.wordId);
            const ok = session.answers[i] === q.correctIndex;
            return (
              <li key={q.id} className="word-item">
                <div className="word-main"><div className="word-ru ru">{w.stressed}</div><div className="tiny muted">{w.translit}</div></div>
                <div className="word-en small">{w.en}</div>
                {ok ? <CircleCheck size={20} color="var(--green)" aria-label="Correct" /> : <CircleX size={20} color="var(--red)" aria-label="Incorrect" />}
              </li>
            );
          })}
        </ul>
      </Card>
      <div className="row-wrap" style={{ justifyContent: 'center' }}>
        <Button variant="secondary" icon={LayoutDashboard} onClick={onHome}>Back to dashboard</Button>
        <Button icon={RotateCcw} onClick={onAgain}>Another session</Button>
      </div>
    </div>
  );
}
