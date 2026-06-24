// AeroStep Design Tokens — Monochromatic Light Edition
// ChatGPT-inspired: clean sans-serif, black/white/grey only, no colour.

export const P = {
  // Backgrounds
  bg:           '#FFFFFF',       // Primary background — pure white
  bgDeep:       '#F9F9F9',       // Slight off-white for screen fill
  bgMid:        '#F3F4F6',       // Section backgrounds, list rows
  bgCard:       '#FFFFFF',       // Card surface
  bgInput:      '#F3F4F6',       // Input / search fields

  // Borders
  border:       '#E5E7EB',       // Default border — light grey
  borderMed:    '#D1D5DB',       // Medium border — slightly darker
  borderStrong: '#0D0D0D',       // Strong border — near-black (CTA buttons)

  // Text
  text:         '#0D0D0D',       // Primary text — near-black
  textSub:      '#4B5563',       // Secondary text — dark grey
  textMuted:    '#9CA3AF',       // Muted / caption text
  textLight:    '#C4C4C4',       // Lightest text / disabled

  // Accent (single, used sparingly — just black on white)
  black:        '#000000',
  white:        '#FFFFFF',

  // Functional colours (min footprint)
  green:        '#16A34A',       // Success / positive transaction
  red:          '#DC2626',       // Error / negative transaction

  // Legacy aliases (keep backward compat with any ref)
  cream:        '#FFFFFF',
  ink:          '#0D0D0D',
  muted:        '#9CA3AF',
  gold:         '#0D0D0D',       // Mapped to near-black in mono theme
  goldLight:    '#4B5563',
  goldDim:      '#F3F4F6',
  goldGlow:     'rgba(0,0,0,0.06)',
  blue:         '#0D0D0D',
  blueLight:    '#4B5563',
  blueDim:      '#F3F4F6',
  coral:        '#DC2626',
  coralDim:     'rgba(220,38,38,0.08)',
  greenDim:     'rgba(22,163,74,0.08)',
  offWhite:     '#F3F4F6',
  dim:          '#9CA3AF',
  dimmer:       '#E5E7EB',
  pale:         '#F9F9F9',
  paleBlue:     '#F3F4F6',
  paleCoral:    '#FEF2F2',
  paleYellow:   '#F9F9F9',
  paleGreen:    '#F0FDF4',
} as const;

export const FONTS = {
  display: 'Inter_700Bold',
  heading: 'Inter_600SemiBold',
  body:    'Inter_500Medium',
  caption: 'Inter_400Regular',
} as const;

export const SHADOW = {
  card: {
    shadowColor:   '#000000',
    shadowOffset:  { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius:  4,
    elevation:     2,
  },
  sm: {
    shadowColor:   '#000000',
    shadowOffset:  { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius:  2,
    elevation:     1,
  },
  // Kept for backward-compat references
  gold: {
    shadowColor:   '#000000',
    shadowOffset:  { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius:  6,
    elevation:     2,
  },
} as const;
