import React, { useState } from 'react';
import { OrderStatusSlice, SalesPoint } from './adminData';

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

interface MiniSparklineProps {
  data: number[];
  color: string;
  id: string;
}

export const MiniSparkline: React.FC<MiniSparklineProps> = ({ data, color, id }) => {
  const width = 100;
  const height = 38;
  const pad = 4;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;

  const points = data.map((val, idx) => ({
    x: pad + (idx / (data.length - 1 || 1)) * (width - pad * 2),
    y: height - pad - ((val - min) / span) * (height - pad * 2)
  }));

  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-24 h-10 overflow-visible shrink-0">
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.45" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#spark-${id})`} />
      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        style={{ filter: `drop-shadow(0 0 6px ${color}99)` }}
      />
    </svg>
  );
};

interface SalesAnalyticsChartProps {
  data: SalesPoint[];
}

export const SalesAnalyticsChart: React.FC<SalesAnalyticsChartProps> = ({ data }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(data.length - 1);

  const width = 680;
  const height = 250;
  const padLeft = 44;
  const padRight = 22;
  const padTop = 24;
  const padBottom = 34;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const maxVal = Math.max(...data.map((d) => d.revenue)) * 1.15;
  const points = data.map((d, i) => ({
    ...d,
    x: padLeft + (i / (data.length - 1 || 1)) * innerW,
    y: padTop + innerH - (d.revenue / (maxVal || 1)) * innerH
  }));

  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${padTop + innerH} L ${points[0].x} ${padTop + innerH} Z`;
  const gridLevels = [0, 0.25, 0.5, 0.75, 1];
  const activePoint = hoveredIdx !== null && points[hoveredIdx] ? points[hoveredIdx] : null;

  return (
    <div className="relative w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-56 sm:h-64 overflow-visible">
        <defs>
          <linearGradient id="auram-sales-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B2CF5" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#6C35FF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0B061C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="auram-sales-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6C35FF" />
            <stop offset="50%" stopColor="#8B2CF5" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <filter id="auram-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Horizontal dashed grid */}
        {gridLevels.map((lvl, idx) => {
          const y = padTop + innerH - lvl * innerH;
          const labelVal = Math.round(lvl * maxVal);
          return (
            <g key={idx}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="rgba(167, 139, 250, 0.14)"
                strokeDasharray="4 6"
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-[#A798D1] text-[10px] font-medium"
              >
                {labelVal}m
              </text>
            </g>
          );
        })}

        {/* Area & Glowing Line */}
        <path d={areaPath} fill="url(#auram-sales-fill)" />
        <path
          d={linePath}
          fill="none"
          stroke="url(#auram-sales-stroke)"
          strokeWidth="3.5"
          strokeLinecap="round"
          filter="url(#auram-glow)"
        />

        {/* Active vertical crosshair */}
        {activePoint && (
          <line
            x1={activePoint.x}
            y1={padTop}
            x2={activePoint.x}
            y2={padTop + innerH}
            stroke="rgba(192, 132, 252, 0.35)"
            strokeDasharray="4 4"
          />
        )}

        {/* Interactive Points & X Labels */}
        {points.map((pt, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <g
              key={pt.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              className="cursor-pointer"
            >
              <rect
                x={pt.x - 24}
                y={padTop}
                width={48}
                height={innerH + 26}
                fill="transparent"
              />
              {isHovered && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={11}
                  fill="rgba(139, 44, 245, 0.28)"
                />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 6 : 4.2}
                fill="#FFFFFF"
                stroke="#8B2CF5"
                strokeWidth="2.8"
                style={{
                  filter: isHovered ? 'drop-shadow(0 0 8px #C084FC)' : undefined,
                  transition: 'all 0.2s ease'
                }}
              />
              <text
                x={pt.x}
                y={height - 8}
                textAnchor="middle"
                className={`text-[11px] font-semibold transition-colors ${
                  isHovered ? 'fill-white' : 'fill-[#A798D1]'
                }`}
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>

      {activePoint && (
        <div
          className="absolute top-1 right-2 px-3.5 py-2 rounded-xl bg-[#160B35]/95 border border-[#8B2CF5]/50 shadow-[0_0_24px_rgba(139,44,245,0.3)] backdrop-blur-md text-right pointer-events-none transition-all"
        >
          <p className="text-[11px] font-semibold text-[#C4B5FD]">{activePoint.label}</p>
          <p className="text-sm font-extrabold text-white">
            {activePoint.revenue.toFixed(1)} mln so‘m
          </p>
          <p className="text-[10px] text-emerald-400 font-semibold">
            {activePoint.orders} ta buyurtma
          </p>
        </div>
      )}
    </div>
  );
};

interface OrderStatusDonutProps {
  slices: OrderStatusSlice[];
}

export const OrderStatusDonut: React.FC<OrderStatusDonutProps> = ({ slices }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const size = 180;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;
  const activeSlice = activeIndex !== null ? slices[activeIndex] : null;

  return (
    <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-5">
      <div className="relative w-44 h-44 shrink-0">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(167,139,250,0.08)"
            strokeWidth={strokeWidth}
          />
          {slices.map((slice, idx) => {
            const dashLength = (slice.percent / 100) * circumference;
            const dashOffset = -(cumulativePercent / 100) * circumference;
            cumulativePercent += slice.percent;
            const isSelected = activeIndex === idx;
            return (
              <circle
                key={slice.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={slice.color}
                strokeWidth={isSelected ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={`${Math.max(0, dashLength - 4)} ${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
                className="cursor-pointer transition-all duration-300"
                style={{
                  filter: isSelected ? `drop-shadow(0 0 10px ${slice.color})` : undefined
                }}
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-2xl font-black text-white">
            {activeSlice ? `${activeSlice.percent}%` : '100%'}
          </span>
          <span className="text-[11px] font-semibold text-[#B9A7E6]">
            {activeSlice ? activeSlice.label : '12,540 ta'}
          </span>
        </div>
      </div>

      <div className="w-full space-y-2.5">
        {slices.map((slice, idx) => (
          <div
            key={slice.label}
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
            className={`flex items-center justify-between px-3 py-2 rounded-xl border transition-all cursor-pointer ${
              activeIndex === idx
                ? 'bg-[#8B2CF5]/15 border-[#8B2CF5]/50'
                : 'bg-[#0B061C]/50 border-white/5 hover:border-[#8B2CF5]/30'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{
                  backgroundColor: slice.color,
                  boxShadow: `0 0 8px ${slice.color}`
                }}
              />
              <span className="text-xs font-semibold text-slate-200">{slice.label}</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#A798D1] font-medium">{slice.count.toLocaleString()}</span>
              <span className="font-extrabold text-white w-9 text-right">{slice.percent}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const RocketIllustration: React.FC = () => (
  <svg
    viewBox="0 0 220 200"
    className="w-40 h-36 sm:w-48 sm:h-44 drop-shadow-[0_18px_35px_rgba(139,44,245,0.65)] select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="rk-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F5F3FF" />
        <stop offset="48%" stopColor="#C4B5FD" />
        <stop offset="100%" stopColor="#6C35FF" />
      </linearGradient>
      <linearGradient id="rk-nose" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#C084FC" />
        <stop offset="100%" stopColor="#8B2CF5" />
      </linearGradient>
      <linearGradient id="rk-wing" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#A855F7" />
        <stop offset="100%" stopColor="#4C1D95" />
      </linearGradient>
      <linearGradient id="rk-flame" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="45%" stopColor="#F97316" />
        <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="rk-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#8B2CF5" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#8B2CF5" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Halo Glow */}
    <circle cx="115" cy="98" r="82" fill="url(#rk-glow)" />

    {/* Floating orbital rings/sparkles */}
    <circle cx="42" cy="48" r="4" fill="#C084FC" opacity="0.85" />
    <circle cx="182" cy="40" r="3" fill="#FDE047" opacity="0.9" />
    <circle cx="192" cy="128" r="5" fill="#38BDF8" opacity="0.7" />
    <circle cx="38" cy="144" r="3.5" fill="#A855F7" opacity="0.8" />

    <g transform="rotate(32 115 98)">
      {/* Flame */}
      <path d="M100 132 C105 162, 115 178, 115 178 C115 178, 125 162, 130 132 Z" fill="url(#rk-flame)" />
      <path d="M106 132 C109 149, 115 159, 115 159 C115 159, 121 149, 124 132 Z" fill="#FEF08A" />

      {/* Left & Right Wings */}
      <path d="M90 100 L64 130 L94 128 Z" fill="url(#rk-wing)" />
      <path d="M140 100 L166 130 L136 128 Z" fill="url(#rk-wing)" />

      {/* Body */}
      <path
        d="M115 24 C140 50, 144 92, 138 128 L92 128 C86 92, 90 50, 115 24 Z"
        fill="url(#rk-body)"
      />

      {/* Nose cone */}
      <path
        d="M115 24 C128 38, 134 52, 136 62 L94 62 C96 52, 102 38, 115 24 Z"
        fill="url(#rk-nose)"
      />

      {/* Nozzle */}
      <rect x="97" y="126" width="36" height="9" rx="4" fill="#3B1A7A" />

      {/* Porthole Window */}
      <circle cx="115" cy="84" r="14" fill="#2E1065" stroke="#DDD6FE" strokeWidth="3" />
      <circle cx="115" cy="84" r="10" fill="#38BDF8" opacity="0.85" />
      <circle cx="111" cy="80" r="3" fill="#FFFFFF" opacity="0.9" />

      {/* Center fin */}
      <rect x="111" y="106" width="8" height="22" rx="4" fill="#7C3AED" />
    </g>
  </svg>
);
