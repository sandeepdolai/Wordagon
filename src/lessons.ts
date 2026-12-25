import { words } from './content'
import { journeyEntries } from './journey'
const shared = [
  [
    'plane',
    'A vehicle with wings that flies through the sky.',
    'The plane flies above the clouds.',
  ],
  ['apple', 'A round fruit with a crisp bite and a core.', 'I eat an apple.'],
  ['mountain', 'A high, steep rise in the land.', 'The mountain is covered in snow.'],
  ['umbrella', 'A folding cover that keeps the rain off you.', 'I open my umbrella.'],
  ['fish', 'An animal that swims and breathes through gills.', 'A fish swims in the river.'],
  ['flower', 'The colorful part of a plant that often smells sweet.', 'The flower smells sweet.'],
  ['house', 'A building where people live.', 'Our house has a red roof.'],
  ['moon', 'The natural satellite that orbits Earth.', 'The moon shines at night.'],
  ['boat', 'A small vessel that travels on water.', 'The boat crosses the lake.'],
  ['tree', 'A tall plant with a woody trunk and branches.', 'A bird sits in the tree.'],
  ['book', 'A set of pages bound together for reading.', 'I read a book.'],
  ['rainbow', 'An arc of colors in the sky after rain.', 'A rainbow appears after the rain.'],
] as const
export type Scene = (typeof shared)[number][0] | number
export const startEnglish = shared.length
export const concepts: readonly (readonly [Scene, string, string])[] = [
  ...shared,
  ...words.map(({ clue }, i) => [i, clue, journeyEntries[i][2]] as const),
]
export function journeyPlan(lang: string) {
  const english = lang === 'en'
  const start = english ? startEnglish : 0,
    length = english ? words.length : shared.length
  const size = english ? 10 : 6
  return { start, length, size, levels: Math.ceil(length / size) }
}
export const deckFor = (lang: string) => (lang === 'en' ? concepts : shared)
type Pack = {
  id: string
  locale: string
  name: string
  englishName: string
  glyph: string
  color: string
  alphabet: string
  entries: [string, string, string][]
}
// Each language supplies the word, its reading, and an example for each concept in order.
export const packs: Pack[] = [
  {
    id: 'en',
    locale: 'en-US',
    name: 'English',
    englishName: 'English',
    glyph: 'Aa',
    color: '#2F80ED',
    alphabet: 'abcdefghijklmnopqrstuvwxyz',
    entries: [
      ['airplane', '/ˈer.pleɪn/', 'The airplane flies above the clouds.'],
      ['apple', '/ˈæp.əl/', 'I eat an apple.'],
      ['mountain', '/ˈmaʊn.tən/', 'The mountain is covered in snow.'],
      ['umbrella', '/ʌmˈbrel.ə/', 'I open my umbrella.'],
      ['fish', '/fɪʃ/', 'A fish swims in the river.'],
      ['flower', '/ˈflaʊ.ɚ/', 'The flower smells sweet.'],
      ['house', '/haʊs/', 'Our house has a red roof.'],
      ['moon', '/muːn/', 'The moon shines at night.'],
      ['boat', '/boʊt/', 'The boat crosses the lake.'],
      ['tree', '/triː/', 'A bird sits in the tree.'],
      ['book', '/bʊk/', 'I read a book.'],
      ['rainbow', '/ˈreɪn.boʊ/', 'A rainbow appears after the rain.'],
      ...journeyEntries,
    ],
  },
  {
    id: 'es',
    locale: 'es-ES',
    name: 'Español',
    englishName: 'Spanish',
    glyph: 'Ñ',
    color: '#F0443A',
    alphabet: 'abcdefghijklmnñopqrstuvwxyzáéíóúü',
    entries: [
      ['avión', '/aˈbjon/', 'El avión vuela sobre las nubes.'],
      ['manzana', '/manˈθana/', 'Como una manzana.'],
      ['montaña', '/monˈtaɲa/', 'La montaña está cubierta de nieve.'],
      ['paraguas', '/paˈɾaɡwas/', 'Abro mi paraguas.'],
      ['pez', '/peθ/', 'Un pez nada en el río.'],
      ['flor', '/floɾ/', 'La flor tiene un aroma dulce.'],
      ['casa', '/ˈkasa/', 'Nuestra casa tiene un techo rojo.'],
      ['luna', '/ˈluna/', 'La luna brilla por la noche.'],
      ['barco', '/ˈbaɾko/', 'El barco cruza el lago.'],
      ['árbol', '/ˈaɾbol/', 'Un pájaro está posado en el árbol.'],
      ['libro', '/ˈlibɾo/', 'Leo un libro.'],
      ['arcoíris', '/aɾkoˈiɾis/', 'Aparece un arcoíris después de la lluvia.'],
    ],
  },
  {
    id: 'fr',
    locale: 'fr-FR',
    name: 'Français',
    englishName: 'French',
    glyph: 'Ç',
    color: '#9963d4',
    alphabet: 'abcdefghijklmnopqrstuvwxyzàâçéèêëîïôùûü',
    entries: [
      ['avion', '/a.vjɔ̃/', 'L’avion vole au-dessus des nuages.'],
      ['pomme', '/pɔm/', 'Je mange une pomme.'],
      ['montagne', '/mɔ̃.taɲ/', 'La montagne est couverte de neige.'],
      ['parapluie', '/pa.ʁa.plɥi/', 'J’ouvre mon parapluie.'],
      ['poisson', '/pwa.sɔ̃/', 'Un poisson nage dans la rivière.'],
      ['fleur', '/flœʁ/', 'La fleur a un parfum doux.'],
      ['maison', '/mɛ.zɔ̃/', 'Notre maison a un toit rouge.'],
      ['lune', '/lyn/', 'La lune brille la nuit.'],
      ['bateau', '/ba.to/', 'Le bateau traverse le lac.'],
      ['arbre', '/aʁbʁ/', 'Un oiseau est perché dans l’arbre.'],
      ['livre', '/livʁ/', 'Je lis un livre.'],
      ['arc-en-ciel', '/aʁ.kɑ̃.sjɛl/', 'Un arc-en-ciel apparaît après la pluie.'],
    ],
  },
  {
    id: 'ja',
    locale: 'ja-JP',
    name: '日本語',
    englishName: 'Japanese',
    glyph: 'あ',
    color: '#D96BD0',
    alphabet:
      'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん',
    entries: [
      ['ひこうき', 'hikōki', 'ひこうきが雲の上を飛んでいます。'],
      ['りんご', 'ringo', 'りんごを食べます。'],
      ['やま', 'yama', 'やまは雪で覆われています。'],
      ['かさ', 'kasa', 'かさを開きます。'],
      ['さかな', 'sakana', '川でさかなが泳いでいます。'],
      ['はな', 'hana', 'はなは甘い香りがします。'],
      ['いえ', 'ie', '私たちのいえの屋根は赤いです。'],
      ['つき', 'tsuki', '夜につきが輝きます。'],
      ['ふね', 'fune', 'ふねが湖を渡ります。'],
      ['き', 'ki', 'きに鳥がとまっています。'],
      ['ほん', 'hon', 'ほんを読みます。'],
      ['にじ', 'niji', '雨のあとににじが出ます。'],
    ],
  },
  {
    id: 'de',
    locale: 'de-DE',
    name: 'Deutsch',
    englishName: 'German',
    glyph: 'ß',
    color: '#e9a208',
    alphabet: 'abcdefghijklmnopqrstuvwxyzäöüß',
    entries: [
      ['Flugzeug', '/ˈfluːk.tsɔʏk/', 'Das Flugzeug fliegt über den Wolken.'],
      ['Apfel', '/ˈapfəl/', 'Ich esse einen Apfel.'],
      ['Berg', '/bɛʁk/', 'Der Berg ist mit Schnee bedeckt.'],
      ['Regenschirm', '/ˈʁeːɡənˌʃɪʁm/', 'Ich öffne meinen Regenschirm.'],
      ['Fisch', '/fɪʃ/', 'Ein Fisch schwimmt im Fluss.'],
      ['Blume', '/ˈbluːmə/', 'Die Blume duftet süß.'],
      ['Haus', '/haʊs/', 'Unser Haus hat ein rotes Dach.'],
      ['Mond', '/moːnt/', 'Der Mond scheint in der Nacht.'],
      ['Boot', '/boːt/', 'Das Boot fährt über den See.'],
      ['Baum', '/baʊm/', 'Ein Vogel sitzt im Baum.'],
      ['Buch', '/buːx/', 'Ich lese ein Buch.'],
      ['Regenbogen', '/ˈʁeːɡənˌboːɡən/', 'Nach dem Regen erscheint ein Regenbogen.'],
    ],
  },
  {
    id: 'ko',
    locale: 'ko-KR',
    name: '한국어',
    englishName: 'Korean',
    glyph: '한',
    color: '#3CC76A',
    alphabet:
      '가나다라마바사아자차카타파하거너더러머버서어저처커터퍼허기니디리미비시이지치키티피히',
    entries: [
      ['비행기', 'bihaenggi', '비행기가 구름 위를 날아요.'],
      ['사과', 'sagwa', '사과를 먹어요.'],
      ['산', 'san', '산이 눈으로 덮여 있어요.'],
      ['우산', 'usan', '우산을 펴요.'],
      ['물고기', 'mulgogi', '물고기가 강에서 헤엄쳐요.'],
      ['꽃', 'kkot', '꽃에서 달콤한 향기가 나요.'],
      ['집', 'jip', '우리 집 지붕은 빨간색이에요.'],
      ['달', 'dal', '밤에 달이 빛나요.'],
      ['배', 'bae', '배가 호수를 건너요.'],
      ['나무', 'namu', '새가 나무에 앉아 있어요.'],
      ['책', 'chaek', '책을 읽어요.'],
      ['무지개', 'mujigae', '비가 온 뒤에 무지개가 떠요.'],
    ],
  },
]
export const levels = ['Easy', 'Medium', 'Hard']
export const kana = [
  'あいうえお',
  'かきくけこ',
  'さしすせそ',
  'たちつてと',
  'なにぬねの',
  'はひふへほ',
  'まみむめも',
  'や ゆ よ',
  'らりるれろ',
  'わ   を',
  'ん    ',
  'がぎぐげご',
  'ざじずぜぞ',
  'だぢづでど',
  'ばびぶべぼ',
  'ぱぴぷぺぽ',
].join('')
export const roman =
  'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya - yu - yo ra ri ru re ro wa - - - wo n - - - - ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po'.split(
    ' ',
  )
