import { useMemo } from 'react';
import { Timer, Flame, Target, Layers, Gauge, ArrowRight, BookOpen, MessagesSquare, Sparkles, RotateCcw, Clock } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { getStats, nextRecommendedLesson } from '../lib/progress.js';
import { loadActiveSession } from '../services/progressRepository.js';
import { elapsedSeconds, SESSION_SECONDS } from '../lib/session.js';
import { recentActivity, timeAgo } from '../lib/activity.js';
import { formatDuration } from '../lib/dates.js';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import StatCard from '../components/ui/StatCard.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Tag from '../components/ui/Tag.jsx';
import CategoryIcon from '../components/ui/CategoryIcon.jsx';
import WeeklyChart from '../components/charts/WeeklyChart.jsx';

function greeting(hour) {
  if (hour >= 5 && hour < 12) return { ru: 'Доброе утро', en: 'Good morning' };
  if (hour >= 12 && hour < 18) return { ru: 'Добрый день', en: 'Good afternoon' };
  if (hour >= 18 && hour < 23) return { ru: 'Добрый вечер', en: 'Good evening' };
  return { ru: 'Здравствуйте', en: 'Hello' };
}

const ACTIVITY_ICONS = { session: Timer, lesson: BookOpen, conversation: MessagesSquare };

export default function Dashboard() {
  const { progress, content, index } = useProgress();
  const now = Date.now();
  const stats = useMemo(() => getStats(progress, content, now), [progress, content]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = nextRecommendedLesson(progress, content);
  const active = loadActiveSession();
  const activeLeft = active && !active.committed ? SESSION_SECONDS - elapsedSeconds(active, now) : null;
  const recent = recentActivity(progress, index);
  const hello = greeting(new Date(now).getHours());
  const name = progress.profile.name.trim();

  return (
    <div className="stack" style={{ gap: 20 }}>
      <header className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1><span className="ru">{hello.ru}</span>{name ? `, ${name}` : ''}!</h1>
          <p>{hello.en}. {stats.sessionsCompleted === 0 ? 'Start with a five-minute session: it picks your first words for you.' : 'Ready for today’s five minutes of Russian?'}</p>
        </div>
      </header>

      <section className="hero" aria-label="Five-minute learning session">
        <div>
          <Tag tone="blue"><Timer size={12} /> Five-minute session</Tag>
          <h2 style={{ marginTop: 10 }}>{activeLeft !== null ? 'You have a session in progress' : 'Learn practical Russian in one short break'}</h2>
          <p>{activeLeft !== null
            ? `Pick up where you left off: ${activeLeft > 0 ? `${formatDuration(activeLeft)} left` : 'time is up, finish the last steps'}.`
            : 'Review what you know, learn five new expressions, listen, then take a quick quiz.'}</p>
          <div className="hero-steps">
            <span>30 s review</span><span>2 min new words</span><span>1 min listening</span><span>1 min quiz</span><span>30 s results</span>
          </div>
          <div className="row-wrap" style={{ marginTop: 18 }}>
            <Button variant="light" size="lg" icon={Timer} to="/session">{activeLeft !== null ? 'Resume session' : 'Start 5-minute session'}</Button>
            {stats.counts.due > 0 && <Button variant="ghost" icon={RotateCcw} to="/vocabulary?status=due" style={{ color: 'var(--blue-100)' }}>{stats.counts.due} words due for review</Button>}
          </div>
        </div>
        <div className="hero-timer" aria-hidden="true"><div><strong>5:00</strong>minutes</div></div>
      </section>

      <div className="grid grid-4">
        <StatCard icon={Gauge} label="Your level" value={stats.level.name} hint={stats.level.next ? `${stats.level.toNext} words to ${stats.level.next}` : 'Top level reached'} />
        <Card className="stat">
          <div className="stat-icon"><Target size={20} /></div>
          <div style={{ flex: 1 }}>
            <div className="stat-label">Daily goal</div>
            <div className="stat-value">{stats.todayMinutes} <span className="small muted">/ {stats.goalMinutes} min</span></div>
            <ProgressBar value={stats.goalProgress} label="Daily goal progress" tone={stats.goalProgress >= 1 ? 'green' : ''} className="mt" />
            <div className="stat-hint">{stats.goalProgress >= 1 ? 'Goal reached today. Отлично!' : 'Minutes studied today'}</div>
          </div>
        </Card>
        <StatCard icon={Flame} label="Learning streak" value={`${stats.streak.current} ${stats.streak.current === 1 ? 'day' : 'days'}`} hint={stats.streak.activeToday ? 'You studied today' : stats.streak.current > 0 ? 'Study today to keep it going' : `Best: ${stats.streak.best} days`} />
        <StatCard icon={Layers} label="Words learned" value={`${stats.counts.learned} / ${stats.counts.total}`} hint={`Recalled correctly at least once · ${stats.counts.mastered} mastered`} />
      </div>

      <div className="grid grid-main">
        <div className="stack">
          <Card title="Weekly progress" action={<Button variant="ghost" size="sm" to="/progress" iconRight={ArrowRight}>Details</Button>}>
            <WeeklyChart week={stats.week} goalMinutes={stats.goalMinutes} />
          </Card>
          <Card title="Recommended next lesson">
            {next ? (
              <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div className="category-icon"><CategoryIcon name={index.categoriesById.get(next.category).icon} /></div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div className="small muted">{index.categoriesById.get(next.category).title} · Lesson {next.order}</div>
                  <h3>{next.title}</h3>
                  <p className="small muted">{next.description}</p>
                  <div className="lesson-meta"><span><Clock size={13} /> ~{next.estimatedMinutes} min</span><span>{next.wordIds.length} words</span><span>{next.difficultyLabel}</span></div>
                </div>
                <Button icon={BookOpen} to={`/learn/${next.id}`}>Continue learning</Button>
              </div>
            ) : (
              <EmptyState icon={Sparkles} title="All lessons completed">Keep your vocabulary fresh with daily sessions and reviews.</EmptyState>
            )}
          </Card>
        </div>
        <Card title="Recent activity">
          {recent.length === 0 ? (
            <EmptyState icon={Sparkles} title="No activity yet">Your sessions, lessons and conversations will appear here.</EmptyState>
          ) : (
            <ul className="activity-list">
              {recent.map((item) => {
                const Icon = ACTIVITY_ICONS[item.type];
                return (
                  <li key={`${item.type}-${item.at}`}>
                    <span className="activity-dot"><Icon size={16} /></span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="strong small">{item.title}</div>
                      <div className="tiny muted">{item.detail}</div>
                    </div>
                    <span className="tiny muted">{timeAgo(item.at, now)}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
