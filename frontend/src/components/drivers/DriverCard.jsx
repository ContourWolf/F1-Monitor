import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp, cardHover } from '../../utils/animations.js';
import { formatPoints } from '../../utils/formatters.js';
import { getDriverImage } from '../../utils/driverImages.js';
import { getFlag } from '../../utils/nationalities.js';

export default function DriverCard({ driver }) {
  const color = driver.team?.color || '#8A8A9A';
  const image = getDriverImage(driver.id);
  const flag = getFlag(driver.nationality);

  return (
    <motion.div {...fadeInUp} {...cardHover}>
      <Link to={`/drivers/${driver.id}`} style={{ textDecoration: 'none' }}>
        <div
          className="overflow-hidden cursor-pointer rounded-lg"
          style={{
            background: 'var(--bg-secondary)',
            border: `1px solid ${color}33`,
            transition: 'border-color 0.2s',
          }}
        >
          {/* Image area */}
          <div
            style={{
              height: 220,
              background: `linear-gradient(160deg, ${color}50 0%, ${color}18 55%, #0A0A0B 100%)`,
              borderBottom: `1px solid ${color}44`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Left team bar */}
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: color, zIndex: 3 }} />

            {/* Huge number watermark — centered */}
            <span
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                fontSize: 140,
                lineHeight: 1,
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontStyle: 'italic',
                color: `${color}38`,
                userSelect: 'none',
                zIndex: 1,
                whiteSpace: 'nowrap',
              }}
            >
              {driver.number}
            </span>

            {/* Driver photo */}
            {image ? (
              <img
                src={image}
                alt={`${driver.firstName} ${driver.lastName}`}
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  height: '200%',
                  width: 'auto',
                  objectFit: 'contain',
                  objectPosition: 'top right',
                  maxWidth: '80%',
                  filter: 'drop-shadow(0 4px 24px rgba(0,0,0,0.7))',
                  zIndex: 2,
                }}
              />
            ) : (
              <span
                style={{
                  position: 'absolute',
                  fontSize: 100,
                  lineHeight: 1,
                  right: 12,
                  bottom: 0,
                  color: `${color}28`,
                  fontFamily: 'DM Mono, monospace',
                  userSelect: 'none',
                }}
              >
                {driver.number}
              </span>
            )}

            {/* Flag top-left */}
            <span
              style={{
                position: 'absolute',
                top: 12,
                left: 14,
                fontSize: 22,
                zIndex: 3,
                filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.5))',
              }}
            >
              {flag}
            </span>
          </div>

          {/* Info area */}
          <div
            className="px-4 pt-3 pb-4"
            style={{ background: `linear-gradient(to bottom, ${color}0D, transparent)` }}
          >
            <p className="text-xs font-medium mb-0" style={{ color: 'var(--text-secondary)' }}>
              {driver.firstName}
            </p>
            <h3
              className="font-display font-black italic uppercase leading-tight mb-2"
              style={{ fontSize: 22, color: 'var(--text-primary)' }}
            >
              {driver.lastName}
            </h3>
            <p className="text-xs mb-4" style={{ color }}>
              {driver.team?.shortName}
              <span style={{ color: 'var(--text-secondary)', margin: '0 6px' }}>·</span>
              <span style={{ color: 'var(--text-secondary)' }}>{driver.nationality}</span>
            </p>

            {/* Stats row */}
            <div
              className="grid grid-cols-3 gap-2 pt-3"
              style={{ borderTop: `1px solid ${color}30` }}
            >
              {[
                { label: 'PTS',  value: formatPoints(driver.currentPoints ?? 0) },
                { label: 'WINS', value: driver.currentWins ?? 0 },
                { label: 'No.',  value: `#${driver.number}` },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="font-mono text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{s.value}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
