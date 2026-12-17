import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, ListChecks, ArrowRight } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { buildGrammarQuiz } from '../lib/exercises.js';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import Tag from '../components/ui/Tag.jsx';
import DataTable from '../components/ui/DataTable.jsx';
import TatoebaSentence from '../components/learning/TatoebaSentence.jsx';
import SpeechNotice from '../components/learning/SpeechNotice.jsx';
import ExerciseRunner from '../components/learning/ExerciseRunner.jsx';
import NotFound from './NotFound.jsx';

export default function GrammarLesson() {
  const { lessonId } = useParams();
  const { progress, content } = useProgress();
  const lessons = content.grammar.lessons;
  const lesson = lessons.find((l) => l.id === lessonId);
  const [step, setStep] = useState('learn');
  const [round, setRound] = useState(0);
  const questions = useMemo(() => (lesson ? buildGrammarQuiz(lesson) : []), [lesson, round]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!lesson) return <NotFound />;
  const key = `grammar:${lesson.id}`;
  const next = lessons[lessons.indexOf(lesson) + 1];

  return (
    <div className="study">
      <Link to="/grammar" className="btn btn-ghost btn-sm" style={{ marginBottom: 12, paddingLeft: 4 }}><ArrowLeft size={16} /> All grammar lessons</Link>
      <div className="row-wrap" style={{ marginBottom: 4 }}>
        <Tag tone="blue">Grammar · {lesson.level}</Tag>
        <Tag>~{lesson.estimatedMinutes} min</Tag>
        {progress.practice[key]?.completedAt && <Tag tone="green">Completed</Tag>}
      </div>
      <h1>{lesson.title}</h1>
      <p className="ru muted">{lesson.titleRu}</p>
      <p className="muted" style={{ marginBottom: 16 }}>{lesson.summary}</p>

      <div className="segmented" role="tablist" aria-label="Lesson steps" style={{ marginBottom: 18 }}>
        <button type="button" role="tab" aria-selected={step === 'learn'} className={step === 'learn' ? 'active' : ''} onClick={() => setStep('learn')}><BookOpen size={14} style={{ verticalAlign: -2 }} /> 1. Learn</button>
        <button type="button" role="tab" aria-selected={step === 'practice'} className={step === 'practice' ? 'active' : ''} onClick={() => { setRound((r) => r + 1); setStep('practice'); }}><ListChecks size={14} style={{ verticalAlign: -2 }} /> 2. Practice</button>
      </div>

      {step === 'learn' && (
        <div className="stack">
          <SpeechNotice />
          {lesson.sections.map((section) => (
            <Card key={section.heading} className="stack-sm">
              <h2>{section.heading}</h2>
              {section.body.map((p) => <p key={p}>{p}</p>)}
              {section.table && <DataTable table={section.table} />}
              {section.examples?.length > 0 && (
                <div className="stack-sm" style={{ marginTop: 6 }}>
                  <div className="small strong muted">Examples</div>
                  {section.examples.map((id) => <TatoebaSentence key={id} id={id} />)}
                </div>
              )}
            </Card>
          ))}
          <Button icon={ListChecks} onClick={() => { setRound((r) => r + 1); setStep('practice'); }} block>Practise this lesson</Button>
        </div>
      )}

      {step === 'practice' && (
        <div className="stack">
          <ExerciseRunner key={round} questions={questions} practiceKey={key} onRestart={() => setRound((r) => r + 1)} />
          {next && <Button variant="secondary" iconRight={ArrowRight} to={`/grammar/${next.id}`} onClick={() => setStep('learn')}>Next: {next.title}</Button>}
        </div>
      )}
    </div>
  );
}
