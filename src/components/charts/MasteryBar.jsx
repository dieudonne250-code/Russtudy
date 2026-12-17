/** Stacked bar of vocabulary states: a sequential light→dark ramp for not started → learning → mastered. */
export default function MasteryBar({ counts }) {
  const notStarted = counts.new + counts.introduced;
  const parts = [
    { key: 'mastered', label: 'Mastered', value: counts.mastered, cls: 'seq-3' },
    { key: 'learning', label: 'Learning', value: counts.learning, cls: 'seq-2' },
    { key: 'rest', label: 'Not learned yet', value: notStarted, cls: 'seq-1' },
  ];
  return (
    <div>
      <div className="stacked" role="img" aria-label={parts.map((p) => `${p.label}: ${p.value}`).join(', ')}>
        {parts.filter((p) => p.value > 0).map((p) => (
          <div key={p.key} className={p.cls} style={{ width: `${(p.value / counts.total) * 100}%` }} title={`${p.label}: ${p.value}`} />
        ))}
      </div>
      <div className="legend">
        {parts.map((p) => <span key={p.key}><i className={p.cls} />{p.label} <strong style={{ color: 'var(--text)' }}>{p.value}</strong></span>)}
      </div>
    </div>
  );
}
