export interface CardData {
  id: string
  cerealId: string
  name: string
  set: string
  cardNumber: string
  variant: string
  releaseDate: string
  submittedBy: string
  population: string
  grade: number
  gradeLabel: string
  centering: number
  corners: number
  edges: number
  surface: number
  nfcId: string
  estimatedValue: string
  themeId: string
  dateGraded: string
  gradingNumber: string
  gradingTime: string
}

export const MOCK_CARDS: CardData[] = [
  {
    id: 'zn-001',
    cerealId: '#ZNQ-2024-00012345',
    name: 'LUMINOUS PHOENIX',
    set: 'Starfall Chase',
    cardNumber: 'SC-001',
    variant: 'Astral Gold',
    releaseDate: 'Aug 24, 2024',
    submittedBy: 'Zon Collector',
    population: '1 of 12',
    grade: 10,
    gradeLabel: 'GEM MINT',
    centering: 10,
    corners: 10,
    edges: 10,
    surface: 10,
    nfcId: '2345',
    estimatedValue: '$5,000 – $15,000',
    themeId: 'luminous-phoenix',
    dateGraded: 'May 20, 2024',
    gradingNumber: 'ZNQ-2024-00012345',
    gradingTime: '3 Days',
  },
  {
    id: 'zn-002',
    cerealId: '#ZNO-2023-00098765',
    name: 'COSMIC ECLIPSE',
    set: 'Nebula Series',
    cardNumber: 'NC-101',
    variant: 'Eclipse Purple',
    releaseDate: 'Jul 15, 2023',
    submittedBy: 'Nebula Collector',
    population: '1 of 8',
    grade: 10,
    gradeLabel: 'GEM MINT',
    centering: 10,
    corners: 10,
    edges: 10,
    surface: 10,
    nfcId: '8765',
    estimatedValue: '$1,000 – $2,500',
    themeId: 'cosmic-eclipse',
    dateGraded: 'Aug 1, 2023',
    gradingNumber: 'ZNO-2023-00098765',
    gradingTime: '5 Days',
  },
  {
    id: 'zn-003',
    cerealId: '#ZNO-2022-00045678',
    name: 'CELESTIAL WRAITH',
    set: 'Starfall Chase',
    cardNumber: 'SC-045',
    variant: 'Electric Blue',
    releaseDate: 'Nov 30, 2022',
    submittedBy: 'Zon Collector',
    population: '2 of 15',
    grade: 10,
    gradeLabel: 'GEM MINT',
    centering: 10,
    corners: 10,
    edges: 10,
    surface: 10,
    nfcId: '5678',
    estimatedValue: '$2,500 – $10,000',
    themeId: 'celestial-wraith',
    dateGraded: 'Dec 12, 2022',
    gradingNumber: 'ZNO-2022-00045678',
    gradingTime: '4 Days',
  },
  {
    id: 'zn-004',
    cerealId: '#ZNO-2024-00011223',
    name: 'EMBER DRAGON',
    set: 'Inferno Series',
    cardNumber: 'IN-007',
    variant: 'Blaze Orange',
    releaseDate: 'Mar 10, 2024',
    submittedBy: 'Inferno Hunter',
    population: '1 of 10',
    grade: 10,
    gradeLabel: 'GEM MINT',
    centering: 10,
    corners: 10,
    edges: 10,
    surface: 10,
    nfcId: '1223',
    estimatedValue: '$10,000 – $25,000',
    themeId: 'ember-dragon',
    dateGraded: 'Apr 2, 2024',
    gradingNumber: 'ZNO-2024-00011223',
    gradingTime: '3 Days',
  },
  {
    id: 'zn-005',
    cerealId: '#ZNO-2022-00000999',
    name: 'GOLDEN LEGEND',
    set: 'Legacy Collection',
    cardNumber: 'LC-001',
    variant: '24K Gold',
    releaseDate: 'Jan 1, 2024',
    submittedBy: 'Legacy Seeker',
    population: '1 of 5',
    grade: 10,
    gradeLabel: 'GEM MINT',
    centering: 10,
    corners: 10,
    edges: 10,
    surface: 10,
    nfcId: '0999',
    estimatedValue: '$25,000 – $100,000',
    themeId: 'golden-legend',
    dateGraded: 'Feb 14, 2024',
    gradingNumber: 'ZNO-2022-00000999',
    gradingTime: '2 Days',
  },
  {
    id: 'zn-006',
    cerealId: '#ZNO-2024-00000001',
    name: 'OMNIVERSE PRIME',
    set: 'Prime Core',
    cardNumber: 'PC-001',
    variant: 'Omni Rainbow',
    releaseDate: 'Apr 1, 2024',
    submittedBy: 'Prime Collector',
    population: '1 of 1',
    grade: 10,
    gradeLabel: 'GEM MINT',
    centering: 10,
    corners: 10,
    edges: 10,
    surface: 10,
    nfcId: '0001',
    estimatedValue: '$100,000+',
    themeId: 'omniverse-prime',
    dateGraded: 'Apr 15, 2024',
    gradingNumber: 'ZNO-2024-00000001',
    gradingTime: '1 Day',
  },
]

export function getCardById(id: string): CardData | undefined {
  return MOCK_CARDS.find(c => c.id === id)
}

export function searchCards(query: string): CardData[] {
  const q = query.toLowerCase()
  return MOCK_CARDS.filter(
    c =>
      c.name.toLowerCase().includes(q) ||
      c.cerealId.toLowerCase().includes(q) ||
      c.set.toLowerCase().includes(q)
  )
}

export const POPULATION_DATA = [
  { grade: '10 GEM MINT', count: 1,  max: 12, color: '#C9A54C' },
  { grade: '9 MINT',      count: 3,  max: 12, color: '#9CA3AF' },
  { grade: '8 NM-MT',     count: 4,  max: 12, color: '#9CA3AF' },
  { grade: '7 NEAR MINT', count: 2,  max: 12, color: '#9CA3AF' },
  { grade: '6 EX-MT',     count: 2,  max: 12, color: '#9CA3AF' },
  { grade: '5 AND BELOW', count: 0,  max: 12, color: '#4B5563' },
]

export const PROOF_IMAGES = [
  'FULL FRONT', 'FULL BACK', 'CORNER TOP LEFT', 'CORNER TOP RIGHT',
  'CORNER BOTTOM LEFT', 'CORNER BOTTOM RIGHT', 'EDGE LEFT', 'EDGE RIGHT', 'SURFACE CLOSE UP',
]
