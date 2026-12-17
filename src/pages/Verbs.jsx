import { useMemo, useState } from 'react';
import { BookOpen, Table2, ListChecks, Search } from 'lucide-react';
import { useProgress } from '../context/ProgressContext.jsx';
import { futureForms, PERSONS } from '../content/ru/verbs.js';
import { buildVerbQuiz, VERB_MODES } from '../lib/exercises.js';
import { stripStress, transliterate } from '../lib/transliterate.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Tag from '../components/ui/Tag.jsx';
import DataTable from '../components/ui/DataTable.jsx';
import VerbTable from '../components/learning/VerbTable.jsx';
import ExerciseRunner from '../components/learning/ExerciseRunner.jsx';
import SpeakButton from '../components/learning/SpeakButton.jsx';

function Basics() {
  const { content } = useProgress();
  const v = content.verbs;
  const pairs = Object.values(v).filter((x) => x.aspect === 'imperfective' && x.pair && v[stripStress(x.pair.infinitive)]);
  return (
    <div className="stack">
      <Card className="stack-sm">
        <h2>1. The infinitive</h2>
        <p>The dictionary form of a verb is the infinitive. Most end in <strong className="ru">-ть</strong> (чита́ть, говори́ть); a few end in <strong className="ru">-ти</strong> (идти́) or <strong className="ru">-чь</strong> (помо́чь).</p>
        <p>To conjugate a verb you need its present-tense stem, which is not always visible in the infinitive: писа́ть → пишу́, жить → живу́. Learn the я and ты forms with every new verb.</p>
      </Card>
      <Card className="stack-sm">
        <h2>2. Two conjugation groups</h2>
        <p>In the present tense (and the perfective future) verbs take one of two sets of endings. The <strong>ты</strong> form tells you which: <span className="ru">-ешь / -ёшь</span> = first conjugation, <span className="ru">-ишь</span> = second conjugation.</p>
        <DataTable table={{
          head: ['Person', 'I: чита́ть', 'II: говори́ть', 'Endings I', 'Endings II'],
          rows: PERSONS.map((p, i) => [p, v['читать'].present[i], v['говорить'].present[i], ['-ю / -у', '-ешь', '-ет', '-ем', '-ете', '-ют / -ут'][i], ['-ю / -у', '-ишь', '-ит', '-им', '-ите', '-ят / -ат'][i]]),
        }} />
        <p className="small muted">Irregular and mixed verbs in this app: <span className="ru">есть, быть</span> (irregular) and <span className="ru">хоте́ть</span> (singular like group I, plural like group II).</p>
      </Card>
      <Card className="stack-sm">
        <h2>3. Past tense</h2>
        <p>Take the infinitive, drop <span className="ru">-ть</span> and add <span className="ru">-л</span> (masculine), <span className="ru">-ла</span> (feminine), <span className="ru">-ло</span> (neuter) or <span className="ru">-ли</span> (plural). The past agrees with the subject’s gender, not its person: я чита́л (a man), я чита́ла (a woman).</p>
        <DataTable table={{ head: ['Verb', 'он', 'она', 'оно', 'они'], rows: ['читать', 'говорить', 'идти', 'помочь'].map((k) => [v[k].infinitive, v[k].past.m, v[k].past.f, v[k].past.n, v[k].past.pl]) }} />
        <p className="small muted"><span className="ru">идти́ → шёл</span> and <span className="ru">помо́чь → помо́г</span> are irregular.</p>
      </Card>
      <Card className="stack-sm">
        <h2>4. Future tense</h2>
        <p><strong>Imperfective</strong> verbs use <span className="ru">бу́ду, бу́дешь…</span> + infinitive: <span className="ru">{futureForms(v['читать'])[0]}</span>. <strong>Perfective</strong> verbs simply take present-tense endings, and the meaning is future: <span className="ru">{v['прочитать'].future[0]}</span> = I will read (to the end).</p>
        <DataTable table={{ head: ['Person', 'чита́ть (impf.)', 'прочита́ть (pf.)'], rows: PERSONS.map((p, i) => [p, futureForms(v['читать'])[i], v['прочитать'].future[i]]) }} />
      </Card>
      <Card className="stack-sm">
        <h2>5. Aspect: imperfective and perfective</h2>
        <p><strong>Imperfective</strong> verbs describe a process, a repeated action or a general fact (I was reading, I read every day). <strong>Perfective</strong> verbs describe one completed action with a result (I read the book to the end). Most verbs come in pairs.</p>
        <p>Perfective verbs have <strong>no present tense</strong>: they have a past and a simple future only.</p>
        <DataTable table={{ head: ['Imperfective', 'Perfective', 'Meaning'], rows: pairs.map((x) => [x.infinitive, x.pair.infinitive, x.en]) }} />
        <div className="stack-sm">
          <div className="small strong muted">Compare (Tatoeba)</div>
          <SentencePair a={13983275} b={6023050} />
        </div>
      </Card>
    </div>
  );
}

function SentencePair({ a, b }) {
  const { content } = useProgress();
  return [a, b].map((id) => {
    const s = content.sentencesById.get(id);
    return (
      <div key={id} className="example-line row" style={{ gap: 10 }}>
        <div style={{ flex: 1 }}>
          <div className="ru strong">{s.ru}</div>
          <div className="small">{s.en}</div>
          <span className="credit">Tatoeba #{s.id} by {s.owner} · translation #{s.enId} by {s.enOwner} · CC BY 2.0 FR</span>
        </div>
        <SpeakButton text={s.ru} size={16} />
      </div>
    );
  });
}

function Tables() {
  const { content } = useProgress();
  const [query, setQuery] = useState('');
  const [aspect, setAspect] = useState('all');
  const list = Object.entries(content.verbs).filter(([key, v]) => {
    if (aspect !== 'all' && v.aspect !== aspect) return false;
    const q = query.trim().toLowerCase();
    return !q || key.includes(q) || v.en.toLowerCase().includes(q) || transliterate(key).toLowerCase().includes(q);
  });
  const [selected, setSelected] = useState('читать');
  const verb = content.verbs[selected] || content.verbs[list[0]?.[0]];
  return (
    <div className="verbs-layout">
      <div className="stack-sm">
        <div className="input-icon"><Search size={16} /><input className="input" placeholder="Search: читать, chitat, read" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search verbs" /></div>
        <div className="chip-row">
          {['all', 'imperfective', 'perfective'].map((a) => <button key={a} type="button" className={`chip ${aspect === a ? 'active' : ''}`} onClick={() => setAspect(a)}>{a === 'all' ? `All ${Object.keys(content.verbs).length}` : a}</button>)}
        </div>
        <div className="verb-list" role="list">
          {list.map(([key, v]) => (
            <button key={key} type="button" role="listitem" className={`verb-item ${key === selected ? 'active' : ''}`} onClick={() => setSelected(key)} aria-pressed={key === selected}>
              <span className="ru strong">{v.infinitive}</span>
              <span className="small muted">{v.en}</span>
              <Tag tone={v.aspect === 'perfective' ? 'amber' : 'blue'}>{v.aspect === 'perfective' ? 'pf.' : 'impf.'}</Tag>
            </button>
          ))}
          {list.length === 0 && <p className="small muted">No verb matches your search.</p>}
        </div>
      </div>
      {verb && <Card><VerbTable verb={verb} /></Card>}
    </div>
  );
}

function Practice() {
  const { content, progress } = useProgress();
  const [mode, setMode] = useState('present');
  const [round, setRound] = useState(0);
  const questions = useMemo(() => buildVerbQuiz(content.verbs, mode, { count: 6, futureForms }), [content, mode, round]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="study stack" style={{ margin: 0 }}>
      <div className="segmented" role="tablist" aria-label="Exercise type">
        {Object.entries(VERB_MODES).map(([id, label]) => {
          const best = progress.practice[`verbs:${id}`];
          return <button key={id} type="button" role="tab" aria-selected={mode === id} className={mode === id ? 'active' : ''} onClick={() => { setMode(id); setRound((r) => r + 1); }}>{label}{best ? ` · ${best.bestScore}/${best.total}` : ''}</button>;
        })}
      </div>
      <ExerciseRunner key={`${mode}-${round}`} questions={questions} practiceKey={`verbs:${mode}`} onRestart={() => setRound((r) => r + 1)} />
    </div>
  );
}

export default function Verbs() {
  const [tab, setTab] = useState('basics');
  const TABS = [['basics', 'Basics', BookOpen], ['tables', 'Conjugation tables', Table2], ['practice', 'Practice', ListChecks]];
  return (
    <div>
      <PageHeader title="Verb conjugation" subtitle="Infinitives, the two conjugation groups, present, past and future, and aspect. Every form comes from Wiktionary’s conjugation tables." />
      <div className="stack">
        <div className="segmented" role="tablist" aria-label="Verb sections">
          {TABS.map(([id, label, Icon]) => <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}><Icon size={14} style={{ verticalAlign: -2 }} /> {label}</button>)}
        </div>
        {tab === 'basics' && <Basics />}
        {tab === 'tables' && <Tables />}
        {tab === 'practice' && <Practice />}
      </div>
    </div>
  );
}
