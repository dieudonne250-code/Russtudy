import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, ListChecks, BookOpen, ExternalLink, X } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { tokenize, glossFor } from '../content/ru/reading.js';
import { buildReadingQuiz } from '../lib/exercises.js';
import { stripStress, transliterate } from '../lib/transliterate.js';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import Tag from '../components/ui/Tag.jsx';
import SpeakButton from '../components/learning/SpeakButton.jsx';
import SpeechNotice from '../components/learning/SpeechNotice.jsx';
import ExerciseRunner from '../components/learning/ExerciseRunner.jsx';
import { TatoebaCredit } from '../components/learning/TatoebaSentence.jsx';
import NotFound from './NotFound.jsx';

function wiktionaryLink(lemma) {
  return `https://en.wiktionary.org/wiki/${encodeURIComponent(stripStress(lemma))}#Russian`;
}

function WordPanel({ selection, onClose }) {
  const gloss = glossFor(selection.key, selection.sentenceId);
  return (
    <Card className="word-panel stack-sm" role="region" aria-label="Word details" aria-live="polite">
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="prompt-word ru" style={{ fontSize: '1.6rem' }}>{selection.text}</div>
          <div className="small muted">{transliterate(selection.text)}</div>
        </div>
        <SpeakButton text={selection.text} label={`Play ${selection.text}`} />
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close word details"><X size={18} /></button>
      </div>
      {gloss ? (
        <>
          <div><span className="strong">“{gloss.en}”</span> <Tag>{gloss.pos}</Tag></div>
          <div className="small"><span className="muted">Dictionary form: </span><span className="ru strong">{gloss.lemma}</span></div>
          <div className="small"><span className="muted">Grammar: </span>{gloss.form}</div>
          <a className="small" href={wiktionaryLink(gloss.lemma)} target="_blank" rel="noreferrer">Look up {stripStress(gloss.lemma)} on Wiktionary <ExternalLink size={12} /></a>
        </>
      ) : <p className="small muted">This is a name or a word without a note yet.</p>}
    </Card>
  );
}

export default function ReadingPassage() {
  const { passageId } = useParams();
  const { content, progress, actions } = useProgress();
  const passage = content.reading.passages.find((p) => p.id === passageId);
  const [showEnglish, setShowEnglish] = useState(false);
  const [selection, setSelection] = useState(null);
  const [step, setStep] = useState('read');
  const [round, setRound] = useState(0);
  const questions = useMemo(() => (passage ? buildReadingQuiz(passage) : []), [passage, round]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!passage) return <NotFound />;
  const looked = progress.readingWords[passage.id] || {};
  const sentences = passage.sentenceIds.map((id) => content.sentencesById.get(id));
  const showTranslit = progress.settings.showTransliteration;

  function pick(sentenceId, token) {
    setSelection({ sentenceId, key: token.key, text: token.text });
    actions.lookupReadingWord(passage.id, token.key);
  }

  return (
    <div className="study">
      <Link to="/reading" className="btn btn-ghost btn-sm" style={{ marginBottom: 12, paddingLeft: 4 }}><ArrowLeft size={16} /> All texts</Link>
      <div className="row-wrap" style={{ marginBottom: 4 }}>
        <Tag tone="blue">Reading · {passage.level}</Tag>
        <Tag>~{passage.estimatedMinutes} min</Tag>
        {progress.practice[`reading:${passage.id}`]?.completedAt && <Tag tone="green">Completed</Tag>}
      </div>
      <h1>{passage.title}</h1>
      <p className="ru muted">{passage.titleRu}</p>
      <p className="muted" style={{ marginBottom: 16 }}>{passage.intro}</p>

      <div className="segmented" role="tablist" aria-label="Reading steps" style={{ marginBottom: 18 }}>
        <button type="button" role="tab" aria-selected={step === 'read'} className={step === 'read' ? 'active' : ''} onClick={() => setStep('read')}><BookOpen size={14} style={{ verticalAlign: -2 }} /> 1. Read</button>
        <button type="button" role="tab" aria-selected={step === 'quiz'} className={step === 'quiz' ? 'active' : ''} onClick={() => { setRound((r) => r + 1); setStep('quiz'); }}><ListChecks size={14} style={{ verticalAlign: -2 }} /> 2. Comprehension</button>
      </div>

      {step === 'read' && (
        <div className="stack">
          <SpeechNotice />
          <div className="row-wrap">
            <span className="small muted">Tap a word to see what it means and why it has this form.</span>
            <span className="spacer" />
            <Button variant="ghost" size="sm" icon={showEnglish ? EyeOff : Eye} onClick={() => setShowEnglish((v) => !v)}>{showEnglish ? 'Hide translation' : 'Show translation'}</Button>
          </div>
          <Card className="reading-text">
            {sentences.map((s) => (
              <div key={s.id} className="reading-sentence">
                <div className="row" style={{ alignItems: 'flex-start', gap: 8 }}>
                  <p className="ru reading-ru" style={{ flex: 1 }}>
                    {tokenize(s.ru).map((t, i) => (t.word ? (
                      <button key={i} type="button" className={`rword ${selection?.sentenceId === s.id && selection?.key === t.key ? 'active' : ''} ${looked[t.key] ? 'seen' : ''}`} onClick={() => pick(s.id, t)}>{t.text}</button>
                    ) : <span key={i}>{t.text}</span>))}
                  </p>
                  <SpeakButton text={s.ru} size={15} label="Play this sentence" />
                </div>
                {showTranslit && <div className="small muted">{transliterate(s.ru)}</div>}
                {showEnglish && <div className="small">{s.en}</div>}
                {selection?.sentenceId === s.id && <WordPanel selection={selection} onClose={() => setSelection(null)} />}
                <TatoebaCredit s={s} />
              </div>
            ))}
          </Card>
          <Card title="Key vocabulary" className="stack-sm">
            {passage.vocab.map((key) => {
              const gl = glossFor(key);
              return (
                <div key={key} className="vocab-line">
                  <span className="ru strong">{key}</span>
                  <span className="muted small"> ← <span className="ru">{gl.lemma}</span></span>
                  <div className="small">“{gl.en}” · {gl.form}</div>
                </div>
              );
            })}
          </Card>
          <Button icon={ListChecks} onClick={() => { setRound((r) => r + 1); setStep('quiz'); }} block>Check your understanding</Button>
          <p className="tiny muted">Word notes written for RusStudy; dictionary forms checked against Wiktionary (CC BY-SA 4.0).</p>
        </div>
      )}

      {step === 'quiz' && (
        <ExerciseRunner key={round} questions={questions} practiceKey={`reading:${passage.id}`} onRestart={() => setRound((r) => r + 1)} />
      )}
    </div>
  );
}
