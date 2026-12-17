import { useMemo } from 'react';
import { Layers, BookOpen, Target, Flame, Clock, Headphones, Timer, Trophy } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { getStats, foundationStats } from '../lib/progress.js';
import { formatDuration } from '../lib/dates.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import StatCard from '../components/ui/StatCard.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Button from '../components/ui/Button.jsx';
import Tag from '../components/ui/Tag.jsx';
import WeeklyChart from '../components/charts/WeeklyChart.jsx';
import MasteryBar from '../components/charts/MasteryBar.jsx';

const pct = (v) => (v === null ? '—' : `${Math.round(v * 100)}%`);

export default function Progress() {
  const { progress, content } = useProgress();
  const stats = useMemo(() => getStats(progress, content, Date.now()), [progress, content]);
  const sessions = progress.sessions.slice(0, 10);

  return (
    <div className="stack" style={{ gap: 20 }}>
      <PageHeader title="Progress" subtitle="All figures come from what you have actually done in RusStudy on this device." />
      <div className="grid grid-4">
        <StatCard icon={Layers} label="Words learned" value={stats.counts.learned} hint={`of ${stats.counts.total} · recalled correctly at least once`} />
        <StatCard icon={BookOpen} label="Lessons completed" value={`${stats.lessonsCompleted} / ${stats.lessonsTotal}`} hint={`${stats.categoriesCompleted} of ${stats.categories.length} categories complete`} />
        <StatCard icon={Target} label="Quiz accuracy" value={pct(stats.quizAccuracy)} hint={stats.quizAnswers ? `${stats.quizAnswers} answers` : 'No quiz answers yet'} />
        <StatCard icon={Flame} label="Daily streak" value={`${stats.streak.current} ${stats.streak.current === 1 ? 'day' : 'days'}`} hint={`Best streak: ${stats.streak.best} ${stats.streak.best === 1 ? 'day' : 'days'}`} />
        <StatCard icon={Clock} label="Total study time" value={`${stats.totalMinutes} min`} hint={`${stats.todayMinutes} min today`} />
        <StatCard icon={Timer} label="Sessions completed" value={stats.sessionsCompleted} hint="Five-minute sessions" />
        <StatCard icon={Headphones} label="Listening accuracy" value={pct(stats.listeningAccuracy)} hint={stats.listeningAnswers ? `${stats.listeningAnswers} answers` : 'No listening answers yet'} />
        <StatCard icon={Trophy} label="Words mastered" value={stats.counts.mastered} hint="Recalled on spaced reviews over about two weeks" />
      </div>

      <div className="grid grid-2">
        <Card title="Weekly activity">
          <WeeklyChart week={stats.week} goalMinutes={stats.goalMinutes} />
        </Card>
        <Card title="Vocabulary mastery">
          <MasteryBar counts={stats.counts} />
          <p className="small muted" style={{ marginTop: 14 }}>
            A word counts as <strong>learning</strong> once you recall it correctly, and as <strong>mastered</strong> only after
            several successful reviews spaced over days. Viewing a card never counts. {stats.counts.due > 0 && <>You have <strong>{stats.counts.due}</strong> words due for review now.</>}
          </p>
          {stats.counts.revision > 0 && (
            <div style={{ marginTop: 10 }}><Button size="sm" variant="soft" to="/vocabulary?status=revision">Revise {stats.counts.revision} difficult words</Button></div>
          )}
        </Card>
      </div>

      <Card title="Categories">
        <div className="grid grid-2">
          {stats.categories.map((c) => (
            <div key={c.id} className="stack-sm">
              <div className="row">
                <strong className="small">{c.title}</strong>
                <span className="spacer" />
                {c.complete ? <Tag tone="green">Complete</Tag> : <span className="tiny muted">{c.lessonsDone}/{c.lessonsTotal} lessons</span>}
              </div>
              <ProgressBar value={c.learned / c.total} label={`${c.title}: words learned`} tone={c.complete ? 'green' : ''} />
              <span className="tiny muted">{c.learned} of {c.total} words learned · {c.mastered} mastered</span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Alphabet, grammar, verbs and reading">
        <div className="grid grid-2">
          {foundationStats(progress, content).map((f) => (
            <div key={f.id} className="stack-sm">
              <div className="row">
                <strong className="small">{f.title}</strong>
                <span className="spacer" />
                {f.done === f.total ? <Tag tone="green">Complete</Tag> : <span className="tiny muted">{f.done}/{f.total} {f.unit}</span>}
              </div>
              <ProgressBar value={f.done / f.total} label={`${f.title} completion`} tone={f.done === f.total ? 'green' : ''} />
              <span className="tiny muted">{f.detail}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Session history">
        {sessions.length === 0 ? (
          <EmptyState icon={Timer} title="No sessions yet" action={<Button to="/session" icon={Timer}>Start your first session</Button>}>
            Completed five-minute sessions will be listed here.
          </EmptyState>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Date</th><th>Duration</th><th>Quiz</th><th>New words</th><th>Reviewed</th></tr></thead>
              <tbody>
                {sessions.map((s) => (
                  <tr key={s.id}>
                    <td>{new Date(s.endedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</td>
                    <td>{formatDuration(s.durationSeconds)}</td>
                    <td>{s.score}/{s.total}</td>
                    <td>{s.newWords}</td>
                    <td>{s.reviewed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
