import React from 'react';
import Svg, {
  Path,
  Circle,
  Ellipse,
  Line,
  Rect,
  G,
} from 'react-native-svg';

// ── All illustrations are theme-aware — pass stroke color explicitly ──

// ── Thin-line airplane trail — single continuous stroke ──
export function PlaneTrailSVG({ size = 200, stroke = '#C9A876' }: { size?: number; stroke?: string }) {
  const w = size;
  const h = size * 0.62;
  return (
    <Svg width={w} height={h} viewBox="0 0 200 124" fill="none">
      {/* Dashed trail */}
      <Path
        d="M 10 108 C 40 102 60 88 80 68 C 100 48 112 34 128 24 C 144 14 158 11 170 18"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity={0.45}
        strokeDasharray="3 7"
      />
      {/* Plane body */}
      <Path
        d="M 170 18 L 188 11 L 200 6 L 188 20 L 172 26 L 170 18 Z"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill="none"
        opacity={0.9}
      />
      {/* Wing */}
      <Path d="M 182 17 L 188 8 L 194 14" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" opacity={0.7} />
      {/* Tail */}
      <Path d="M 172 20 L 170 28 L 176 25" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" opacity={0.7} />
      {/* Glow dots along path */}
      <Circle cx="80"  cy="68" r="2" fill={stroke} opacity={0.25} />
      <Circle cx="128" cy="24" r="2" fill={stroke} opacity={0.25} />
      <Circle cx="188" cy="13" r="4" fill={stroke} opacity={0.2}  />
      <Circle cx="188" cy="13" r="2" fill={stroke} opacity={0.7}  />
    </Svg>
  );
}

// ── Minimalist globe — single-stroke ──
export function GlobeSVG({ size = 140, stroke = '#C9A876' }: { size?: number; stroke?: string }) {
  const cx = size / 2;
  return (
    <Svg width={size} height={size} viewBox="0 0 140 140" fill="none">
      <Circle cx={cx} cy={cx} r={55} stroke={stroke} strokeWidth="1" opacity={0.5} />
      <Ellipse cx={cx} cy={cx} rx={26} ry={55} stroke={stroke} strokeWidth="0.8" opacity={0.28} />
      <Ellipse cx={cx} cy={cx} rx={48} ry={55} stroke={stroke} strokeWidth="0.7" opacity={0.18} />
      <Ellipse cx={cx} cy={48} rx={50} ry={14} stroke={stroke} strokeWidth="0.8" opacity={0.28} />
      <Ellipse cx={cx} cy={cx} rx={55} ry={7}  stroke={stroke} strokeWidth="0.9" opacity={0.32} />
      <Ellipse cx={cx} cy={92} rx={50} ry={14} stroke={stroke} strokeWidth="0.8" opacity={0.28} />
      {/* Flight path arc */}
      <Path
        d={`M 28 76 Q ${cx} 44 112 66`}
        stroke={stroke}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="3 5"
        opacity={0.65}
      />
      <Circle cx={cx} cy={cx} r="4" fill={stroke} opacity={0.28} />
      <Circle cx={cx} cy={cx} r="2" fill={stroke} opacity={0.65} />
    </Svg>
  );
}

// ── Footprint — single foot ──
export function FootprintSVG({ size = 16, stroke = '#8A8A8E', flip = false }: { size?: number; stroke?: string; flip?: boolean }) {
  return (
    <Svg
      width={size}
      height={size * 1.6}
      viewBox="0 0 18 29"
      style={{ transform: [{ scaleX: flip ? -1 : 1 }] }}
    >
      <Ellipse cx="9"    cy="20" rx="6.5" ry="9"   fill={stroke} opacity={0.7} />
      <Ellipse cx="4.5"  cy="10" rx="2.8" ry="3.5" fill={stroke} opacity={0.6} />
      <Ellipse cx="8.5"  cy="7"  rx="2.4" ry="3.2" fill={stroke} opacity={0.6} />
      <Ellipse cx="12.5" cy="8"  rx="2.2" ry="3"   fill={stroke} opacity={0.6} />
      <Ellipse cx="16"   cy="12" rx="2"   ry="2.8" fill={stroke} opacity={0.6} />
    </Svg>
  );
}

// ── Flame — thin-line, single weight ──
export function FlameSVG({ size = 22, stroke = '#C9A876', active = true }: { size?: number; stroke?: string; active?: boolean }) {
  return (
    <Svg width={size} height={size * 1.3} viewBox="0 0 24 31" fill="none">
      <Path
        d="M12 2 C12 2 19 11 19 18.5 C19 23 16.5 26.5 12 28.5 C7.5 26.5 5 23 5 18.5 C5 11 12 2 12 2Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="none"
        opacity={active ? 0.9 : 0.35}
      />
      {active && (
        <Path
          d="M12 13 C12 13 15 17 15 20.5 C15 23 13.5 25.5 12 27 C10.5 25.5 9 23 9 20.5 C9 17 12 13 12 13Z"
          fill={stroke}
          opacity={0.28}
        />
      )}
    </Svg>
  );
}

// ── Crown — thin-line ──
export function CrownSVG({ size = 24, stroke = '#C9A876' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size * 0.72} viewBox="0 0 24 17" fill="none">
      <Path
        d="M2 15 L2 7 L8 12 L12 2 L16 12 L22 7 L22 15Z"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="none"
      />
      <Rect x="2" y="13" width="20" height="3" rx="1.5" fill={stroke} />
      <Circle cx="12" cy="2.5" r="1.5" fill={stroke} />
      <Circle cx="2"  cy="7"   r="1.5" fill={stroke} />
      <Circle cx="22" cy="7"   r="1.5" fill={stroke} />
    </Svg>
  );
}

// ── Lucide-style thin-line icon set ──
// All icons: 1.5px stroke, fill="none", strokeLinecap="round", strokeLinejoin="round"

const BASE = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, strokeWidth: 1.5 };

export function HomeIcon({ size = 24, stroke = '#8A8A8E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <Path d="M9 22V12h6v10" />
    </Svg>
  );
}

export function StarIcon({ size = 24, stroke = '#8A8A8E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </Svg>
  );
}

export function WalletIcon({ size = 24, stroke = '#8A8A8E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M20 12V8H6a2 2 0 0 1 0-4h14v4" />
      <Path d="M4 6v12c0 1.1.9 2 2 2h14v-4" />
      <Path d="M18 12a2 2 0 0 0 0 4h2v-4Z" />
    </Svg>
  );
}

export function UserIcon({ size = 24, stroke = '#8A8A8E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <Circle cx="12" cy="7" r="4" stroke={stroke} strokeWidth={1.5} fill="none" />
    </Svg>
  );
}

export function BellIcon({ size = 24, stroke = '#8A8A8E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <Path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </Svg>
  );
}

export function MapPinIcon({ size = 18, stroke = '#C9A876' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <Circle cx="12" cy="10" r="3" stroke={stroke} strokeWidth={1.5} fill="none" />
    </Svg>
  );
}

export function ChevronRightIcon({ size = 18, stroke = '#5A5A5E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="m9 18 6-6-6-6" />
    </Svg>
  );
}

export function CoffeeIcon({ size = 22, stroke = '#8A8A8E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M17 8h1a4 4 0 0 1 0 8h-1" />
      <Path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <Line x1="6" y1="2" x2="6" y2="4" stroke={stroke} strokeWidth={1.5} />
      <Line x1="10" y1="2" x2="10" y2="4" stroke={stroke} strokeWidth={1.5} />
      <Line x1="14" y1="2" x2="14" y2="4" stroke={stroke} strokeWidth={1.5} />
    </Svg>
  );
}

export function BriefcaseIcon({ size = 22, stroke = '#8A8A8E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Rect x="2" y="7" width="20" height="14" rx="2" stroke={stroke} strokeWidth={1.5} />
      <Path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </Svg>
  );
}

export function WifiIcon({ size = 22, stroke = '#8A8A8E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M5 12.55a11 11 0 0 1 14.08 0" />
      <Path d="M1.42 9a16 16 0 0 1 21.16 0" />
      <Path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
      <Circle cx="12" cy="20" r="1" fill={stroke} stroke="none" />
    </Svg>
  );
}

export function GiftIcon({ size = 22, stroke = '#8A8A8E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M20 12v10H4V12" />
      <Path d="M22 7H2v5h20V7z" />
      <Path d="M12 22V7" />
      <Path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <Path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </Svg>
  );
}

export function SunIcon({ size = 22, stroke = '#C9A876' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Circle cx="12" cy="12" r="4" stroke={stroke} strokeWidth={1.5} />
      <Path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </Svg>
  );
}

export function MoonIcon({ size = 22, stroke = '#C9A876' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </Svg>
  );
}

export function ArrowUpRightIcon({ size = 18, stroke = '#4ADE80' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M7 7h10v10" /><Path d="M7 17 17 7" />
    </Svg>
  );
}

export function ArrowDownLeftIcon({ size = 18, stroke = '#F87171' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M17 7 7 17" /><Path d="M17 17H7V7" />
    </Svg>
  );
}

export function PlaneIcon({ size = 22, stroke = '#8A8A8E' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 4 19.5 2.5S18 2 16.5 3.5L13 7l-8.2-1.8a.4.4 0 0 0-.4.1L3 6.8a.4.4 0 0 0 .1.6L8.3 11 5 14H2l-1 2 2 1h2l1-2 3-3.3 4.2 5.2a.4.4 0 0 0 .6.1l1.1-1.1a.4.4 0 0 0 .1-.4Z" />
    </Svg>
  );
}

export function UPIIcon({ size = 22, stroke = '#C9A876' }: { size?: number; stroke?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" {...BASE} stroke={stroke}>
      <Rect x="2" y="5" width="20" height="14" rx="2" stroke={stroke} strokeWidth={1.5} />
      <Line x1="2" y1="10" x2="22" y2="10" stroke={stroke} strokeWidth={1.5} />
    </Svg>
  );
}

