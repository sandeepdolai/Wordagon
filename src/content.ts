export type Word = { text: string; clue: string; gap: number }
const rows: [string, string, number?][] = [
  ['Joyful', 'Feeling or showing happiness.', 3],
  ['Curious', 'Eager to discover something.', 4],
  ['Patient', 'Able to wait calmly.', 2],
  ['Creative', 'Able to produce original ideas.', 3],
  ['Grateful', 'Feeling thankful.', 3],
  ['Resilient', 'Able to recover from difficulty.', 4],
  ['Ambitious', 'Determined to succeed.', 3],
  ['Generous', 'Willing to give or share.', 2],
  ['Confident', 'Sure of your abilities.', 4],
  ['Serenity', 'A state of calm and peace.', 3],

  ['Whisper', 'To speak very softly.'],
  ['Glance', 'A quick look.'],
  ['Wander', 'To walk without a fixed destination.'],
  ['Gather', 'To bring things together.'],
  ['Vanish', 'To disappear from sight.'],
  ['Stumble', 'To trip and almost fall.'],
  ['Discover', 'To find something for the first time.'],
  ['Protect', 'To keep safe from harm.'],
  ['Borrow', 'To take something you plan to return.'],
  ['Imagine', 'To form a picture in your mind.'],

  ['Meadow', 'An open field of grass and flowers.'],
  ['Glacier', 'A huge mass of ice that moves slowly.'],
  ['Horizon', 'Where the sky appears to meet the land.'],
  ['Thunder', 'The sound that follows lightning.'],
  ['Breeze', 'A gentle wind.'],
  ['Valley', 'Low land between hills or mountains.'],
  ['Eclipse', 'When one object in space blocks light from another.'],
  ['Ripple', 'A small wave on water.'],
  ['Summit', 'The highest point of a mountain.'],
  ['Lagoon', 'Shallow water cut off from the sea by a reef or sandbar.'],

  ['Honest', 'Truthful and sincere.'],
  ['Humble', 'Modest about your achievements.'],
  ['Loyal', 'Faithful to a friend or cause.'],
  ['Cautious', 'Careful to avoid danger.'],
  ['Sincere', 'Expressing your real feelings.'],
  ['Gentle', 'Kind and soft in manner.'],
  ['Witty', 'Clever and funny with words.'],
  ['Stubborn', 'Unwilling to change your mind.'],
  ['Reliable', 'Someone you can depend on is this.'],
  ['Courage', 'The ability to act despite fear.'],

  ['Rhythm', 'A repeating pattern of beats.'],
  ['Melody', 'A sequence of notes that forms a tune.'],
  ['Harmony', 'Different notes sounding pleasant together.'],
  ['Chorus', 'The part of a song that repeats.'],
  ['Tempo', 'The speed of a piece of music.'],
  ['Audience', 'People watching a performance.'],
  ['Rehearse', 'To practice before a performance.'],
  ['Applause', 'Clapping to show approval.'],
  ['Acoustic', 'Producing sound without an electric amplifier.'],
  ['Orchestra', 'A large group of musicians led by a conductor.'],

  ['Fragile', 'Easily broken.'],
  ['Vivid', 'Strikingly bright or clear.'],
  ['Scarce', 'In short supply.'],
  ['Ancient', 'From a very long time ago.'],
  ['Vast', 'Extremely large in area or extent.'],
  ['Narrow', 'Small in width.'],
  ['Hollow', 'Empty on the inside.'],
  ['Bitter', 'Having a sharp taste like unsweetened cocoa.'],
  ['Silky', 'Smooth and soft like fine fabric.'],
  ['Distant', 'Far away in space or time.'],

  ['Method', 'A particular way of doing something.'],
  ['Theory', 'An explanation for how something works.'],
  ['Evidence', 'Facts that support a claim.'],
  ['Estimate', 'To make an approximate calculation.'],
  ['Compare', 'To look for similarities and differences.'],
  ['Predict', 'To say what you think will happen.'],
  ['Observe', 'To watch carefully.'],
  ['Pattern', 'A repeated or regular arrangement.'],
  ['Variable', 'A quantity that can change.'],
  ['Accurate', 'Correct and free from errors.'],

  ['Promise', 'A commitment to do something.'],
  ['Apology', 'A statement that you are sorry.'],
  ['Debate', 'A formal discussion of opposing views.'],
  ['Persuade', 'To convince someone to do something.'],
  ['Request', 'To ask for something politely.'],
  ['Advice', 'Guidance about what to do.'],
  ['Rumor', 'A story passed around without proof.'],
  ['Gesture', 'A movement that expresses an idea.'],
  ['Emphasis', 'Extra importance given to something.'],
  ['Clarify', 'To make something easier to understand.'],

  ['Relief', 'The feeling when a worry goes away.'],
  ['Empathy', 'Understanding how another person feels.'],
  ['Awe', 'Wonder mixed with deep respect.'],
  ['Delight', 'A feeling of great pleasure.'],
  ['Anxiety', 'Uneasiness about what might happen.'],
  ['Nostalgia', 'A fond longing for the past.'],
  ['Envy', 'Wanting something that someone else has.'],
  ['Regret', 'Sadness about a past decision.'],
  ['Optimism', 'The expectation that things will go well.'],
  ['Compassion', 'Concern for someone who is suffering.'],

  ['Diligent', 'Working with steady care and effort.'],
  ['Versatile', 'Able to do many different things well.'],
  ['Eloquent', 'Fluent and expressive in speech.'],
  ['Intricate', 'Made of many small, connected details.'],
  ['Subtle', 'So delicate that it is hard to notice.'],
  ['Genuine', 'Real and authentic.'],
  ['Inevitable', 'Certain to happen.'],
  ['Fleeting', 'Lasting only a short time.'],
  ['Abundant', 'Available in large amounts.'],
  ['Meticulous', 'Extremely careful about every detail.'],
]
export const words: Word[] = rows.map(([text, clue, gap], i) => ({
  text: text.toUpperCase(),
  clue,
  gap: gap ?? 1 + ((i * 7) % (text.length - 2)),
}))

export const ranks = [
  { name: 'Bronze', min: 0, color: '#E3A270', shadow: '#894722', shine: '#FFD6AC' },
  { name: 'Silver', min: 500, color: '#C6CCD6', shadow: '#707B8B', shine: '#F0F7FF' },
  { name: 'Gold', min: 1000, color: '#E8B94F', shadow: '#A57923', shine: '#FFF0AF' },
  { name: 'Platinum', min: 1500, color: '#62D4C1', shadow: '#247E76', shine: '#C7FFF5' },
  { name: 'Diamond', min: 2000, color: '#75BCFF', shadow: '#366BC7', shine: '#D5F4FF' },
  { name: 'Master', min: 3000, color: '#C196FF', shadow: '#7943BD', shine: '#F3DBFF' },
  { name: 'Grandmaster', min: 4000, color: '#FF817F', shadow: '#B12D46', shine: '#FFDCD6' },
  { name: 'Legend', min: 5000, color: '#FFCA57', shadow: '#D16C19', shine: '#FFF4CF' },
]
export const bots = [
  { name: 'Rookie', skill: 'Easy', color: '#4ade80', speed: 6, accuracy: 0.6 },
  { name: 'Rival', skill: 'Medium', color: '#60a5fa', speed: 3.4, accuracy: 0.8 },
  { name: 'Final Boss', skill: 'Hard', color: '#f87171', speed: 1.9, accuracy: 0.96 },
]
export function shuffled<T>(list: T[]) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
export type Mode = 'Journey' | 'Bot Battle' | 'Speed Run' | 'Memory' | 'Multiplayer'
export type Run = { mode: Mode; deck: Word[]; seconds: number; opponent: number; offset: number }
export type Summary = {
  mode: Mode
  correct: number
  total: number
  errors: number
  time: number
  opponent?: { name: string; correct: number; time: number }
}
