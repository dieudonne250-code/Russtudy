import { useProgress } from '../../context/ProgressContext.jsx';
import { cardStatus } from '../../lib/srs.js';
import SpeakButton from './SpeakButton.jsx';
import VerbTable from './VerbTable.jsx';
import Tag from '../ui/Tag.jsx';
import StatusTag from './StatusTag.jsx';

const GENDER = { m: 'masculine', f: 'feminine', n: 'neuter', pl: 'plural only' };

export default function WordDetail({ word }) {
  const { progress, content, index } = useProgress();
  const card = progress.words[word.id];
  const verb = word.verb ? content.verbs[word.verb] : null;
  const status = content.meta.statuses[word.verification.status];
  return (
    <div className="stack">
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div className="detail-ru ru">{word.stressed}</div>
          <div className="muted">{word.translit}</div>
          <div className="strong" style={{ marginTop: 6, fontSize: '1.1rem' }}>{word.en}</div>
        </div>
        <SpeakButton text={word.ru} />
      </div>
      <div className="row-wrap">
        <Tag tone="blue">{index.categoriesById.get(word.category)?.title}</Tag>
        <Tag>{word.difficultyLabel}</Tag>
        <StatusTag card={card} />
        <Tag tone={word.verification.status === 'needs-review' ? 'amber' : undefined} title={status.description}>{status.label}</Tag>
      </div>
      <dl className="detail-grid">
        <dt>Word type</dt>
        <dd>{word.pos}{word.gender ? `, ${GENDER[word.gender]}` : ''}</dd>
        <dt>Stress</dt>
        <dd className="ru">{word.stressed}</dd>
        {word.pron && (<><dt>Pronunciation</dt><dd>{word.pron}</dd></>)}
        {word.literal && (<><dt>Literally</dt><dd>{word.literal}</dd></>)}
        {word.note && (<><dt>Note</dt><dd>{word.note}</dd></>)}
        <dt>Example</dt>
        <dd>
          <div className="row" style={{ gap: 8 }}>
            <span className="ru strong">{word.example.ru}</span>
            <SpeakButton text={word.example.ru} size={16} label="Play example" />
          </div>
          <div className="muted small">{word.example.translit}</div>
          <div>{word.example.en}</div>
        </dd>
        <dt>Your progress</dt>
        <dd>{card ? `${card.correct} correct of ${card.attempts} attempts${card.lapses ? `, forgotten ${card.lapses}×` : ''}` : 'Not studied yet'}</dd>
        <dt>Source</dt>
        <dd className="small">{word.provenance.description}</dd>
        <dt>Verification</dt>
        <dd className="small">{status.description}{word.verification.note ? ` ${word.verification.note}` : ''}</dd>
      </dl>
      {verb && (
        <div className="card" style={{ background: 'var(--bg)' }}>
          <h3 style={{ marginBottom: 10 }}>Conjugation</h3>
          <VerbTable verb={verb} />
        </div>
      )}
      {cardStatus(card) === 'new' && <p className="small muted">Study this word in a lesson or a five-minute session to start tracking it.</p>}
    </div>
  );
}
