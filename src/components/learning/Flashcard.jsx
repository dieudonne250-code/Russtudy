import SpeakButton from './SpeakButton.jsx';
import StatusTag from './StatusTag.jsx';

export default function Flashcard({ word, flipped, onFlip, showTranslit = true, card }) {
  return (
    <div className="flashcard-wrap">
      <div
        className={`flashcard ${flipped ? 'flipped' : ''}`}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? `${word.ru}: ${word.en}. Activate to show the Russian side.` : `${word.ru}. Activate to reveal the translation.`}
        onClick={onFlip}
        onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onFlip(); } }}
      >
        <div className="flashcard-face" aria-hidden={flipped}>
          <div className="flashcard-top"><span className="tag">{word.pos}</span><StatusTag card={card} /></div>
          <div className="flashcard-word ru">{word.stressed}</div>
          {showTranslit && <div className="flashcard-translit">{word.translit}</div>}
          <SpeakButton text={word.ru} />
          <div className="flashcard-hint">Tap the card to reveal the meaning</div>
        </div>
        <div className="flashcard-face flashcard-back" aria-hidden={!flipped}>
          <div className="flashcard-en">{word.en}</div>
          <div className="ru strong" style={{ color: 'var(--navy)' }}>{word.stressed} <span className="muted" style={{ fontWeight: 400 }}>· {word.translit}</span></div>
          {word.literal && <div className="small muted">Literally: {word.literal}</div>}
          <div className="flashcard-example">
            <div className="row" style={{ justifyContent: 'center', gap: 8 }}>
              <span className="ru strong">{word.example.ru}</span>
              <SpeakButton text={word.example.ru} size={16} label="Play example" />
            </div>
            {showTranslit && <div className="small muted">{word.example.translit}</div>}
            <div className="small">{word.example.en}</div>
          </div>
          {word.pron && <div className="tiny muted">Pronunciation: {word.pron}</div>}
          <div className="flashcard-hint">Tap to flip back</div>
        </div>
      </div>
    </div>
  );
}
