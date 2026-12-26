export type FluencyTier = {
  tier: 1 | 2 | 3
  title: string
  rangeLabel: string
  targetWords: number
  note?: string
}

export type LanguageFluency = {
  id: 'en' | 'es' | 'fr' | 'de' | 'ja' | 'ko'
  tiers: readonly [FluencyTier, FluencyTier, FluencyTier]
}

export const fluencyRoadmaps: Record<string, LanguageFluency> = {
  en: {
    id: 'en',
    tiers: [
      { tier: 1, title: 'Everyday conversation', rangeLabel: '~3,000–5,000 words', targetWords: 3000 },
      {
        tier: 2,
        title: 'Comfortable fluency',
        rangeLabel: '~6,000–7,000 words',
        targetWords: 6000,
        note: 'Work, news, movies',
      },
      { tier: 3, title: 'Advanced / near-native', rangeLabel: '~9,000–10,000+ words', targetWords: 10000 },
    ],
  },
  es: {
    id: 'es',
    tiers: [
      { tier: 1, title: 'Everyday conversation', rangeLabel: '~3,000–4,500 words', targetWords: 3000 },
      {
        tier: 2,
        title: 'Comfortable fluency',
        rangeLabel: '~5,000–8,000 words',
        targetWords: 6000,
        note: 'Work, news, movies',
      },
      { tier: 3, title: 'Advanced / near-native', rangeLabel: '~8,000–12,000 words', targetWords: 10000 },
    ],
  },
  fr: {
    id: 'fr',
    tiers: [
      { tier: 1, title: 'Everyday conversation', rangeLabel: '~3,000–4,500 words', targetWords: 3000 },
      {
        tier: 2,
        title: 'Comfortable fluency',
        rangeLabel: '~5,000–8,000 words',
        targetWords: 6000,
        note: 'Work, news, movies',
      },
      { tier: 3, title: 'Advanced / near-native', rangeLabel: '~8,000–12,000 words', targetWords: 10000 },
    ],
  },
  de: {
    id: 'de',
    tiers: [
      { tier: 1, title: 'Everyday conversation', rangeLabel: '~3,000–5,000 words', targetWords: 3000 },
      {
        tier: 2,
        title: 'Comfortable fluency',
        rangeLabel: '~5,000–8,000 words',
        targetWords: 6000,
        note: 'Work, news, movies',
      },
      { tier: 3, title: 'Advanced / near-native', rangeLabel: '~9,000–12,000 words', targetWords: 10000 },
    ],
  },
  ja: {
    id: 'ja',
    tiers: [
      {
        tier: 1,
        title: 'Everyday conversation',
        rangeLabel: '~3,000–3,750 words',
        targetWords: 3000,
        note: 'JLPT N3',
      },
      {
        tier: 2,
        title: 'Comfortable fluency',
        rangeLabel: '~6,000 words',
        targetWords: 6000,
        note: 'JLPT N2 · ~1,000 kanji · Work, news, movies',
      },
      {
        tier: 3,
        title: 'Advanced / near-native',
        rangeLabel: '~10,000 words',
        targetWords: 10000,
        note: 'JLPT N1 · ~2,000 kanji',
      },
    ],
  },
  ko: {
    id: 'ko',
    tiers: [
      {
        tier: 1,
        title: 'Everyday conversation',
        rangeLabel: '~3,000–4,500 words',
        targetWords: 3000,
        note: 'TOPIK 3–4',
      },
      {
        tier: 2,
        title: 'Comfortable fluency',
        rangeLabel: '~6,000–8,000 words',
        targetWords: 6000,
        note: 'TOPIK 5–6 · Work, news, movies',
      },
      { tier: 3, title: 'Advanced / near-native', rangeLabel: '~10,000+ words', targetWords: 10000 },
    ],
  },
}

export function getFluencyRoadmap(lang: string): LanguageFluency {
  return fluencyRoadmaps[lang] ?? fluencyRoadmaps.en
}
