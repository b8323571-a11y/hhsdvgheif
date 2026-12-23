import React, { useMemo, useState } from 'react';
import { Snowflake } from 'lucide-react';

interface Flake {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
}

export const NewYearAtmosphere: React.FC = () => {
  const [snowEnabled, setSnowEnabled] = useState(true);

  const flakes = useMemo<Flake[]>(() => {
    return Array.from({ length: 28 }).map((_, idx) => {
      const seed = (idx * 37 + 13) % 100;
      return {
        id: idx,
        left: `${(idx * 3.6 + (seed % 5)) % 100}%`,
        size: 6 + (seed % 9),
        duration: `${9 + (seed % 10)}s`,
        delay: `-${(seed % 12)}s`,
        opacity: 0.28 + ((seed % 5) * 0.1),
        drift: `${(seed % 2 === 0 ? 1 : -1) * (15 + (seed % 25))}px`
      };
    });
  }, []);

  return (
    <>
      {snowEnabled && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-30 overflow-hidden select-none"
        >
          {flakes.map((flake) => (
            <span
              key={flake.id}
              className="newyear-snowflake"
              style={
                {
                  left: flake.left,
                  width: `${flake.size}px`,
                  height: `${flake.size}px`,
                  opacity: flake.opacity,
                  animationDuration: flake.duration,
                  animationDelay: flake.delay,
                  '--snow-drift': flake.drift
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Subtle floating Snow toggle pill (bottom-left so it never overlaps AI button) */}
      <button
        type="button"
        onClick={() => setSnowEnabled((v) => !v)}
        title={snowEnabled ? 'Qor yog‘ishini o‘chirish' : 'Qor yog‘ishini yoqish'}
        className={`fixed bottom-6 left-5 z-40 px-3 py-2 rounded-2xl border backdrop-blur-xl text-xs font-bold flex items-center gap-1.5 shadow-lg transition-all active:scale-95 ${
          snowEnabled
            ? 'bg-sky-500/15 border-sky-400/40 text-sky-700 dark:text-sky-200 hover:bg-sky-500/25'
            : 'bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
        }`}
      >
        <Snowflake className={`w-4 h-4 ${snowEnabled ? 'animate-spin [animation-duration:8s] text-sky-400' : ''}`} />
        <span className="hidden sm:inline">{snowEnabled ? 'Qor: Yoqilgan' : 'Qor: O‘chiq'}</span>
      </button>
    </>
  );
};

export const FestiveGarlandBar: React.FC = () => {
  const bulbs = [
    '#fbbf24',
    '#ef4444',
    '#10b981',
    '#38bdf8',
    '#c084fc',
    '#fbbf24',
    '#10b981',
    '#ef4444',
    '#38bdf8',
    '#fbbf24',
    '#c084fc',
    '#10b981',
    '#ef4444',
    '#38bdf8',
    '#fbbf24',
    '#10b981',
    '#c084fc',
    '#ef4444'
  ];

  return (
    <div
      aria-hidden="true"
      className="w-full h-2.5 flex items-center justify-around px-2 bg-gradient-to-r from-indigo-950/60 via-purple-950/60 to-emerald-950/60 overflow-hidden"
    >
      {bulbs.map((color, idx) => (
        <span
          key={idx}
          className="garland-bulb"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}`,
            animationDelay: `${(idx % 4) * 0.45}s`
          }}
        />
      ))}
    </div>
  );
};
