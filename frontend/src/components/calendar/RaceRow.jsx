import { Link } from 'react-router-dom';
import Badge from '../ui/Badge.jsx';
import CountdownTimer from '../ui/CountdownTimer.jsx';
import { formatDate } from '../../utils/formatters.js';

export default function RaceRow({ race, isNext }) {
  const winner = race.results?.find(r => r.position === 1);

  return (
    <Link to={`/race/${race.id}`} style={{ textDecoration: 'none' }}>
      <div
        className="card p-4 flex items-center gap-4 cursor-pointer"
        style={isNext ? { borderColor: 'var(--accent-red)' } : undefined}
      >
        {/* Round */}
        <div className="shrink-0 w-10 text-center">
          <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
            R{String(race.round).padStart(2, '0')}
          </span>
        </div>

        {/* Flag + name */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-lg">{race.flag}</span>
            <span className="font-display text-base font-bold uppercase tracking-wide" style={{ color: 'var(--text-primary)' }}>
              {race.name}
            </span>
            {race.sprintDate && <Badge variant="sprint">S</Badge>}
            {isNext && (
              <span className="flex items-center gap-1">
                <div className="live-dot" />
              </span>
            )}
          </div>
          <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {race.circuit}
          </div>
        </div>

        {/* Date / status */}
        <div className="shrink-0 text-right">
          {race.status === 'COMPLETED' ? (
            <div>
              <Badge variant="green">✓ COMPLETED</Badge>
              {winner && (
                <p className="text-xs mt-1 font-mono" style={{ color: 'var(--text-secondary)' }}>
                  {winner.driver?.lastName}
                </p>
              )}
            </div>
          ) : isNext ? (
            <CountdownTimer targetDate={race.date} compact />
          ) : (
            <span className="font-mono text-sm" style={{ color: 'var(--text-secondary)' }}>
              {formatDate(race.date)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
