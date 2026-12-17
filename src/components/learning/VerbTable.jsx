import { PERSONS, futureForms, wiktionaryUrl } from '../../content/ru/verbs.js';
import Tag from '../ui/Tag.jsx';
import TatoebaSentence from './TatoebaSentence.jsx';

const GROUP_LABEL = { I: '1st conjugation', II: '2nd conjugation', mixed: 'mixed conjugation', irregular: 'irregular' };

export default function VerbTable({ verb }) {
  const perfective = verb.aspect === 'perfective';
  const future = futureForms(verb);
  return (
    <div className="stack-sm">
      <div className="row-wrap">
        <strong className="ru">{verb.infinitive}</strong>
        <Tag tone={perfective ? 'amber' : 'blue'}>{verb.aspect}</Tag>
        {verb.group && <Tag>{GROUP_LABEL[verb.group]}</Tag>}
        {verb.pair && (
          <span className="small muted">
            pair: <span className="ru">{verb.pair.infinitive}</span> ({verb.pair.aspect}{verb.pair.note ? `, ${verb.pair.note}` : ''})
          </span>
        )}
      </div>
      <div className="table-wrap">
        <table className="verb-table">
          <thead>
            <tr>
              <th scope="col">Person</th>
              <th scope="col">Present</th>
              <th scope="col">Future</th>
            </tr>
          </thead>
          <tbody>
            {PERSONS.map((p, i) => (
              <tr key={p}>
                <th scope="row" className="ru">{p}</th>
                <td className="ru">{perfective ? <span className="muted">—</span> : verb.present[i]}</td>
                <td className="ru">{future[i]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {perfective && <p className="small muted">Perfective verbs have no present tense: their personal forms express the future.</p>}
      <p className="small"><span className="muted">Past: </span><span className="ru">{verb.past.m} (m), {verb.past.f} (f), {verb.past.n} (n), {verb.past.pl} (pl)</span></p>
      <p className="small"><span className="muted">Imperative: </span><span className="ru">{verb.imperative ? verb.imperative.join(', ') : 'not used'}</span></p>
      {verb.note && <p className="small muted">{verb.note}</p>}
      {(verb.examples || []).map((ex) => (
        <p key={ex.ru} className="small"><span className="ru strong">{ex.ru}</span> <span className="muted">{ex.en}</span></p>
      ))}
      {(verb.tatoeba || []).map((id) => <TatoebaSentence key={id} id={id} />)}
      <p className="tiny muted">Forms from <a href={wiktionaryUrl(verb)} target="_blank" rel="noreferrer">Wiktionary</a> (CC BY-SA 4.0).</p>
    </div>
  );
}
