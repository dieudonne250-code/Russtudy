import { Link } from 'react-router-dom';
import { Clock, Layers, CircleCheck, Play, RotateCcw } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { isLessonComplete, nextRecommendedLesson, foundationStats } from '../lib/progress.js';
import { CaseSensitive, Shapes, PencilLine, BookOpenText, ArrowRight } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import Tag from '../components/ui/Tag.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import CategoryIcon from '../components/ui/CategoryIcon.jsx';

const FOUNDATION_ICONS = { alphabet: CaseSensitive, grammar: Shapes, verbs: PencilLine, reading: BookOpenText };

export default function Learn() {
  const { progress, content, index } = useProgress();
  const recommended = nextRecommendedLesson(progress, content);
  return (
    <div>
      <PageHeader title="Learn" subtitle="Six practical travel categories. Each lesson has flashcards and a five-question quiz; score 3/5 or better to complete it." />
      <Card title="Language foundations" className="stack-sm" style={{ marginBottom: 16 }}>
        <p className="small muted" style={{ marginTop: -8 }}>Short lessons that work well as a five-minute daily session.</p>
        <div className="grid grid-4">
          {foundationStats(progress, content).map((f) => {
            const Icon = FOUNDATION_ICONS[f.id];
            return (
              <Link key={f.id} to={f.to} className="foundation-card card-hover">
                <span className="category-icon"><Icon size={20} aria-hidden="true" /></span>
                <span className="strong">{f.title}</span>
                <span className="tiny muted">{f.detail}</span>
                <ProgressBar value={f.done / f.total} label={`${f.title} completion`} tone="green" />
                <span className="tiny muted">{f.done}/{f.total} {f.unit} <ArrowRight size={12} style={{ verticalAlign: -2 }} /></span>
              </Link>
            );
          })}
        </div>
      </Card>
      <div className="grid grid-2">
        {content.categories.map((cat) => {
          const lessons = cat.lessonIds.map((id) => index.lessonsById.get(id));
          const done = lessons.filter((l) => isLessonComplete(progress, l.id)).length;
          return (
            <Card key={cat.id} className="card-hover">
              <div className="category-head">
                <div className="category-icon"><CategoryIcon name={cat.icon} /></div>
                <div style={{ flex: 1 }}>
                  <h2>{cat.title}</h2>
                  <p className="small muted">{cat.description}</p>
                </div>
              </div>
              <div className="row" style={{ marginBottom: 6 }}>
                <span className="small muted">{done} of {lessons.length} lessons completed</span>
              </div>
              <ProgressBar value={done / lessons.length} label={`${cat.title} completion`} tone="green" />
              <div style={{ marginTop: 10 }}>
                {lessons.map((lesson) => {
                  const result = progress.lessons[lesson.id];
                  const complete = isLessonComplete(progress, lesson.id);
                  return (
                    <div className="lesson-row" key={lesson.id}>
                      <span className={`lesson-num ${complete ? 'done' : ''}`} aria-hidden="true">{complete ? <CircleCheck size={16} /> : lesson.order}</span>
                      <div style={{ minWidth: 0 }}>
                        <div className="row-wrap">
                          <h3>{lesson.title}</h3>
                          {recommended?.id === lesson.id && <Tag tone="blue">Recommended</Tag>}
                        </div>
                        <div className="lesson-meta">
                          <span>{lesson.difficultyLabel}</span>
                          <span><Clock size={13} /> ~{lesson.estimatedMinutes} min</span>
                          <span><Layers size={13} /> {lesson.wordIds.length} words</span>
                          <span>{complete ? <Tag tone="green">Completed · best {result.bestScore}/{result.total}</Tag> : result ? <Tag tone="amber">Tried · best {result.bestScore}/{result.total}</Tag> : <Tag>Not started</Tag>}</span>
                        </div>
                      </div>
                      <Button size="sm" variant={complete ? 'secondary' : 'primary'} icon={complete ? RotateCcw : Play} to={`/learn/${lesson.id}`}>
                        {complete ? 'Practise' : 'Start lesson'}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
