import { useMemo, useState } from 'react';
import { Volume2, Eye, ListChecks, Info } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { useSpeech } from '../hooks/useSpeech.js';
import { buildAlphabetQuiz, ALPHABET_MODES } from '../lib/exercises.js';
import { stripStress, transliterate } from '../lib/transliterate.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Tag from '../components/ui/Tag.jsx';
import Button from '../components/ui/Button.jsx';
import SpeakButton from '../components/learning/SpeakButton.jsx';
import SpeechNotice from '../components/learning/SpeechNotice.jsx';
import ExerciseRunner from '../components/learning/ExerciseRunner.jsx';

const FILTERS = [
  { id: 'all', label: 'All 33' },
  { id: 'vowel', label: 'Vowels' },
  { id: 'soft-vowel', label: 'Soft vowels' },
  { id: 'consonant', label: 'Consonants' },
  { id: 'sign', label: 'Signs' },
  { id: 'lookalike', label: 'False friends' },
];

function LetterDetail({ letter }) {
  const { content } = useProgress();
  const { supported, speak } = useSpeech();
  const word = stripStress(letter.example.stressed);
  return (
    <Card className="letter-detail stack-sm" aria-live="polite">
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="letter-big ru" aria-hidden="true">{letter.upper}{letter.lower}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="row-wrap">
            <h2 className="ru">{letter.upper} {letter.lower}</h2>
            <Tag tone="blue">{content.letterTypes[letter.type].label}</Tag>
            {letter.lookalike && <Tag tone="amber">Looks like {letter.lookalike}</Tag>}
          </div>
          <p className="small muted">Name: <span className="ru strong">{letter.name}</span> · Latin: <strong>{letter.translit}</strong> · IPA: [{letter.ipa}]</p>
          <p style={{ marginTop: 6 }}><strong>Sound:</strong> {letter.sound}</p>
        </div>
        <button type="button" className="icon-btn" onClick={() => speak(letter.name)} disabled={!supported} aria-label={`Play the letter name ${letter.name}`} title="Play the letter name">
          <Volume2 size={18} />
        </button>
      </div>
      {letter.tip && <div className="notice"><Info size={16} aria-hidden="true" /><div>{letter.tip}</div></div>}
      <div className="example-line">
        <div className="row" style={{ gap: 10 }}>
          <div style={{ flex: 1 }}>
            <div className="small muted">Example</div>
            <div className="ru strong" style={{ fontSize: '1.2rem' }}>{letter.example.stressed}</div>
            <div className="small muted">{transliterate(word)} · {letter.example.en}</div>
          </div>
          <SpeakButton text={word} label={`Play ${word}`} />
        </div>
      </div>
      <p className="tiny muted">Example word, stress and meaning checked against Wiktionary (CC BY-SA 4.0).</p>
    </Card>
  );
}

function LettersTab() {
  const { content } = useProgress();
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState('а');
  const letters = content.alphabet.filter((l) => (filter === 'all' ? true : filter === 'lookalike' ? l.lookalike : l.type === filter));
  const letter = content.alphabet.find((l) => l.id === selected) || content.alphabet[0];
  return (
    <div className="stack">
      <div className="chip-row" role="tablist" aria-label="Filter letters">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} className={`chip ${filter === f.id ? 'active' : ''}`} onClick={() => setFilter(f.id)}>{f.label}</button>
        ))}
      </div>
      {filter !== 'all' && filter !== 'lookalike' && <p className="small muted">{content.letterTypes[filter].description}</p>}
      {filter === 'lookalike' && <p className="small muted">These letters look like Latin letters but sound different. Learn them first to avoid reading mistakes.</p>}
      <div className="alphabet-layout">
        <div className="letter-grid" role="list">
          {letters.map((l) => (
            <button key={l.id} type="button" role="listitem" className={`letter-tile ${l.id === letter.id ? 'active' : ''} type-${l.type}`} onClick={() => setSelected(l.id)} aria-pressed={l.id === letter.id} aria-label={`${l.upper} ${l.lower}, ${l.sound}`}>
              <span className="ru letter-tile-main">{l.upper}{l.lower}</span>
              <span className="letter-tile-sub">{l.translit}</span>
            </button>
          ))}
        </div>
        <LetterDetail letter={letter} />
      </div>
    </div>
  );
}

function PracticeTab() {
  const { content, progress } = useProgress();
  const [mode, setMode] = useState('sound');
  const [round, setRound] = useState(0);
  const questions = useMemo(() => buildAlphabetQuiz(content.alphabet, mode, { count: mode === 'lookalike' ? 6 : 6 }), [content, mode, round]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="stack">
      <div className="segmented" role="tablist" aria-label="Exercise type">
        {Object.entries(ALPHABET_MODES).map(([id, label]) => {
          const best = progress.practice[`alphabet:${id}`];
          return (
            <button key={id} type="button" role="tab" aria-selected={mode === id} className={mode === id ? 'active' : ''} onClick={() => { setMode(id); setRound((r) => r + 1); }}>
              {label}{best ? ` · ${best.bestScore}/${best.total}` : ''}
            </button>
          );
        })}
      </div>
      <ExerciseRunner key={`${mode}-${round}`} questions={questions} practiceKey={`alphabet:${mode}`} onRestart={() => setRound((r) => r + 1)} />
    </div>
  );
}

export default function Alphabet() {
  const [tab, setTab] = useState('letters');
  return (
    <div>
      <PageHeader title="Russian alphabet" subtitle="All 33 letters with their sounds and a real example word. Tap a letter to hear it, then practise in short rounds." />
      <div className="stack">
        <SpeechNotice />
        <div className="segmented" role="tablist" aria-label="Alphabet sections">
          <button type="button" role="tab" aria-selected={tab === 'letters'} className={tab === 'letters' ? 'active' : ''} onClick={() => setTab('letters')}><Eye size={14} style={{ verticalAlign: -2 }} /> Letters</button>
          <button type="button" role="tab" aria-selected={tab === 'practice'} className={tab === 'practice' ? 'active' : ''} onClick={() => setTab('practice')}><ListChecks size={14} style={{ verticalAlign: -2 }} /> Practice</button>
        </div>
        {tab === 'letters' ? <LettersTab /> : <div className="study" style={{ margin: 0 }}><PracticeTab /></div>}
        {tab === 'letters' && <div><Button variant="secondary" icon={ListChecks} onClick={() => setTab('practice')}>Practise the alphabet</Button></div>}
      </div>
    </div>
  );
}
