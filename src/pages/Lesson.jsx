import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Layers, ListChecks, Trophy, RotateCcw, ArrowRight, BookOpen } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { useSpeech } from '../hooks/useSpeech.js';
import { buildQuiz } from '../lib/quiz.js';
import { LESSON_PASS_RATIO, nextRecommendedLesson } from '../lib/progress.js';
import FlashcardDeck from '../components/learning/FlashcardDeck.jsx';
import QuizRunner from '../components/learning/QuizRunner.jsx';
import SpeechNotice from '../components/learning/SpeechNotice.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import Tag from '../components/ui/Tag.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import NotFound from './NotFound.jsx';

export default function Lesson() {
  const { lessonId } = useParams();
  const { progress, content, index, actions } = useProgress();
  const { supported, hasRussianVoice } = useSpeech();
  const lesson = index.lessonsById.get(lessonId);
  const [step, setStep] = useState('cards');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [attempt, setAttempt] = useState(0);
  const startedAt = useRef(Date.now());
  const savedResult = useRef(false);

  const words = useMemo(() => (lesson ? lesson.wordIds.map((id) => index.wordsById.get(id)) : []), [lesson, index]);

  useEffect(() => {
    if (lesson) actions.introduce(lesson.wordIds);
    setStep('cards');
    setAnswers({});
    startedAt.current = Date.now();
  }, [lessonId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!lesson) return <NotFound />;
  const category = index.categoriesById.get(lesson.category);

  function startQuiz() {
    setQuestions(buildQuiz(words, content.vocabulary, { count: 5, allowAudio: supported && hasRussianVoice }));
    setAnswers({});
    setAttempt((a) => a + 1);
    savedResult.current = false;
    setStep('quiz');
  }

  function choose(qIndex, optionIndex, correct, q) {
    setAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
    actions.answer({ wordId: q.wordId, correct, kind: 'quiz' });
  }

  const score = questions.filter((q, i) => answers[i] === q.correctIndex).length;

  function finishQuiz() {
    if (!savedResult.current) {
      savedResult.current = true;
      actions.completeLesson(lesson.id, { score, total: questions.length, seconds: (Date.now() - startedAt.current) / 1000 });
      startedAt.current = Date.now();
    }
    setStep('result');
  }

  const passed = questions.length > 0 && score / questions.length >= LESSON_PASS_RATIO;
  const siblings = category.lessonIds;
  const nextInCategory = siblings[siblings.indexOf(lesson.id) + 1];
  const nextLesson = nextInCategory ? index.lessonsById.get(nextInCategory) : nextRecommendedLesson(progress, content);

  return (
    <div className="study">
      <Link to="/learn" className="btn btn-ghost btn-sm" style={{ marginBottom: 12, paddingLeft: 4 }}><ArrowLeft size={16} /> All lessons</Link>
      <div className="row-wrap" style={{ marginBottom: 4 }}>
        <Tag tone="blue">{category.title}</Tag>
        <Tag>{lesson.difficultyLabel}</Tag>
        {progress.lessons[lesson.id]?.completedAt && <Tag tone="green">Completed</Tag>}
      </div>
      <h1>{lesson.title}</h1>
      <p className="muted" style={{ marginBottom: 16 }}>{lesson.description}</p>

      <div className="segmented" role="tablist" aria-label="Lesson steps" style={{ marginBottom: 18 }}>
        <button type="button" role="tab" aria-selected={step === 'cards'} className={step === 'cards' ? 'active' : ''} onClick={() => setStep('cards')}>
          <Layers size={14} style={{ verticalAlign: -2 }} /> 1. Flashcards
        </button>
        <button type="button" role="tab" aria-selected={step !== 'cards'} className={step !== 'cards' ? 'active' : ''} onClick={startQuiz}>
          <ListChecks size={14} style={{ verticalAlign: -2 }} /> 2. Quiz
        </button>
      </div>

      {step === 'cards' && (
        <div className="stack">
          <SpeechNotice />
          {words.length === 0 ? (
            <EmptyState icon={BookOpen} title="This lesson has no words yet" />
          ) : (
            <FlashcardDeck words={words} onFinished={startQuiz} finishLabel="Continue to the quiz" />
          )}
          <Button variant="secondary" icon={ListChecks} onClick={startQuiz}>Skip to the quiz</Button>
        </div>
      )}

      {step === 'quiz' && questions.length > 0 && (
        <QuizRunner key={attempt} questions={questions} answers={answers} onChoose={choose} onFinish={finishQuiz} finishLabel="Finish lesson" />
      )}

      {step === 'result' && (
        <Card className="stack" style={{ textAlign: 'center', alignItems: 'center' }}>
          <div className="empty-icon" style={{ background: passed ? 'var(--green-50)' : 'var(--amber-50)', color: passed ? 'var(--green)' : 'var(--amber)' }}><Trophy size={26} /></div>
          <div className="result-score">{score}/{questions.length}</div>
          <h2>{passed ? 'Lesson completed. Молодец!' : 'Almost there'}</h2>
          <p className="muted">
            {passed
              ? 'Words you answered correctly move forward in your review schedule. Those you missed will come back sooner.'
              : `You need ${Math.ceil(LESSON_PASS_RATIO * questions.length)} correct answers to complete the lesson. Review the cards and try again.`}
          </p>
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <Button variant="secondary" icon={RotateCcw} onClick={() => setStep('cards')}>Review cards</Button>
            <Button variant={passed ? 'secondary' : 'primary'} icon={ListChecks} onClick={startQuiz}>Retake quiz</Button>
            {passed && nextLesson && nextLesson.id !== lesson.id && (
              <Button iconRight={ArrowRight} to={`/learn/${nextLesson.id}`}>Next: {nextLesson.title}</Button>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
