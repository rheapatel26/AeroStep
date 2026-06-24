// ─────────────────────────────────────────────────────────────────────────────
// AeroStep Noir Design System — Dual Theme Tokens
// Dark: Five-star lounge at night
// Light: Premium editorial daylight — same accent, warm whites
// ─────────────────────────────────────────────────────────────────────────────

export interface Theme {
  // Backgrounds
  bg0:      string;  // Deepest
  bg1:      string;  // Primary
  bg2:      string;  // Charcoal/surface
  bg3:      string;  // Card
  bg4:      string;  // Input/secondary card
  // Text
  text:     string;  // Primary
  textSub:  string;  // Secondary
  textDim:  string;  // Muted/disabled
  // Accent — Champagne Gold (single, ≤15% per screen)
  gold:     string;
  goldDim:  string;
  goldGlow: string;
  // Borders
  border:   string;
  borderMd: string;
  borderHi: string;  // Gold accent border
  // Functional
  green:    string;
  red:      string;
  // Status bar style
  statusBar: 'light' | 'dark';
}

export const DARK: Theme = {
  bg0:      '#0A0A0B',
  bg1:      '#121214',
  bg2:      '#1A1A1C',
  bg3:      '#1E1E20',
  bg4:      '#242426',
  text:     '#F5F5F4',
  textSub:  '#8A8A8E',
  textDim:  '#5A5A5E',
  gold:     '#C9A876',
  goldDim:  'rgba(201,168,118,0.12)',
  goldGlow: 'rgba(201,168,118,0.18)',
  border:   'rgba(255,255,255,0.07)',
  borderMd: 'rgba(255,255,255,0.12)',
  borderHi: 'rgba(201,168,118,0.35)',
  green:    '#4ADE80',
  red:      '#F87171',
  statusBar: 'light',
};

export const LIGHT: Theme = {
  bg0:      '#F8F5F0',  // Warm off-white
  bg1:      '#FAFAF8',  // Cream white
  bg2:      '#F0EDE8',  // Light sand
  bg3:      '#FFFFFF',  // Pure white cards
  bg4:      '#F5F2ED',  // Input bg
  text:     '#1A1A1C',  // Near-black text
  textSub:  '#6B6B70',  // Warm medium grey
  textDim:  '#A8A8AD',  // Light grey
  gold:     '#B8924A',  // Slightly deeper gold for contrast on light
  goldDim:  'rgba(184,146,74,0.10)',
  goldGlow: 'rgba(184,146,74,0.15)',
  border:   'rgba(0,0,0,0.07)',
  borderMd: 'rgba(0,0,0,0.12)',
  borderHi: 'rgba(184,146,74,0.40)',
  green:    '#16A34A',
  red:      '#DC2626',
  statusBar: 'dark',
};

// Shared font tokens
export const FONTS = {
  display: 'Inter_700Bold',
  heading: 'Inter_600SemiBold',
  body:    'Inter_500Medium',
  caption: 'Inter_400Regular',
} as const;

// Shared shadow (subtle, glow-style)
export const glowShadow = (color: string) => ({
  shadowColor:   color,
  shadowOffset:  { width: 0, height: 0 },
  shadowOpacity: 0.35,
  shadowRadius:  12,
  elevation:     6,
});

export const cardShadow = {
  shadowColor:   '#000000',
  shadowOffset:  { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius:  8,
  elevation:     3,
};
