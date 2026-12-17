import { useProgress } from '../../context/ProgressContext.jsx';
import { transliterate } from '../../lib/transliterate.js';
import { tatoebaUrl } from '../../content/ru/tatoeba.js';
import SpeakButton from './SpeakButton.jsx';

/** Credit line for a Tatoeba sentence and its English translation (CC BY 2.0 FR). */
export function TatoebaCredit({ s }) {
  return (
    <span className="credit">
      Tatoeba <a href={tatoebaUrl(s.id)} target="_blank" rel="noreferrer">#{s.id}</a> by {s.owner}
      {' · '}translation <a href={tatoebaUrl(s.enId)} target="_blank" rel="noreferrer">#{s.enId}</a> by {s.enOwner}
      {' · '}CC BY 2.0 FR
    </span>
  );
}

/** An example sentence from Tatoeba with audio, transliteration, translation and attribution. */
export default function TatoebaSentence({ id, showEnglish = true }) {
  const { content, progress } = useProgress();
  const s = content.sentencesById.get(id);
  if (!s) return null;
  return (
    <div className="example-line">
      <div className="row" style={{ alignItems: 'flex-start', gap: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="ru strong">{s.ru}</div>
          {progress.settings.showTransliteration && <div className="small muted">{transliterate(s.ru)}</div>}
          {showEnglish && <div className="small">{s.en}</div>}
          <TatoebaCredit s={s} />
        </div>
        <SpeakButton text={s.ru} size={16} label="Play this sentence" />
      </div>
    </div>
  );
}
