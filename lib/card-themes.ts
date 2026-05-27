export interface CardTheme {
  id: string
  primaryColor: string
  secondaryColor: string
  glowColor: string
  particleColor: string
  bgFrom: string
  bgTo: string
  ringColors: string[]
}

export const CARD_THEMES: Record<string, CardTheme> = {
  'luminous-phoenix': {
    id: 'luminous-phoenix',
    primaryColor: '#FF8C00',
    secondaryColor: '#FFD700',
    glowColor: 'rgba(255,140,0,0.65)',
    particleColor: '#FFAA00',
    bgFrom: '#1a0800',
    bgTo: '#000000',
    ringColors: ['#FF8C00','#FFD700','#FF6B35'],
  },
  'cosmic-eclipse': {
    id: 'cosmic-eclipse',
    primaryColor: '#9B59FF',
    secondaryColor: '#6C3483',
    glowColor: 'rgba(155,89,255,0.65)',
    particleColor: '#BB86FF',
    bgFrom: '#0d0020',
    bgTo: '#000000',
    ringColors: ['#9B59FF','#6C3483','#C39AFF'],
  },
  'celestial-wraith': {
    id: 'celestial-wraith',
    primaryColor: '#00BFFF',
    secondaryColor: '#0052CC',
    glowColor: 'rgba(0,191,255,0.65)',
    particleColor: '#66D9FF',
    bgFrom: '#000d1a',
    bgTo: '#000000',
    ringColors: ['#00BFFF','#0052CC','#66D9FF'],
  },
  'ember-dragon': {
    id: 'ember-dragon',
    primaryColor: '#FF4500',
    secondaryColor: '#FF1744',
    glowColor: 'rgba(255,69,0,0.65)',
    particleColor: '#FF7043',
    bgFrom: '#1a0500',
    bgTo: '#000000',
    ringColors: ['#FF4500','#FF1744','#FF6B35'],
  },
  'verdant-guardian': {
    id: 'verdant-guardian',
    primaryColor: '#00E676',
    secondaryColor: '#00897B',
    glowColor: 'rgba(0,230,118,0.65)',
    particleColor: '#69F0AE',
    bgFrom: '#001a0d',
    bgTo: '#000000',
    ringColors: ['#00E676','#00897B','#69F0AE'],
  },
  'thunder-titan': {
    id: 'thunder-titan',
    primaryColor: '#00B4D8',
    secondaryColor: '#0077B6',
    glowColor: 'rgba(0,180,216,0.65)',
    particleColor: '#48CAE4',
    bgFrom: '#00091a',
    bgTo: '#000000',
    ringColors: ['#00B4D8','#0077B6','#48CAE4'],
  },
  'golden-legend': {
    id: 'golden-legend',
    primaryColor: '#FFD700',
    secondaryColor: '#C9A54C',
    glowColor: 'rgba(255,215,0,0.65)',
    particleColor: '#FFE066',
    bgFrom: '#1a1200',
    bgTo: '#000000',
    ringColors: ['#FFD700','#C9A54C','#FFEF80'],
  },
  'omniverse-prime': {
    id: 'omniverse-prime',
    primaryColor: '#FF00FF',
    secondaryColor: '#00FFFF',
    glowColor: 'rgba(255,0,255,0.5)',
    particleColor: '#FF66FF',
    bgFrom: '#0d001a',
    bgTo: '#000000',
    ringColors: ['#FF00FF','#00FFFF','#FFD700','#00FF88'],
  },
}

export function getTheme(id: string): CardTheme {
  return CARD_THEMES[id] ?? CARD_THEMES['luminous-phoenix']
}

export const DEFAULT_THEME = CARD_THEMES['luminous-phoenix']
