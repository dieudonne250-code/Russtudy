import { Clock, CircleCheck, Play, RotateCcw, ListChecks } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { isPracticeComplete } from '../lib/progress.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import Tag from '../components/ui/Tag.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import DataTable from '../components/ui/DataTable.jsx';

const GROUPS = [
  { title: 'Foundations', ids: ['sentences', 'nouns', 'pronouns', 'adjectives', 'prepositions'] },
  { title: 'The six cases', ids: ['case-nom', 'case-gen', 'case-dat', 'case-acc', 'case-ins', 'case-pre'] },
];

export default function Grammar() {
  const { progress, content } = useProgress();
  const lessons = content.grammar.lessons;
  const byId = new Map(lessons.map((l) => [l.id, l]));
  const done = lessons.filter((l) => isPracticeComplete(progress, `grammar:${l.id}`)).length;
  return (
    <div>
      <PageHeader title="Grammar" subtitle="Short lessons with real example sentences and a quick exercise. Score 60% or more to complete a lesson." />
      <div className="stack">
        <Card>
          <div className="row" style={{ marginBottom: 6 }}><span className="small strong">{done} of {lessons.length} lessons completed</span></div>
          <ProgressBar value={done / lessons.length} tone="green" label="Grammar completion" />
        </Card>
        <div className="grid grid-2">
          {GROUPS.map((group) => (
            <Card key={group.title} title={group.title}>
              {group.ids.map((id) => byId.get(id)).map((lesson) => {
                const result = progress.practice[`grammar:${lesson.id}`];
                const complete = isPracticeComplete(progress, `grammar:${lesson.id}`);
                return (
                  <div className="lesson-row" key={lesson.id}>
                    <span className={`lesson-num ${complete ? 'done' : ''}`} aria-hidden="true">{complete ? <CircleCheck size={16} /> : lesson.level}</span>
                    <div style={{ minWidth: 0 }}>
                      <h3>{lesson.title}</h3>
                      <div className="small muted ru">{lesson.titleRu}</div>
                      <div className="lesson-meta">
                        <span><Clock size={13} /> ~{lesson.estimatedMinutes} min</span>
                        <span><ListChecks size={13} /> {lesson.exercises.length} questions</span>
                        <span>{complete ? <Tag tone="green">Completed · best {result.bestScore}/{result.total}</Tag> : result ? <Tag tone="amber">Tried · best {result.bestScore}/{result.total}</Tag> : <Tag>Not started</Tag>}</span>
                      </div>
                    </div>
                    <Button size="sm" variant={complete ? 'secondary' : 'primary'} icon={complete ? RotateCcw : Play} to={`/grammar/${lesson.id}`}>{complete ? 'Review' : 'Start'}</Button>
                  </div>
                );
              })}
            </Card>
          ))}
        </div>
        <Card title="The six cases at a glance">
          <DataTable table={{ head: ['Case', 'Russian name', 'Questions', 'Main use'], rows: content.grammar.cases.map((c) => [c.name, c.ru, c.questions, c.short]) }} />
        </Card>
      </div>
    </div>
  );
}
