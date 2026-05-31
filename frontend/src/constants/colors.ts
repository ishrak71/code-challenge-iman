export const COLORS = {
  brand: {
    primary:        '#6366f1',
    primaryHover:   '#4f52d9',
    secondary:      '#a855f7',
    secondaryHover: '#9333ea',
    sky:            '#38bdf8',
  },

  background: {
    base:     '#0d0d1a',
    gradient: ['#0d0d1a', '#1a1040', '#0d1f3c', '#12002a'] as const,
  },

  glass: {
    bg:           'rgba(255, 255, 255, 0.07)',
    bgHover:      'rgba(255, 255, 255, 0.10)',
    border:       'rgba(255, 255, 255, 0.14)',
    borderInput:  'rgba(255, 255, 255, 0.15)',
    borderHover:  'rgba(255, 255, 255, 0.30)',
    borderActive: 'rgba(99, 102, 241, 0.70)',
    inset:        'rgba(255, 255, 255, 0.18)',
  },

  glow: {
    indigo: 'rgba(99, 102, 241, 0.18)',
    purple: 'rgba(168, 85, 247, 0.15)',
    blue:   'rgba(59, 130, 246, 0.12)',
  },

  text: {
    primary:     '#ffffff',
    label:       'rgba(255, 255, 255, 0.75)',
    subtitle:    'rgba(255, 255, 255, 0.55)',
    description: 'rgba(255, 255, 255, 0.50)',
    placeholder: 'rgba(255, 255, 255, 0.38)',
    dim:         'rgba(255, 255, 255, 0.40)',
    muted:       'rgba(255, 255, 255, 0.35)',
  },

  error: {
    bg:     'rgba(239, 68, 68, 0.15)',
    border: 'rgba(239, 68, 68, 0.35)',
    text:   '#fca5a5',
    base:   '#f87171',
  },

  shadow: {
    card:        'rgba(0, 0, 0, 0.45)',
    brand:       'rgba(99, 102, 241, 0.50)',
    button:      'rgba(99, 102, 241, 0.45)',
    buttonHover: 'rgba(99, 102, 241, 0.60)',
  },
} as const
