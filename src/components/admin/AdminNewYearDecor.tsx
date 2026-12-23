import React, { useMemo } from 'react';

interface BaubleSpec {
  id: number;
  left: string;
  stringLen: number;
  color: string;
  highlight: string;
  size: number;
  delay: string;
  duration: string;
  kind: 'bauble' | 'star' | 'bell';
}

const BAUBLES: BaubleSpec[] = [
  { id: 1, left: '6%', stringLen: 20, color: '#F59E0B', highlight: '#FEF08A', size: 22, delay: '0s', duration: '4.1s', kind: 'bauble' },
  { id: 2, left: '16%', stringLen: 32, color: '#EC4899', highlight: '#FBCFE8', size: 18, delay: '-1.2s', duration: '4.8s', kind: 'star' },
  { id: 3, left: '28%', stringLen: 16, color: '#10B981', highlight: '#A7F3D0', size: 20, delay: '-0.6s', duration: '3.9s', kind: 'bauble' },
  { id: 4, left: '44%', stringLen: 26, color: '#8B2CF5', highlight: '#DDD6FE', size: 22, delay: '-2.1s', duration: '4.6s', kind: 'bauble' },
  { id: 5, left: '60%', stringLen: 18, color: '#38BDF8', highlight: '#E0F2FE', size: 19, delay: '-1.5s', duration: '4.2s', kind: 'star' },
  { id: 6, left: '74%', stringLen: 30, color: '#EF4444', highlight: '#FECACA', size: 21, delay: '-0.8s', duration: '5.0s', kind: 'bauble' },
  { id: 7, left: '86%', stringLen: 16, color: '#FBBF24', highlight: '#FEF9C3', size: 20, delay: '-2.4s', duration: '4.3s', kind: 'bell' },
  { id: 8, left: '95%', stringLen: 24, color: '#A855F7', highlight: '#F3E8FF', size: 19, delay: '-1.0s', duration: '4.5s', kind: 'bauble' }
];

export const HangingOrnaments: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none select-none absolute inset-x-0 top-0 h-16 overflow-hidden ${className}`}
  >
    {/* Subtle glowing top wire */}
    <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C084FC]/50 to-transparent" />
    {BAUBLES.map((b) => (
      <div
        key={b.id}
        className="absolute top-0 admin-ornament-swing flex flex-col items-center"
        style={{
          left: b.left,
          animationDelay: b.delay,
          animationDuration: b.duration
        }}
      >
        <span
          className="w-px bg-gradient-to-b from-amber-200/70 to-white/40"
          style={{ height: `${b.stringLen}px` }}
        />

        {b.kind === 'bauble' && (
          <svg
            width={b.size}
            height={b.size + 4}
            viewBox="0 0 24 28"
            style={{ filter: `drop-shadow(0 0 8px ${b.color}AA)` }}
          >
            <rect x="9" y="1" width="6" height="4" rx="1" fill="#FDE047" />
            <circle cx="12" cy="15" r="10" fill={b.color} />
            <ellipse cx="9" cy="11.5" rx="3" ry="2.2" fill={b.highlight} opacity="0.7" transform="rotate(-25 9 11.5)" />
            <path d="M3 16 Q12 20 21 16" fill="none" stroke={b.highlight} strokeWidth="1.2" opacity="0.65" />
          </svg>
        )}

        {b.kind === 'star' && (
          <svg
            width={b.size}
            height={b.size}
            viewBox="0 0 24 24"
            style={{ filter: `drop-shadow(0 0 9px ${b.color}CC)` }}
          >
            <path
              d="M12 2l2.7 5.9 6.3.7-4.7 4.3 1.3 6.2L12 16l-5.6 3.1 1.3-6.2L3 8.6l6.3-.7L12 2z"
              fill={b.color}
              stroke={b.highlight}
              strokeWidth="1"
            />
          </svg>
        )}

        {b.kind === 'bell' && (
          <svg
            width={b.size}
            height={b.size}
            viewBox="0 0 24 24"
            style={{ filter: `drop-shadow(0 0 8px ${b.color}BB)` }}
          >
            <path
              d="M12 3a6 6 0 00-6 6v4l-2 3h16l-2-3V9a6 6 0 00-6-6z"
              fill={b.color}
              stroke={b.highlight}
              strokeWidth="1"
            />
            <circle cx="12" cy="19" r="2.2" fill="#FEF08A" />
          </svg>
        )}
      </div>
    ))}
  </div>
);

export const AdminSnowOverlay: React.FC = () => {
  const flakes = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => {
        const seed = (i * 29 + 7) % 100;
        return {
          id: i,
          left: `${(i * 4.7 + (seed % 4)) % 100}%`,
          size: 4 + (seed % 6),
          duration: `${10 + (seed % 9)}s`,
          delay: `-${seed % 10}s`,
          opacity: 0.22 + (seed % 4) * 0.08,
          drift: `${(seed % 2 === 0 ? 1 : -1) * (12 + (seed % 18))}px`
        };
      }),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[52] overflow-hidden select-none"
    >
      {flakes.map((f) => (
        <span
          key={f.id}
          className="newyear-snowflake"
          style={
            {
              left: f.left,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: f.duration,
              animationDelay: f.delay,
              '--snow-drift': f.drift
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

export const MiniPineTreeIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M12 2l4 5h-2l4 5h-2l4 6H4l4-6H6l4-5H8l4-5z" fill="#10B981" />
    <rect x="10.5" y="18" width="3" height="4" rx="0.6" fill="#92400E" />
    <circle cx="12" cy="2.5" r="1.4" fill="#FDE047" />
    <circle cx="10" cy="9.5" r="1" fill="#F472B6" />
    <circle cx="14.5" cy="13.5" r="1" fill="#38BDF8" />
    <circle cx="9.5" cy="15" r="1" fill="#FDE047" />
  </svg>
);
