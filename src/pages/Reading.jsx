import { Clock, CircleCheck, Play, RotateCcw, MousePointerClick } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { isPracticeComplete } from '../lib/progress.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import Tag from '../components/ui/Tag.jsx';
import Notice from '../components/ui/Notice.jsx';

export default function Reading() {
  const { progress, content } = useProgress();
  const { levels, passages } = content.reading;
  return (
    <div>
      <PageHeader title="Reading practice" subtitle="Short texts at A1, A2 and B1. Tap any word to see its meaning and grammar, show the translation when you need it, then check your understanding." />
      <div className="stack">
        <Notice>The texts are themed sets of real sentences from Tatoeba, quoted exactly and credited sentence by sentence.</Notice>
        {levels.map((level) => (
          <Card key={level.id} title={level.label}>
            <p className="small muted" style={{ marginTop: -6 }}>{level.description}</p>
            {passages.filter((p) => p.level === level.id).map((p) => {
              const key = `reading:${p.id}`;
              const result = progress.practice[key];
              const complete = isPracticeComplete(progress, key);
              const looked = Object.keys(progress.readingWords[p.id] || {}).length;
              return (
                <div className="lesson-row" key={p.id}>
                  <span className={`lesson-num ${complete ? 'done' : ''}`} aria-hidden="true">{complete ? <CircleCheck size={16} /> : p.level}</span>
                  <div style={{ minWidth: 0 }}>
                    <h3>{p.title} <span className="ru muted small">· {p.titleRu}</span></h3>
                    <div className="small muted">{p.intro}</div>
                    <div className="lesson-meta">
                      <span><Clock size={13} /> ~{p.estimatedMinutes} min</span>
                      <span>{p.sentenceIds.length} sentences</span>
                      {looked > 0 && <span><MousePointerClick size={13} /> {looked} words looked up</span>}
                      <span>{complete ? <Tag tone="green">Completed · best {result.bestScore}/{result.total}</Tag> : result ? <Tag tone="amber">Tried · best {result.bestScore}/{result.total}</Tag> : <Tag>Not started</Tag>}</span>
                    </div>
                  </div>
                  <Button size="sm" variant={complete ? 'secondary' : 'primary'} icon={complete ? RotateCcw : Play} to={`/reading/${p.id}`}>{complete ? 'Read again' : 'Read'}</Button>
                </div>
              );
            })}
          </Card>
        ))}
      </div>
    </div>
  );
}
