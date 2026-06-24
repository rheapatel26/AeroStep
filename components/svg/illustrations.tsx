import React from 'react';
import Svg, {
  Path,
  Circle,
  Ellipse,
  Rect,
  Line,
  G,
  Polyline,
} from 'react-native-svg';

// ── Monochromatic palette for SVGs ──
const C = {
  ink:    '#0D0D0D',   // primary strokes
  mid:    '#4B5563',   // secondary strokes
  light:  '#9CA3AF',   // muted strokes
  subtle: '#E5E7EB',   // very light lines / fills
  bg:     '#FFFFFF',   // fill white
  bgCard: '#FFFFFF',
  bgDeep: '#F9F9F9',
};

// ── Airplane — clean line-art outline ──
export function AirplaneSVG({ size = 200 }: { size?: number }) {
  const h = size * 0.58;
  return (
    <Svg width={size} height={h} viewBox="0 0 200 116" fill="none">
      {/* Fuselage */}
      <Path
        d="M22 76 C30 90 55 96 92 94 C130 92 158 82 176 60 C182 52 180 48 174 47 C148 55 118 59 88 63 C58 67 36 72 22 76Z"
        fill={C.bg}
        stroke={C.ink}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Wing */}
      <Path
        d="M88 64 C94 46 108 30 138 26 C122 40 108 56 102 64Z"
        fill={C.subtle}
        stroke={C.ink}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Tail fin */}
      <Path
        d="M30 76 C24 62 16 44 10 28 C20 36 28 56 32 74Z"
        fill={C.subtle}
        stroke={C.ink}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Small tail */}
      <Path
        d="M24 82 C18 86 10 88 6 84 C16 79 24 77 26 77Z"
        fill={C.mid}
        strokeLinejoin="round"
      />
      {/* Windows */}
      <Circle cx="148" cy="66" r="5" fill={C.bg} stroke={C.light} strokeWidth="1.2" />
      <Circle cx="130" cy="69" r="5" fill={C.bg} stroke={C.light} strokeWidth="1.2" />
      <Circle cx="112" cy="72" r="5" fill={C.bg} stroke={C.light} strokeWidth="1.2" />
      {/* Engine */}
      <Path
        d="M102 74 C110 73 116 71 116 76 C116 81 110 82 102 80 C97 78 97 74 102 74Z"
        fill={C.subtle}
        stroke={C.light}
        strokeWidth="1.2"
      />
    </Svg>
  );
}

// ── Cloud — subtle grey outline ──
export function CloudSVG({ w = 110, fill = C.subtle }: { w?: number; fill?: string }) {
  const h = w * 0.56;
  return (
    <Svg width={w} height={h} viewBox="0 0 110 62">
      <Ellipse cx="55" cy="42" rx="42" ry="20" fill={fill} stroke={C.subtle} strokeWidth="1" />
      <Circle cx="32" cy="36" r="18" fill={fill} stroke={C.subtle} strokeWidth="1" />
      <Circle cx="56" cy="28" r="22" fill={fill} stroke={C.subtle} strokeWidth="1" />
      <Circle cx="80" cy="35" r="16" fill={fill} stroke={C.subtle} strokeWidth="1" />
    </Svg>
  );
}

// ── Footprint — simple monochromatic ──
export function FootprintSVG({ size = 18, flip = false }: { size?: number; flip?: boolean }) {
  return (
    <Svg
      width={size}
      height={size * 1.6}
      viewBox="0 0 18 29"
      style={{ transform: [{ scaleX: flip ? -1 : 1 }] }}
    >
      <Ellipse cx="9"   cy="20" rx="6.5" ry="9"   fill={C.light} />
      <Ellipse cx="4.5" cy="10" rx="2.8" ry="3.5" fill={C.light} />
      <Ellipse cx="8.5" cy="7"  rx="2.4" ry="3.2" fill={C.light} />
      <Ellipse cx="12.5" cy="8" rx="2.2" ry="3"   fill={C.light} />
      <Ellipse cx="16"  cy="12" rx="2"   ry="2.8" fill={C.light} />
    </Svg>
  );
}

// ── Coin — clean circular token ──
export function CoinSVG({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="10.5" fill={C.subtle} stroke={C.ink} strokeWidth="1.4" />
      <Circle cx="12" cy="12" r="7"    fill="none"     stroke={C.mid} strokeWidth="1" />
      {/* Letter C representing coin */}
      <Path
        d="M14 9.5 C13 8.8 11 8.8 10 10 C9 11.2 9 12.8 10 14 C11 15.2 13 15.2 14 14.5"
        stroke={C.ink}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

// ── Coin Stack — simple stacked circles ──
export function CoinStackSVG({ size = 32 }: { size?: number }) {
  return (
    <Svg width={size} height={size * 0.85} viewBox="0 0 32 27">
      <Ellipse cx="16" cy="23" rx="12" ry="4.5" fill={C.subtle} stroke={C.light} strokeWidth="1" />
      <Rect x="4" y="14" width="24" height="9" fill={C.subtle} />
      <Ellipse cx="16" cy="14" rx="12" ry="4.5" fill={C.bgCard} stroke={C.mid}   strokeWidth="1" />
      <Ellipse cx="16" cy="9"  rx="12" ry="4.5" fill={C.subtle} stroke={C.light} strokeWidth="1" />
      <Rect x="4" y="4" width="24" height="5" fill={C.subtle} />
      <Ellipse cx="16" cy="4"  rx="12" ry="4.5" fill={C.bgCard} stroke={C.ink}   strokeWidth="1" />
    </Svg>
  );
}

// ── Coin Jar — clean glass-jar silhouette ──
export function CoinJarSVG({ size = 140 }: { size?: number }) {
  const h = size * 1.35;
  return (
    <Svg width={size} height={h} viewBox="0 0 140 189">
      {/* Jar body */}
      <Path
        d="M26 72 C24 86 18 144 20 164 C22 178 38 188 70 188 C102 188 118 178 120 164 C122 144 116 86 114 72Z"
        fill={C.subtle}
        stroke={C.mid}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Jar neck */}
      <Rect x="34" y="50" width="72" height="26" rx="8" fill={C.bgCard} stroke={C.mid} strokeWidth="1.5" />
      {/* Jar lid */}
      <Rect x="26" y="36" width="88" height="18" rx="6" fill={C.ink} />
      {/* Coin stacks inside */}
      <Ellipse cx="70" cy="156" rx="32" ry="11" fill={C.light} opacity={0.7} />
      <Ellipse cx="70" cy="146" rx="32" ry="11" fill={C.light} opacity={0.6} />
      <Ellipse cx="70" cy="136" rx="32" ry="11" fill={C.mid}   opacity={0.5} />
      {/* Glass highlight */}
      <Path d="M36 92 C34 114 32 146 34 162" stroke={C.bg} strokeWidth="3" strokeLinecap="round" opacity={0.4} />
    </Svg>
  );
}

// ── Walker — minimal stick-figure silhouette ──
export function WalkerSVG({ size = 72 }: { size?: number }) {
  const w = size * 0.72;
  return (
    <Svg width={w} height={size} viewBox="0 0 52 100">
      {/* Head */}
      <Circle cx="26" cy="14" r="11" fill={C.bgCard} stroke={C.ink} strokeWidth="2" />
      {/* Body */}
      <Line x1="26" y1="25" x2="26" y2="54" stroke={C.ink} strokeWidth="2.5" strokeLinecap="round" />
      {/* Arms */}
      <Line x1="26" y1="32" x2="10" y2="44" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
      <Line x1="26" y1="32" x2="42" y2="38" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
      {/* Legs */}
      <Line x1="26" y1="54" x2="14" y2="76" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
      <Line x1="26" y1="54" x2="40" y2="72" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />
      {/* Feet */}
      <Line x1="14" y1="76" x2="6"  y2="82" stroke={C.mid} strokeWidth="2" strokeLinecap="round" />
      <Line x1="40" y1="72" x2="50" y2="76" stroke={C.mid} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

// ── Flame — minimal outline flame ──
export function FlameSVG({ size = 28, active = true }: { size?: number; active?: boolean }) {
  const h = size * 1.28;
  return (
    <Svg width={size} height={h} viewBox="0 0 28 36">
      {active ? (
        <>
          <Path
            d="M14 2 C14 2 21 11 21 19 C21 24 18.5 27.5 14 29 C9.5 27.5 7 24 7 19 C7 11 14 2 14 2Z"
            fill={C.subtle}
            stroke={C.ink}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <Path
            d="M14 12 C14 12 17 17 17 21 C17 24 15.5 26.5 14 28 C12.5 26.5 11 24 11 21 C11 17 14 12 14 12Z"
            fill={C.mid}
            opacity={0.4}
          />
        </>
      ) : (
        <Path
          d="M14 4 C14 4 19 12 19 18 C19 22 17 25 14 27 C11 25 9 22 9 18 C9 12 14 4 14 4Z"
          fill={C.subtle}
          stroke={C.light}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
}

// ── Crown — minimal outline crown ──
export function CrownSVG({ size = 40 }: { size?: number }) {
  const h = size * 0.68;
  return (
    <Svg width={size} height={h} viewBox="0 0 40 27">
      <Path
        d="M4 24 L4 11 L13 18 L20 3 L27 18 L36 11 L36 24Z"
        fill={C.subtle}
        stroke={C.ink}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <Rect x="4" y="21" width="32" height="4.5" rx="2" fill={C.ink} />
      <Circle cx="20" cy="4"  r="2.5" fill={C.ink} />
      <Circle cx="4"  cy="11" r="2"   fill={C.ink} />
      <Circle cx="36" cy="11" r="2"   fill={C.ink} />
    </Svg>
  );
}

// ── Coffee cup — clean outline ──
export function CoffeeSVG({ size = 44 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 44 44">
      {/* Cup body */}
      <Path
        d="M6 18 H30 Q34 18 34 22 L34 38 Q34 42 30 42 H6 Q2 42 2 38 L2 22 Q2 18 6 18Z"
        fill={C.subtle}
        stroke={C.mid}
        strokeWidth="1.6"
      />
      {/* Handle */}
      <Path
        d="M30 22 C37 22 41 24 41 28 C41 32 37 34 30 34"
        stroke={C.mid}
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      {/* Saucer top */}
      <Path
        d="M8 18 C8 11 13 7 18 7 C23 7 28 11 28 18"
        fill={C.ink}
        strokeLinecap="round"
      />
      {/* Steam lines */}
      <Path d="M13 11 C13 9 15 7 15 5" stroke={C.light} strokeWidth="1.4" strokeLinecap="round" />
      <Path d="M20 9 C20 7 22 5 22 3"  stroke={C.light} strokeWidth="1.4" strokeLinecap="round" />
    </Svg>
  );
}

// ── Burger — clean lines ──
export function BurgerSVG({ size = 44 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 44 44">
      {/* Bun top */}
      <Path d="M6 17 Q22 9 38 17" fill={C.ink} strokeLinecap="round" />
      {/* Patty */}
      <Rect x="5" y="17" width="34" height="6" rx="1" fill={C.mid} />
      {/* Lettuce */}
      <Rect x="5" y="23" width="34" height="5" rx="1" fill={C.light} />
      {/* Tomato */}
      <Rect x="5" y="28" width="34" height="5" rx="1" fill={C.subtle} stroke={C.light} strokeWidth="1" />
      {/* Bun bottom */}
      <Path
        d="M5 33 H39 Q41 33 41 35 Q41 38 39 38 H5 Q3 38 3 35 Q3 33 5 33Z"
        fill={C.ink}
      />
    </Svg>
  );
}

// ── Gift — clean outline ──
export function GiftSVG({ size = 44 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 44 44">
      {/* Box */}
      <Path
        d="M5 20 H39 Q42 20 42 23 L42 42 Q42 44 39 44 H5 Q2 44 2 42 L2 23 Q2 20 5 20Z"
        fill={C.subtle}
        stroke={C.mid}
        strokeWidth="1.6"
      />
      {/* Ribbon top */}
      <Rect x="3" y="15" width="38" height="8" rx="2" fill={C.ink} />
      {/* Vertical ribbon */}
      <Line x1="22" y1="15" x2="22" y2="44" stroke={C.bgCard} strokeWidth="2.5" />
      {/* Bow left */}
      <Path d="M22 15 C18 9 12 7 10 11 C8 15 14 17 22 15Z" fill={C.mid} />
      {/* Bow right */}
      <Path d="M22 15 C26 9 32 7 34 11 C36 15 30 17 22 15Z" fill={C.mid} />
    </Svg>
  );
}

// ── Suitcase — clean outline ──
export function SuitcaseSVG({ size = 36 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36">
      {/* Body */}
      <Path
        d="M4 12 H32 Q36 12 36 16 L36 32 Q36 36 32 36 H4 Q0 36 0 32 L0 16 Q0 12 4 12Z"
        fill={C.subtle}
        stroke={C.mid}
        strokeWidth="1.6"
      />
      {/* Handle */}
      <Path
        d="M12 6 H24 Q27 6 27 9 L27 12 H9 L9 9 Q9 6 12 6Z"
        fill="none"
        stroke={C.ink}
        strokeWidth="1.8"
      />
      {/* Centre divider */}
      <Line x1="18" y1="12" x2="18" y2="32" stroke={C.light} strokeWidth="1.2" />
      <Line x1="4"  y1="22" x2="32" y2="22" stroke={C.light} strokeWidth="1.2" />
      {/* Wheels */}
      <Circle cx="9"  cy="35" r="2" fill={C.mid} />
      <Circle cx="27" cy="35" r="2" fill={C.mid} />
    </Svg>
  );
}

// ── Boarding Pass — clean outline ──
export function BoardingPassSVG({ size = 48 }: { size?: number }) {
  const h = size * 0.62;
  return (
    <Svg width={size} height={h} viewBox="0 0 48 30">
      <Path
        d="M2 2 H46 Q48 2 48 6 L48 24 Q48 28 46 28 H2 Q0 28 0 24 L0 6 Q0 2 2 2Z"
        fill={C.subtle}
        stroke={C.mid}
        strokeWidth="1.6"
      />
      <Line x1="32" y1="2" x2="32" y2="28" stroke={C.light} strokeWidth="1" strokeDasharray="2 2" />
      <Circle cx="2"  cy="14" r="4" fill={C.bgDeep} stroke={C.mid} strokeWidth="1" />
      <Circle cx="46" cy="14" r="4" fill={C.bgDeep} stroke={C.mid} strokeWidth="1" />
      {/* Barcode lines */}
      {[36,38,40,42,44].map((x, i) => (
        <Line key={i} x1={x} y1="6" x2={x} y2="22" stroke={i % 2 === 0 ? C.ink : C.mid} strokeWidth={i % 2 === 0 ? 1.5 : 0.8} />
      ))}
    </Svg>
  );
}

// ── Wifi — clean outline signal ──
export function WifiSVG({ size = 44 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 44 44">
      <Path d="M6 22 Q22 10 38 22"  stroke={C.ink}   strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <Path d="M11 28 Q22 19 33 28" stroke={C.mid}   strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <Path d="M17 34 Q22 28 27 34" stroke={C.light} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <Circle cx="22" cy="39" r="3" fill={C.ink} />
    </Svg>
  );
}


