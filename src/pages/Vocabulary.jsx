import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Layers, List, SearchX } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { cardStatus, isDue, needsRevision } from '../lib/srs.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Modal from '../components/ui/Modal.jsx';
import Button from '../components/ui/Button.jsx';
import FlashcardDeck from '../components/learning/FlashcardDeck.jsx';
import WordDetail from '../components/learning/WordDetail.jsx';
import SpeakButton from '../components/learning/SpeakButton.jsx';
import StatusTag from '../components/learning/StatusTag.jsx';
import SpeechNotice from '../components/learning/SpeechNotice.jsx';

const STATUS_FILTERS = [
  { id: 'all', label: 'All words' },
  { id: 'due', label: 'Due for review' },
  { id: 'revision', label: 'Needs revision' },
  { id: 'new', label: 'Not learned yet' },
  { id: 'learning', label: 'Learning' },
  { id: 'mastered', label: 'Mastered' },
];

function normalize(text) {
  return text.toLowerCase().replace(/́/g, '').replace(/ё/g, 'е').replace(/[’'`]/g, '').trim();
}

export default function Vocabulary() {
  const { progress, content } = useProgress();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('cards');
  const [selected, setSelected] = useState(null);
  const category = params.get('category') || 'all';
  const status = STATUS_FILTERS.some((f) => f.id === params.get('status')) ? params.get('status') : 'all';

  function setParam(key, value) {
    const next = new URLSearchParams(params);
    if (value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  }

  const filtered = useMemo(() => {
    const q = normalize(query);
    const now = Date.now();
    return content.vocabulary.filter((w) => {
      if (category !== 'all' && w.category !== category) return false;
      const card = progress.words[w.id];
      const st = cardStatus(card);
      if (status === 'due' && !isDue(card, now)) return false;
      if (status === 'revision' && !needsRevision(card)) return false;
      if (status === 'new' && !(st === 'new' || st === 'introduced')) return false;
      if ((status === 'learning' || status === 'mastered') && st !== status) return false;
      if (!q) return true;
      return normalize(w.ru).includes(q) || w.translit.toLowerCase().includes(q) || w.en.toLowerCase().includes(q);
    });
    // Progress changes while grading cards; keep the deck stable unless filters change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [content, query, category, status]);

  const deckKey = `${query}|${category}|${status}`;

  return (
    <div>
      <PageHeader title="Vocabulary" subtitle={`${content.vocabulary.length} travel words and expressions. Flip cards, listen, and grade yourself honestly: words you struggle with come back more often.`}>
        <div className="segmented" role="tablist" aria-label="View mode">
          <button type="button" role="tab" aria-selected={mode === 'cards'} className={mode === 'cards' ? 'active' : ''} onClick={() => setMode('cards')}><Layers size={14} style={{ verticalAlign: -2 }} /> Flashcards</button>
          <button type="button" role="tab" aria-selected={mode === 'list'} className={mode === 'list' ? 'active' : ''} onClick={() => setMode('list')}><List size={14} style={{ verticalAlign: -2 }} /> List</button>
        </div>
      </PageHeader>

      <div className="toolbar">
        <label className="input-icon">
          <span className="sr-only">Search vocabulary</span>
          <Search size={17} />
          <input className="input" type="search" placeholder="Search in Russian, Latin letters or English…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label>
          <span className="sr-only">Filter by status</span>
          <select className="select" value={status} onChange={(e) => setParam('status', e.target.value)} style={{ minWidth: 180 }}>
            {STATUS_FILTERS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
          </select>
        </label>
      </div>
      <div className="chip-row" role="group" aria-label="Filter by category" style={{ marginBottom: 18 }}>
        <button type="button" className={`chip ${category === 'all' ? 'active' : ''}`} onClick={() => setParam('category', 'all')} aria-pressed={category === 'all'}>All categories</button>
        {content.categories.map((c) => (
          <button key={c.id} type="button" className={`chip ${category === c.id ? 'active' : ''}`} onClick={() => setParam('category', c.id)} aria-pressed={category === c.id}>{c.title}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState icon={SearchX} title="No words match" action={<Button variant="secondary" onClick={() => { setQuery(''); setParams({}, { replace: true }); }}>Clear filters</Button>}>
            {status === 'due' ? 'Nothing is due for review right now. Come back later or start a session.' : 'Try a different search or filter.'}
          </EmptyState>
        </Card>
      ) : mode === 'cards' ? (
        <div className="study stack">
          <SpeechNotice />
          <FlashcardDeck key={deckKey} words={filtered} />
        </div>
      ) : (
        <Card>
          <p className="small muted" style={{ marginBottom: 6 }}>{filtered.length} {filtered.length === 1 ? 'word' : 'words'}. Select a word for details, examples and conjugation.</p>
          <ul className="word-list">
            {filtered.map((w) => (
              <li key={w.id} className="word-item">
                <button type="button" className="word-open word-main" onClick={() => setSelected(w)}>
                  <div className="word-ru ru">{w.stressed}</div>
                  <div className="tiny muted">{w.translit}</div>
                </button>
                <div className="word-en small">{w.en}</div>
                <div className="row" style={{ gap: 8 }}>
                  <StatusTag card={progress.words[w.id]} />
                  <SpeakButton text={w.ru} size={16} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {selected && (
        <Modal title="Word details" onClose={() => setSelected(null)}>
          <WordDetail word={selected} />
        </Modal>
      )}
    </div>
  );
}
