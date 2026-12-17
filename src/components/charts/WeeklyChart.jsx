import { weekdayShort } from '../../lib/dates.js';

/**
 * Minutes studied per day for the last 7 days. One series, one hue, no legend;
 * hover/focus shows the exact value; a visually hidden table provides the data to screen readers.
 */
export default function WeeklyChart({ week, goalMinutes }) {
  const max = Math.max(goalMinutes, ...week.map((d) => d.minutes), 1);
  const todayKey = week[week.length - 1].key;
  const goalPct = (goalMinutes / max) * 100;
  const empty = week.every((d) => d.minutes === 0 && d.answers === 0 && d.reviews === 0);
  return (
    <div>
      <div className="bar-chart" aria-hidden="true">
        <div className="bar-goal" style={{ bottom: `${goalPct}%` }}><span>goal {goalMinutes} min</span></div>
        {week.map((d) => (
          <div className="bar-col" key={d.key} tabIndex={-1}>
            <div className={`bar ${d.key === todayKey ? 'today' : ''}`} style={{ height: `${(d.minutes / max) * 100}%` }} />
            <div className="bar-tip">{weekdayShort(d.key)}: {d.minutes} min · {d.answers} answers</div>
          </div>
        ))}
      </div>
      <div className="bar-labels" aria-hidden="true">
        {week.map((d) => <span key={d.key} className={d.key === todayKey ? 'today' : ''}>{d.key === todayKey ? 'Today' : weekdayShort(d.key)}</span>)}
      </div>
      {empty && <p className="small muted" style={{ marginTop: 10 }}>No study time recorded this week yet. Complete a session to see your activity here.</p>}
      <table className="sr-only">
        <caption>Minutes studied in the last 7 days</caption>
        <thead><tr><th>Day</th><th>Minutes</th><th>Answers</th></tr></thead>
        <tbody>{week.map((d) => <tr key={d.key}><td>{d.key}</td><td>{d.minutes}</td><td>{d.answers}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
