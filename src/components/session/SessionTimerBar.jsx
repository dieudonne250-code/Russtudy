import { Pause, Play } from 'lucide-react';
import { SESSION_PHASES, SESSION_SECONDS } from '../../lib/session.js';
import { formatDuration } from '../../lib/dates.js';
import ProgressBar from '../ui/ProgressBar.jsx';

export default function SessionTimerBar({ session, elapsed, onPause, onResume }) {
  const remaining = SESSION_SECONDS - elapsed;
  const over = remaining < 0;
  const paused = Boolean(session.pausedAt);
  const inPhase = elapsed - (session.phaseEnteredAt || 0);
  return (
    <div className="session-bar">
      <div>
        <div className={`session-clock ${over ? 'over' : ''}`} aria-live="off" aria-label={over ? `${formatDuration(-remaining)} over time` : `${formatDuration(remaining)} remaining`}>
          {over ? `+${formatDuration(-remaining)}` : formatDuration(remaining)}
        </div>
        <div className="tiny muted">{paused ? 'Paused' : over ? 'Time’s up: finish when ready' : 'remaining'}</div>
      </div>
      <div className="phase-steps" aria-label="Session steps">
        {SESSION_PHASES.map((p, i) => {
          let value = 0;
          if (i < session.phase) value = 1;
          else if (i === session.phase) value = Math.min(1, inPhase / p.seconds);
          return (
            <div key={p.id} className={`phase-step ${i === session.phase ? 'current' : ''}`}>
              <ProgressBar value={value} label={`${p.title} step`} tone={i < session.phase ? 'green' : ''} />
              <span>{p.title}</span>
            </div>
          );
        })}
      </div>
      {!session.committed && (
        paused
          ? <button type="button" className="icon-btn" onClick={onResume} aria-label="Resume timer"><Play size={18} /></button>
          : <button type="button" className="icon-btn" onClick={onPause} aria-label="Pause timer"><Pause size={18} /></button>
      )}
    </div>
  );
}
