import { useState } from 'react';

function pointsToColor(pts) {
  if (pts === 0) return '#0A0A0B';
  if (pts >= 25) return '#C9A84C';
  if (pts >= 15) return '#886B20';
  if (pts >= 8)  return '#4A3A10';
  return '#2A2210';
}

export default function StandingsHeatmap({ races, racePoints }) {
  const [tooltip, setTooltip] = useState(null);

  if (!races?.length) return null;

  return (
    <div className="flex gap-0.5 flex-wrap">
      {races.map(r => {
        const pts = racePoints?.[r.id]?.points ?? 0;
        const pos = racePoints?.[r.id]?.position;
        return (
          <div
            key={r.id}
            style={{
              width: 18,
              height: 18,
              borderRadius: 2,
              background: pointsToColor(pts),
              border: '1px solid #222228',
              cursor: 'pointer',
              position: 'relative',
            }}
            onMouseEnter={() => setTooltip({ ...r, pts, pos })}
            onMouseLeave={() => setTooltip(null)}
          />
        );
      })}
      {tooltip && (
        <div
          style={{
            position: 'fixed',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-bright)',
            borderRadius: 4,
            padding: '4px 8px',
            fontSize: 11,
            fontFamily: 'DM Mono',
            color: 'var(--text-primary)',
            zIndex: 200,
            pointerEvents: 'none',
            top: 80,
            right: 20,
          }}
        >
          R{String(tooltip.round).padStart(2, '0')} — {tooltip.pos ? `P${tooltip.pos}` : 'DNF'} — {tooltip.pts}pts
        </div>
      )}
    </div>
  );
}
