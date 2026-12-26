import type { NativeLang } from './types'

// Localized chart cell readings when the learner's First Language differs from the target chart.
// Each array mirrors the exact cell indices of `charts[targetLang][tabIndex][1]`.
const enTab0: Record<Exclude<NativeLang, 'en'>, readonly string[]> = {
  es: [
    'éi', 'bi', 'si', 'di', 'i', 'ef', 'yi', 'éich', 'ái', 'yéi', 'kéi', 'el', 'em',
    'en', 'óu', 'pi', 'kiú', 'ar', 'es', 'ti', 'iú', 'vi', 'dábl-iu', 'eks', 'uái', 'zi',
  ],
  fr: [
    'é', 'bi', 'si', 'di', 'i', 'èf', 'dji', 'ètch', 'aï', 'djé', 'ké', 'èl', 'èm',
    'èn', 'ô', 'pi', 'kyou', 'ar', 'ès', 'ti', 'you', 'vi', 'deubl-u', 'èks', 'ouaï', 'zi',
  ],
  de: [
    'eh', 'bih', 'ßih', 'dih', 'ih', 'ef', 'dschih', 'ehtsch', 'ei', 'dscheh', 'keh', 'el', 'em',
    'en', 'oh', 'pih', 'kjuh', 'ar', 'es', 'tih', 'juh', 'wih', 'dabəl-ju', 'eks', 'wei', 'sih',
  ],
  ja: [
    'エイ', 'ビー', 'シー', 'ディー', 'イー', 'エフ', 'ジー', 'エイチ', 'アイ', 'ジェイ', 'ケイ', 'エル', 'エム',
    'エヌ', 'オー', 'ピー', 'キュー', 'アール', 'エス', 'ティー', 'ユー', 'ヴィー', 'ダブリュ', 'エックス', 'ワイ', 'ジー',
  ],
  ko: [
    '에이', '비', '씨', '디', '이', '에프', '지', '에이치', '아이', '제이', '케이', '엘', '엠',
    '엔', '오', '피', '큐', '알', '에스', '티', '유', '브이', '더블유', '엑스', '와이', '지',
  ],
}

const enTab1: Record<Exclude<NativeLang, 'en'>, readonly string[]> = {
  es: [
    'chip', 'ship', 'zin', 'wen', 'fóun', 'ring', 'bak', 'kuís', 'nóu', 'ráit',
    'si', 'it', 'mun', 'réin', 'bóut', 'déi', 'kláud', 'kóin', 'star', 'jer',
  ],
  fr: [
    'tchip', 'chip', 'thine', 'ouène', 'fône', 'ring', 'bak', 'kouiz', 'nô', 'raït',
    'si', 'ite', 'moune', 'rène', 'bôte', 'dé', 'klaoud', 'koïn', 'star', 'heur',
  ],
  de: [
    'tschip', 'schip', 'thin', 'wen', 'fohn', 'ring', 'bäk', 'kwis', 'noh', 'rait',
    'ßih', 'iht', 'muhn', 'rehn', 'boht', 'deh', 'klaud', 'koin', 'star', 'hör',
  ],
  ja: [
    'チップ', 'シップ', 'スィン', 'ウェン', 'フォン', 'リング', 'バック', 'クイズ', 'ノウ', 'ライト',
    'シー', 'イート', 'ムーン', 'レイン', 'ボウト', 'デイ', 'クラウド', 'コイン', 'スター', 'ハー',
  ],
  ko: [
    '칩', '십', '씬', '웬', '폰', '링', '백', '퀴즈', '노우', '라이트',
    '씨', '이트', '문', '레인', '보트', '데이', '클라우드', '코인', '스타', '허',
  ],
}

const esTab0: Record<Exclude<NativeLang, 'es'>, readonly string[]> = {
  en: [
    'ah', 'beh', 'seh', 'deh', 'eh', 'eh-feh', 'heh', 'ah-cheh', 'ee', 'hoh-tah', 'kah', 'eh-leh', 'eh-meh',
    'eh-neh', 'eh-nyeh', 'oh', 'peh', 'koo', 'eh-rreh', 'eh-seh', 'teh', 'oo', 'oo-veh', 'doh-bleh', 'eh-kees', 'yeh', 'seh-tah',
  ],
  fr: [
    'a', 'bé', 'sé', 'dé', 'é', 'é-fé', 'khé', 'a-tché', 'i', 'kho-ta', 'ka', 'é-lé', 'é-mé',
    'é-né', 'é-nyé', 'o', 'pé', 'kou', 'é-rré', 'é-sé', 'té', 'ou', 'ou-vé', 'do-blé', 'é-kiss', 'yé', 'sé-ta',
  ],
  de: [
    'a', 'be', 'ße', 'de', 'e', 'e-fe', 'che', 'a-tsche', 'i', 'cho-ta', 'ka', 'e-le', 'e-me',
    'e-ne', 'e-nje', 'o', 'pe', 'ku', 'e-rre', 'e-ße', 'te', 'u', 'u-we', 'do-ble', 'e-kiß', 'je', 'ße-ta',
  ],
  ja: [
    'ア', 'ベ', 'セ', 'デ', 'エ', 'エフェ', 'ヘ', 'アチェ', 'イ', 'ホタ', 'カ', 'エレ', 'エメ',
    'エネ', 'エニェ', 'オ', 'ペ', 'ク', 'エレ', 'エセ', 'テ', 'ウ', 'ウベ', 'ドブレ', 'エキス', 'イェ', 'セタ',
  ],
  ko: [
    '아', '베', '세', '데', '에', '에페', '헤', '아체', '이', '호타', '카', '엘레', '에메',
    '에네', '에녜', '오', '페', '쿠', '에레', '에세', '테', '우', '우베', '도블레', '에키스', '예', '세타',
  ],
}

const esTab1: Record<Exclude<NativeLang, 'es'>, readonly string[]> = {
  en: [
    'ahr-bol', 'kah-feh', 'ree-oh', 'ah-vyon', 'too', 'goo-eh', 'nee-nyo', 'noh-cheh', 'yoo-vyah',
    'peh-rro', 'keh-soh', 'gee-ah', 'seh-roh', 'syeh-loh', 'hen-teh',
  ],
  fr: [
    'ar-bol', 'ka-fé', 'ri-o', 'a-vyon', 'tou', 'goué', 'ni-nyo', 'no-tché', 'you-vya',
    'pé-rro', 'ké-so', 'gui-a', 'sé-ro', 'syé-lo', 'khén-té',
  ],
  de: [
    'ar-bol', 'ka-fe', 'ri-o', 'a-wjon', 'tu', 'gwe', 'ni-njo', 'no-tsche', 'ju-wja',
    'pe-rro', 'ke-ßo', 'gi-a', 'ße-ro', 'ßje-lo', 'chen-te',
  ],
  ja: [
    'アルボル', 'カフェ', 'リオ', 'アビオン', 'トゥ', 'グエ', 'ニーニョ', 'ノチェ', 'ユビア',
    'ペロ', 'ケソ', 'ギア', 'セロ', 'シエロ', 'ヘンテ',
  ],
  ko: [
    '아르볼', '카페', '리오', '아비온', '투', '구에', '니뇨', '노체', '유비아',
    '페로', '케소', '기아', '세로', '시에로', '헨테',
  ],
}

const frTab0: Record<Exclude<NativeLang, 'fr'>, readonly string[]> = {
  en: [
    'ah', 'bay', 'say', 'day', 'uh', 'ef', 'zhay', 'ahsh', 'ee', 'zhee', 'kah', 'el', 'em',
    'en', 'oh', 'pay', 'koo', 'air', 'es', 'tay', 'oo', 'vay', 'doobl-v', 'eeks', 'ee-grek', 'zed',
  ],
  es: [
    'a', 'be', 'se', 'de', 'e', 'ef', 'ye', 'ash', 'i', 'yi', 'ka', 'el', 'em',
    'en', 'o', 'pe', 'kiu', 'er', 'es', 'te', 'u', 've', 'dubl-ve', 'iks', 'i-grek', 'zed',
  ],
  de: [
    'a', 'be', 'ße', 'de', 'ö', 'ef', 'sche', 'asch', 'i', 'schi', 'ka', 'el', 'em',
    'en', 'o', 'pe', 'kü', 'är', 'es', 'te', 'ü', 'we', 'dubl-we', 'iks', 'i-grek', 'säd',
  ],
  ja: [
    'ア', 'ベ', 'セ', 'デ', 'ウ', 'エフ', 'ジェ', 'アシュ', 'イ', 'ジ', 'カ', 'エル', 'エム',
    'エヌ', 'オ', 'ペ', 'キュ', 'エル', 'エス', 'テ', 'ユ', 'ヴェ', 'ドゥブル', 'イクス', 'イグレク', 'ゼド',
  ],
  ko: [
    '아', '베', '세', '데', '으', '에프', '제', '아쉬', '이', '지', '카', '엘', '엠',
    '엔', '오', '페', '퀴', '에르', '에스', '테', '위', '베', '두블베', '익스', '이그렉', '제드',
  ],
}

const frTab1: Record<Exclude<NativeLang, 'fr'>, readonly string[]> = {
  en: [
    'ay-tay', 'mehr', 'fet', 'lah', 'ahzh', 'gar-son', 'oo', 'soor', 'eel', 'kur',
    'zhoor', 'zhohn', 'oh', 'wah-zoh', 'flur', 'ah-vyon', 'blahn', 'mah-tan', 'shah', 'mon-tahn',
  ],
  es: [
    'e-té', 'mer', 'fet', 'la', 'ash', 'gar-són', 'u', 'sur', 'il', 'kor',
    'yur', 'yón', 'o', 'ua-zó', 'flor', 'a-vión', 'blan', 'ma-tán', 'sha', 'mon-táñ',
  ],
  de: [
    'e-te', 'mär', 'fät', 'la', 'asch', 'gar-ßõ', 'u', 'ßür', 'il', 'kör',
    'schur', 'schon', 'o', 'wa-so', 'flör', 'a-wjõ', 'blã', 'ma-tã', 'scha', 'mõ-tanj',
  ],
  ja: [
    'エテ', 'メール', 'フェット', 'ラ', 'アージュ', 'ギャルソン', 'ウ', 'シュール', 'イル', 'クール',
    'ジュール', 'ジョーヌ', 'オ', 'ワゾー', 'フルール', 'アヴィオン', 'ブラン', 'マタン', 'シャ', 'モンターニュ',
  ],
  ko: [
    '에테', '메르', '페트', '라', '아주', '가르송', '우', '쉬르', '일', '쾨르',
    '주르', '존', '오', '와조', '플뢰르', '아비옹', '블랑', '마탱', '샤', '몽타뉴',
  ],
}

const deTab0: Record<Exclude<NativeLang, 'de'>, readonly string[]> = {
  en: [
    'ah', 'bay', 'tsay', 'day', 'ay', 'ef', 'gay', 'hah', 'ee', 'yot', 'kah', 'el', 'em',
    'en', 'oh', 'pay', 'koo', 'air', 'es', 'tay', 'oo', 'fow', 'vay', 'iks', 'ip-see', 'tset',
    'eh', 'uh', 'oo-uml', 'es-tset',
  ],
  es: [
    'a', 'be', 'tse', 'de', 'e', 'ef', 'gue', 'ja', 'i', 'yot', 'ka', 'el', 'em',
    'en', 'o', 'pe', 'ku', 'er', 'es', 'te', 'u', 'fau', 've', 'iks', 'ip-si', 'tset',
    'e', 'oe', 'iu', 'es-tset',
  ],
  fr: [
    'a', 'bé', 'tsé', 'dé', 'é', 'èf', 'gué', 'ha', 'i', 'yot', 'ka', 'èl', 'èm',
    'èn', 'o', 'pé', 'kou', 'èr', 'ès', 'té', 'ou', 'faou', 'vé', 'iks', 'ip-si', 'tsèt',
    'è', 'eu', 'u', 'ès-tsèt',
  ],
  ja: [
    'アー', 'ベー', 'ツェー', 'デー', 'エー', 'エフ', 'ゲー', 'ハー', 'イー', 'ヨット', 'カー', 'エル', 'エム',
    'エン', 'オー', 'ペー', 'クー', 'エル', 'エス', 'テー', 'ウー', 'ファオ', 'ヴェー', 'イクス', 'イプス', 'ツェト',
    'エー', 'ウー', 'ユー', 'エスツェト',
  ],
  ko: [
    '아', '베', '체', '데', '에', '에프', '게', '하', '이', '요트', '카', '엘', '엠',
    '엔', '오', '페', '쿠', '에르', '에스', '테', '우', '파오', '베', '익스', '입실론', '체트',
    '에', '외', '위', '에스체트',
  ],
}

const deTab1: Record<Exclude<NativeLang, 'de'>, readonly string[]> = {
  en: [
    'ep-fel', 'uf-nen', 'oo-ber', 'shtrah-suh', 'bookh', 'shnay', 'shpayt', 'shtern',
    'mine', 'fleegt', 'noy', 'boy-muh', 'hows', 'kvahl', 'zitst',
  ],
  es: [
    'ép-fel', 'óf-nen', 'ú-ber', 'shtrá-se', 'buj', 'shné', 'shpét', 'shtern',
    'máin', 'flikt', 'noi', 'bói-me', 'jáus', 'kval', 'zitst',
  ],
  fr: [
    'èp-feul', 'euf-neun', 'u-beur', 'chtra-sseu', 'boukh', 'chné', 'chpèt', 'chtèrn',
    'maïne', 'flikt', 'noï', 'boï-meu', 'haousse', 'kval', 'zitst',
  ],
  ja: [
    'エプフェル', 'エフネン', 'ユーバー', 'シュトラーセ', 'ブーフ', 'シュネー', 'シュペート', 'シュテルン',
    'マイン', 'フリークト', 'ノイ', 'ボイメ', 'ハウス', 'クヴァール', 'ジッツト',
  ],
  ko: [
    '에프펠', '외프넨', '위버', '슈트라세', '부흐', '슈네', '슈페트', '슈테른',
    '마인', '플리크트', '노이', '보이메', '하우스', '크발', '지츠트',
  ],
}

const romajiToKo: Record<string, string> = {
  a: '아', i: '이', u: '우', e: '에', o: '오',
  ka: '카', ki: '키', ku: '쿠', ke: '케', ko: '코',
  sa: '사', shi: '시', su: '스', se: '세', so: '소',
  ta: '타', chi: '치', tsu: '츠', te: '테', to: '토',
  na: '나', ni: '니', nu: '누', ne: '네', no: '노',
  ha: '하', hi: '히', fu: '후', he: '헤', ho: '호',
  ma: '마', mi: '미', mu: '무', me: '메', mo: '모',
  ya: '야', yu: '유', yo: '요',
  ra: '라', ri: '리', ru: '루', re: '레', ro: '로',
  wa: '와', wo: '오', n: '응',
  ga: '가', gi: '기', gu: '구', ge: '게', go: '고',
  za: '자', ji: '지', zu: '즈', ze: '제', zo: '조',
  da: '다', de: '데', do: '도',
  ba: '바', bi: '비', bu: '부', be: '베', bo: '보',
  pa: '파', pi: '피', pu: '푸', pe: '페', po: '포',
}

const koLettersJa: readonly string[] = [
  'ク/グ', 'ン', 'ト/ド', 'ル/リ', 'ム', 'プ/ブ', 'ス', 'ン', 'チュ/ジュ', 'チュ',
  'ク', 'ト', 'プ', 'フ', '',
  'ック', 'ット', 'ップ', 'ッス', 'ッチュ',
  'ア', 'ヤ', 'オ', 'ヨ', 'オ', 'ヨ', 'ウ', 'ユ', 'ウ', 'イ',
  'エ', 'イェ', 'エ', 'イェ', 'ワ', 'ウェ', 'ウェ', 'ウォ', 'ウェ', 'ウィ', 'ウイ',
]

const koSyllablesJa: readonly string[] = [
  'ガ', 'ゴ', 'ゴ', 'グ', 'ギ',
  'ナ', 'ノ', 'ノ', 'ヌ', 'ニ',
  'ダ', 'ド', 'ド', 'ドゥ', 'ディ',
  'ラ', 'ロ', 'ロ', 'ル', 'リ',
  'マ', 'モ', 'モ', 'ム', 'ミ',
  'バ', 'ボ', 'ボ', 'ブ', 'ビ',
  'サ', 'ソ', 'ソ', 'ス', 'シ',
  'ア', 'オ', 'オ', 'ウ', 'イ',
  'ジャ', 'ジョ', 'ジョ', 'ジュ', 'ジ',
  'チャ', 'チョ', 'チョ', 'チュ', 'チ',
  'カ', 'コ', 'コ', 'ク', 'キ',
  'タ', 'ト', 'ト', 'トゥ', 'ティ',
  'パ', 'ポ', 'ポ', 'プ', 'ピ',
  'ハ', 'ホ', 'ホ', 'フ', 'ヒ',
]

const localizedCharts: Record<
  string,
  readonly [Partial<Record<NativeLang, readonly string[]>>, Partial<Record<NativeLang, readonly string[]>>]
> = {
  en: [enTab0, enTab1],
  es: [esTab0, esTab1],
  fr: [frTab0, frTab1],
  de: [deTab0, deTab1],
}

export function getChartReading(
  native: NativeLang,
  targetLang: string,
  tabIndex: number,
  cellIndex: number,
  fallback: string,
): string {
  if (native === targetLang) return fallback
  if (targetLang === 'ja' && native === 'ko') {
    return romajiToKo[fallback] ?? fallback
  }
  if (targetLang === 'ko' && native === 'ja') {
    const arr = tabIndex === 0 ? koLettersJa : koSyllablesJa
    return arr[cellIndex] || fallback
  }
  const table = localizedCharts[targetLang]?.[tabIndex]?.[native]
  return table?.[cellIndex] || fallback
}
