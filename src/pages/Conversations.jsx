import { MessagesSquare, Play, RotateCcw } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import Tag from '../components/ui/Tag.jsx';
import CategoryIcon from '../components/ui/CategoryIcon.jsx';

export default function Conversations() {
  const { progress, content, index } = useProgress();
  return (
    <div>
      <PageHeader title="Conversations" subtitle="Practise real travel situations. Read or listen to each line, then choose what you would say: every choice explains why it works or doesn’t." />
      <div className="grid grid-3">
        {content.conversations.map((c) => {
          const result = progress.conversations[c.id];
          const turns = c.steps.filter((s) => s.speaker === 'you').length;
          const cat = index.categoriesById.get(c.category);
          return (
            <Card key={c.id} className="card-hover stack-sm">
              <div className="row">
                <div className="category-icon"><CategoryIcon name={cat.icon} /></div>
                <div className="spacer" />
                {result ? <Tag tone="green">Best {result.bestScore}/{result.total}</Tag> : <Tag>Not started</Tag>}
              </div>
              <h3>{c.title}</h3>
              <p className="small muted" style={{ flex: 1 }}>{c.scenario}</p>
              <div className="lesson-meta"><span><MessagesSquare size={13} /> {turns} replies</span><span>{c.level === 1 ? 'Beginner' : 'Elementary'}</span></div>
              <Button variant={result ? 'secondary' : 'primary'} icon={result ? RotateCcw : Play} to={`/conversations/${c.id}`} block>
                {result ? 'Practise again' : 'Start conversation'}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
