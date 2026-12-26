import { chapters } from '../journey'
import { concepts, packs, startEnglish } from '../lessons'
import { deLocale } from './de'
import { esLocale } from './es'
import { frLocale } from './fr'
import { jaLocale } from './ja'
import { koLocale } from './ko'
import type { ConceptEntry, LocalePack, NativeLang, UiKey } from './types'
import { getNativePhonetic } from './phonetics'
import { getChartReading } from './charts'

export type { NativeLang, UiKey, LocalePack, ConceptEntry }

const enUi: Record<UiKey, string> = {
  learn: 'Learn',
  library: 'Library',
  battle: 'Battle',
  progress: 'Progress',
  flashcards: 'Smart Review',
  journey: 'Journey',
  levels: 'Levels',
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
  chooseMeaning: 'Choose the meaning',
  chooseLetter: 'Choose the missing letter',
  chooseLetters: 'Choose the missing letters',
  meaningQuiz: 'Meaning quiz',
  correct: 'Correct',
  reviewLabel: 'Let’s review',
  shieldDeduct: '-1 shield',
  protectedLabel: 'Protected',
  shieldEarned: '+1 shield!',
  continueBtn: 'Continue',
  finishBtn: 'Finish',
  swipeContinue: 'Swipe to continue',
  swipeFinish: 'Swipe to finish',
  nextLevel: 'Next level',
  journeyComplete: 'Journey complete',
  levelComplete: 'Level {n} complete',
  reviewInFlashcards: 'Review in Smart Review',
  outOfShields: 'Out of mistake shields',
  outOfShieldsDesc:
    'All 6 languages stay free. Practice 1 review word to earn +1 shield back, or unlock Unlimited Shields with Plus.',
  unlockUnlimited: 'Unlock Unlimited Shields',
  practiceOneWord: 'Practice 1 word (+1 Shield)',
  plusReviewBadge: '+1 shield review',
  searchPlaceholder: 'Search {lang} words',
  filterAll: 'All',
  filterSaved: 'Saved',
  filterPracticed: 'Practiced',
  filterReview: 'Review',
  noMatches: 'No matching words.',
  noReviewsDue: 'No reviews due. Keep practicing in Learn.',
  noSavedWords: 'Tap the bookmark on a card to save it here.',
  noPracticedYet: 'Your answered words will appear here.',
  startReview: 'Start review',
  chartTitle: '{lang} chart',
  kanaChart: 'Kana chart',
  practiceStreak: 'Practice streak',
  practiced: 'Practiced',
  spelled: 'Spelled',
  meaningUnderstood: 'Meaning understood',
  mastered: 'Mastered',
  masteryTip: 'Spell a word, choose its meaning, then spell it again at least a day later to master it.',
  daySingular: 'day',
  dayPlural: 'days',
  unlimited: 'Unlimited',
  shieldsCount: '{n}/5 shields',
  settingsTitle: 'Settings',
  learningDisplay: 'LEARNING & DISPLAY',
  firstLanguage: 'First language',
  voiceLabel: 'Voice',
  deviceDefault: 'Device default',
  lightLabel: 'Light',
  darkLabel: 'Dark',
  autoPlay: 'Auto-play',
  soundTouch: 'Sound & touch',
  iSpeak: 'I speak',
  iWantToLearn: 'I want to learn',
  learnLangBtn: 'Learn {lang}',
  chartBtn: '{lang} chart',
  streakSheetTitle: 'Streak & Shields',
  practicedToday: 'Practiced today',
  savedByFreeze: 'Saved by Freeze',
  practiceOneToday: 'Practice 1 word today',
  unlimitedShields: 'Unlimited Shields',
  mistakeShieldsCount: '{n} / 5 Mistake Shields',
  reviewToEarn: 'Review to earn +1',
  getUnlimited: 'Get Unlimited Shields',
  plusPlanTitle: 'RikoWord Plus',
  monthly: 'Monthly',
  yearly: 'Yearly',
  cancelAnytime: 'Cancel anytime',
  save33: 'Save 33%',
  sevenDayTrial: '7-day free trial',
  startTrialBtn: 'Start 7-day free trial · $39.99/yr',
  continueMonthlyBtn: 'Continue with Monthly · $4.99/mo',
  includedInPlus: 'INCLUDED IN PLUS',
  alwaysFree: 'ALWAYS FREE',
  signInTitle: 'Sign in to RikoWord',
  signInSub: 'Google, Phone, or Gmail',
  continueGuest: 'Continue as guest',
  difficultyTitle: 'Difficulty',
  speedRun: 'Speed Run',
  botBattle: 'Bot Battle',
  multiplayer: 'Multiplayer',
  leaderboard: 'Leaderboard',
  wordsOf: '{a} of {b} words',
  levelWord: 'Level',
  startWord: 'Start',
  resumeWord: 'Resume',
  everydayWords: 'Everyday words',
  aroundUs: 'Around us',
}

export const localePacks: Record<NativeLang, LocalePack> = {
  en: {
    id: 'en',
    name: 'English',
    englishName: 'English',
    ui: enUi,
    chapters,
    sharedClues: concepts.slice(0, startEnglish).map((c) => c[1]),
    journey: concepts
      .slice(startEnglish)
      .map((c, idx): ConceptEntry => [packs[0].entries[startEnglish + idx][0], c[1], c[2]]),
  },
  es: esLocale,
  fr: frLocale,
  de: deLocale,
  ja: jaLocale,
  ko: koLocale,
}

export const nativeOptions: readonly { id: NativeLang; name: string; englishName: string }[] = [
  { id: 'en', name: 'English', englishName: 'English' },
  { id: 'es', name: 'Español', englishName: 'Spanish' },
  { id: 'fr', name: 'Français', englishName: 'French' },
  { id: 'de', name: 'Deutsch', englishName: 'German' },
  { id: 'ja', name: '日本語', englishName: 'Japanese' },
  { id: 'ko', name: '한국어', englishName: 'Korean' },
]

export function resolveNative(lang?: string): NativeLang {
  return lang && lang in localePacks ? (lang as NativeLang) : 'en'
}

export function t(lang: string | undefined, key: UiKey, vars?: Record<string, string | number>) {
  const loc = localePacks[resolveNative(lang)]
  let text = loc.ui[key] ?? enUi[key]
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{${k}}`, String(v))
    }
  }
  return text
}

export function conceptText(nativeLang: string | undefined, index: number): {
  word: string
  clue: string
  example: string
} {
  const native = resolveNative(nativeLang)
  if (native === 'en' || index < 0 || index >= concepts.length) {
    return {
      word: packs[0].entries[index]?.[0] ?? '',
      clue: concepts[index]?.[1] ?? '',
      example: concepts[index]?.[2] ?? '',
    }
  }
  const loc = localePacks[native]
  if (index < startEnglish) {
    const nativePack = packs.find((p) => p.id === native)
    return {
      word: nativePack?.entries[index]?.[0] ?? packs[0].entries[index][0],
      clue: loc.sharedClues[index] ?? concepts[index][1],
      example: nativePack?.entries[index]?.[2] ?? concepts[index][2],
    }
  }
  const item = loc.journey[index - startEnglish]
  if (!item) {
    return {
      word: packs[0].entries[index][0],
      clue: concepts[index][1],
      example: concepts[index][2],
    }
  }
  return { word: item[0], clue: item[1], example: item[2] }
}

export function chapterName(nativeLang: string | undefined, index: number) {
  const loc = localePacks[resolveNative(nativeLang)]
  return loc.chapters[index] ?? chapters[index] ?? ''
}

export function nativePronunciation(
  nativeLang: string | undefined,
  targetLang: string,
  index: number,
) {
  return getNativePhonetic(resolveNative(nativeLang), targetLang, index)
}

export function chartReading(
  nativeLang: string | undefined,
  targetLang: string,
  tabIndex: number,
  cellIndex: number,
  fallback: string,
) {
  return getChartReading(resolveNative(nativeLang), targetLang, tabIndex, cellIndex, fallback)
}
