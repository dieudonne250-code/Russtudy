import { useRef, useState } from 'react';
import { Download, Upload, Trash2, Volume2, ShieldCheck, Bell } from 'lucide-react';
import { isSoundSupported, playCorrectSound } from '../services/sound.js';
import { useProgress } from '../context/ProgressContext.jsx';
import { useSpeech } from '../hooks/useSpeech.js';
import { exportProgress, parseImport, saveActiveSession } from '../services/progressRepository.js';
import { availableLanguages } from '../content/index.js';
import PageHeader from '../components/ui/PageHeader.jsx';
import Card from '../components/ui/Card.jsx';
import Button from '../components/ui/Button.jsx';
import Notice from '../components/ui/Notice.jsx';
import Tag from '../components/ui/Tag.jsx';
import SpeechNotice from '../components/learning/SpeechNotice.jsx';

const GOALS = [5, 10, 15, 20];

export default function Settings() {
  const { progress, content, actions } = useProgress();
  const { supported, voices, speak } = useSpeech();
  const [message, setMessage] = useState(null);
  const fileRef = useRef(null);
  const { settings, profile } = progress;
  const statusCounts = content.vocabulary.reduce((acc, w) => ({ ...acc, [w.verification.status]: (acc[w.verification.status] || 0) + 1 }), {});

  function download() {
    const blob = new Blob([exportProgress(progress)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `russtudy-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage({ tone: 'info', text: 'Progress exported.' });
  }

  async function importFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const next = parseImport(await file.text());
      if (!window.confirm('Replace your current progress with the imported file?')) return;
      actions.replaceAll(next);
      saveActiveSession(null);
      setMessage({ tone: 'info', text: 'Progress imported.' });
    } catch (err) {
      setMessage({ tone: 'warn', text: err.message });
    }
  }

  function reset() {
    if (window.confirm('Delete all progress, streaks and session history on this device? This cannot be undone.')) {
      actions.resetAll();
      setMessage({ tone: 'info', text: 'All progress has been reset.' });
    }
  }

  return (
    <div className="stack" style={{ gap: 20, maxWidth: 760 }}>
      <PageHeader title="Settings" subtitle="Personalise RusStudy and manage your data." />
      {message && <Notice tone={message.tone}>{message.text}</Notice>}

      <Card title="Profile and goals" className="stack">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" className="input" value={profile.name} maxLength={40} placeholder="Shown in the dashboard greeting" onChange={(e) => actions.updateProfile({ name: e.target.value })} />
        </div>
        <div className="field">
          <span className="strong small">Daily goal</span>
          <div className="segmented" role="radiogroup" aria-label="Daily goal in minutes">
            {GOALS.map((g) => (
              <button key={g} type="button" role="radio" aria-checked={settings.dailyGoalMinutes === g} className={settings.dailyGoalMinutes === g ? 'active' : ''} onClick={() => actions.updateSettings({ dailyGoalMinutes: g })}>{g} min</button>
            ))}
          </div>
          <span className="hint">One five-minute session a day is a great habit.</span>
        </div>
        <div className="field">
          <label htmlFor="lang">Language</label>
          <select id="lang" className="select" value={settings.language} onChange={(e) => actions.updateSettings({ language: e.target.value })}>
            {availableLanguages.map((l) => <option key={l.code} value={l.code}>{l.name} ({l.nativeName})</option>)}
          </select>
          <span className="hint">More languages can be added later; the content system is language-independent.</span>
        </div>
        <div className="toggle">
          <div><div className="strong small">Show transliteration</div><div className="hint small muted">Latin spelling under Russian text (e.g. Spasibo)</div></div>
          <label className="switch"><input type="checkbox" checked={settings.showTransliteration} onChange={(e) => actions.updateSettings({ showTransliteration: e.target.checked })} aria-label="Show transliteration" /><span /></label>
        </div>
      </Card>

      <Card title="Audio" className="stack">
        <div className="toggle">
          <div><div className="strong small">Sound when an answer is correct</div><div className="hint small muted">A short chime in quizzes, exercises, listening and conversations{isSoundSupported() ? '' : ' (not supported in this browser)'}</div></div>
          <div className="row" style={{ gap: 8 }}>
            <button type="button" className="icon-btn" onClick={() => playCorrectSound()} disabled={!isSoundSupported()} aria-label="Play the correct-answer sound" title="Play the sound"><Bell size={16} /></button>
            <label className="switch"><input type="checkbox" checked={settings.soundEffects} onChange={(e) => actions.updateSettings({ soundEffects: e.target.checked })} aria-label="Sound when an answer is correct" /><span /></label>
          </div>
        </div>
        <SpeechNotice />
        {supported && (
          <>
            <div className="field">
              <label htmlFor="voice">Russian voice</label>
              <select id="voice" className="select" value={settings.voiceURI || ''} onChange={(e) => actions.updateSettings({ voiceURI: e.target.value || null })} disabled={voices.length === 0}>
                <option value="">{voices.length ? 'Automatic (best available)' : 'No Russian voices found'}</option>
                {voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="rate">Speech speed: {settings.speechRate.toFixed(2)}×</label>
              <input id="rate" type="range" min="0.5" max="1.25" step="0.05" value={settings.speechRate} onChange={(e) => actions.updateSettings({ speechRate: Number(e.target.value) })} />
            </div>
            <div><Button variant="secondary" icon={Volume2} onClick={() => speak('Здравствуйте! Добро пожаловать в RusStudy.')}>Test voice</Button></div>
          </>
        )}
      </Card>

      <Card title="Your data" className="stack">
        <p className="small muted">Progress is stored only in this browser (localStorage). Export it to keep a backup or move to another device.</p>
        <div className="row-wrap">
          <Button variant="secondary" icon={Download} onClick={download}>Export progress</Button>
          <Button variant="secondary" icon={Upload} onClick={() => fileRef.current?.click()}>Import progress</Button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importFile} />
          <Button variant="warn" icon={Trash2} onClick={reset}>Reset all progress</Button>
        </div>
      </Card>

      <Card title={<h2 className="row" style={{ gap: 8 }}><ShieldCheck size={20} /> Content sources and accuracy</h2>} className="stack">
        <p className="small">
          The Russian dataset has {content.vocabulary.length} words and expressions, {Object.keys(content.verbs).length} verbs with full
          conjugation tables, {content.conversations.length} conversations and {content.listening.length} listening exercises.
        </p>
        <p className="small">
          The alphabet ({content.alphabet.length} letters), grammar ({content.grammar.lessons.length} lessons), verb and reading
          ({content.reading.passages.length} texts) sections use {content.sentences.length} example sentences from Tatoeba (CC BY 2.0 FR,
          credited under each sentence) and conjugation and declension tables read from Wiktionary (CC BY-SA 4.0). Alphabet example
          words and reading word notes were checked against Wiktionary.
        </p>
        <div className="row-wrap">
          {Object.entries(content.meta.statuses).map(([key, s]) => (
            <Tag key={key} tone={key === 'verified' ? 'green' : key === 'needs-review' ? 'amber' : undefined} title={s.description}>{s.label}: {statusCounts[key] || 0}</Tag>
          ))}
        </div>
        {Object.entries(content.meta.statuses).map(([key, s]) => (
          <p key={key} className="small"><strong>{s.label}.</strong> <span className="muted">{s.description}</span></p>
        ))}
        <p className="small muted">{content.vocabulary[0].provenance.description}</p>
        <p className="small muted">{content.meta.audioPolicy}</p>
        <div>
          <div className="strong small" style={{ marginBottom: 6 }}>Reference sources for verification</div>
          <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
            {content.meta.references.map((r) => (
              <li key={r.id}><a href={r.url} target="_blank" rel="noreferrer">{r.name}</a> <span className="muted">· {r.license} · {r.use}</span></li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}
