import { crimes, twists, personalities, thoughtPools, endings, catNames } from './content'

export const STAGE_COUNT = 5
export const STAGE_TITLES = ['Arraignment', 'Evidence', 'Witness', 'Twist', 'Closing']
export const MAX_THOUGHTS = 3
export const START_STATS = { s: 50, p: 60, d: 50, c: 20 }

export const statMeta = {
  s: { label: 'Jury Sympathy', short: 'Sympathy', icon: '🐦', color: '#f29bb0' },
  p: { label: 'Judge Patience', short: 'Patience', icon: '⚖️', color: '#5aa9e6' },
  d: { label: 'Cat Dignity', short: 'Dignity', icon: '🎩', color: '#d4a24c' },
  c: { label: 'Chaos', short: 'Chaos', icon: '🌪️', color: '#f0643c' },
}

export const speakers = {
  judge: 'Judge Barkington',
  prosecutor: 'Prosecutor Coo',
  jury: 'The Pigeon Jury',
  narrator: 'Court Reporter',
}

const pick = (list) => list[Math.floor(Math.random() * list.length)]
const clamp = (v) => Math.max(0, Math.min(100, v))

export const getCrime = (id) => crimes.find((c) => c.id === id) || crimes[0]
export const getTwist = (id) => twists.find((t) => t.id === id) || twists[0]
export const getPersonality = (id) => personalities.find((p) => p.id === id) || personalities[0]
export const getEnding = (id) => endings.find((e) => e.id === id) || endings[endings.length - 1]
export const randomName = () => pick(catNames)

export function createGame(cat, crimeId) {
  return {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    caseNo: `PJ-${Math.floor(1000 + Math.random() * 9000)}`,
    cat,
    crimeId,
    twistId: pick(twists).id,
    stage: 0,
    phase: 'prompt',
    stats: { ...START_STATS },
    history: [{ thoughts: [], chosen: null, deltas: null, inCharacter: false }],
    overthinks: 0,
    galaxyUsed: 0,
    forced: null,
    interrupted: false,
    thoughtDeltas: null,
    startedAt: Date.now(),
  }
}

function option(key, tag, text, effects, speaker, reply) {
  return { key, tag, text, effects, reply: { speaker, text: reply } }
}

export function buildStage(game, index = game.stage) {
  const crime = getCrime(game.crimeId)
  const twist = getTwist(game.twistId)
  const name = game.cat.name
  const w = crime.witness.name
  const record = game.history[index] || { thoughts: [] }
  let stage

  if (index === 0) {
    stage = {
      speaker: 'judge',
      text: `Order in the court! ${name}, you stand accused of ${crime.charge}. How do you plead?`,
      options: [
        option('logic', 'logic', 'Plead not guilty. Calmly. With unbroken eye contact.', { s: 4, p: 10, d: 8, c: 0 }, 'judge', 'Hm. A composed defendant. The court notes your excellent posture.'),
        option('drama', 'drama', 'Collapse onto the floor: "I have been FRAMED!"', { s: 12, p: -8, d: -4, c: 6 }, 'jury', 'The pigeons gasp in unison. One of them faints into the popcorn.'),
        option('chaos', 'chaos', "Slowly push the judge's water glass off the bench.", { s: -4, p: -16, d: 6, c: 18 }, 'judge', '…Was that a plea or a threat? The record will say "both".'),
        option('lazy', 'lazy', "Fall asleep in the defendant's chair.", { s: 6, p: -6, d: 10, c: 0 }, 'judge', 'Let the record show the defendant pleaded "zzz".'),
        option('cute', 'cute', 'Blink slowly at the jury. Twice.', { s: 15, p: 0, d: -2, c: 0 }, 'jury', 'Three pigeons blink back. This is a serious problem for the prosecution.'),
      ],
      galaxy: option('galaxy', 'brain', 'Plead "Schrödinger": both guilty and innocent until someone opens the box.', { s: 14, p: -6, d: 16, c: 10 }, 'judge', 'I… need a moment. And possibly a physics degree.'),
    }
  } else if (index === 1) {
    stage = {
      speaker: 'prosecutor',
      text: `Exhibit A, Your Honour: ${crime.evidence}. The prosecution rests its feathers. Coo.`,
      options: [
        option('logic', 'logic', '"That evidence is circumstantial and, frankly, suspicious."', { s: 4, p: 8, d: 6, c: 0 }, 'prosecutor', 'Suspicious?! I found it myself! …Under the sofa. Coo.'),
        option('drama', 'drama', '"It is not destruction. It is contemporary art."', { s: 8, p: -4, d: 4, c: 6 }, 'jury', 'Two pigeons nod knowingly. One asks if it is for sale.'),
        option('chaos', 'chaos', '"It was the dog. It is always the dog."', { s: 2, p: -8, d: 0, c: 12 }, 'prosecutor', 'There is no dog in this — wait. Is there a dog? Somebody check for a dog.'),
        option('lazy', 'lazy', 'Lick one paw for an uncomfortably long time.', { s: 3, p: -6, d: 12, c: 0 }, 'judge', 'Counsel, does your client intend to respond, or just… continue?'),
        option('cute', 'cute', 'Purr loudly at Exhibit A until it feels guilty.', { s: 12, p: 2, d: -4, c: 0 }, 'prosecutor', 'Stop purring at my evidence! It is getting emotional. Coo.'),
      ],
      galaxy: option('galaxy', 'brain', '"Evidence is matter. Matter is energy. I am a cat. Checkmate."', { s: 10, p: -4, d: 14, c: 8 }, 'prosecutor', 'I have a law degree from a park bench. I cannot argue with that. Coo.'),
    }
  } else if (index === 2) {
    stage = {
      speaker: 'witness',
      speakerName: w,
      text: `The court calls ${w} to the stand. — "${crime.witness.testimony}"`,
      options: [
        option('logic', 'logic', '"Where exactly were you at the time of the incident?"', { s: 4, p: 8, d: 6, c: 0 }, 'witness', `${w} hesitates. "I was… nearby. Ish. Generally in the area."`),
        option('drama', 'drama', 'Burst into tears and demand a tiny tissue.', { s: 12, p: -6, d: -6, c: 4 }, 'judge', 'Somebody get the defendant a tissue. A small one. No, smaller.'),
        option('chaos', 'chaos', 'Hiss at the witness. Long. Theatrical. Unnecessary.', { s: -8, p: -10, d: 8, c: 16 }, 'witness', `${w} refuses to say anything further without a lawyer.`),
        option('lazy', 'lazy', 'Yawn so wide that the witness forgets the question.', { s: 4, p: -4, d: 10, c: 0 }, 'witness', '"Sorry, what was I saying? What is a crime? Who am I?"'),
        option('cute', 'cute', 'Gently headbutt the witness stand.', { s: 14, p: 0, d: -2, c: 0 }, 'witness', '"…I may have been mistaken about everything. Look at him."'),
      ],
      galaxy: option('galaxy', 'brain', '"Can a witness truly witness, if they have never been a cat?"', { s: 10, p: -6, d: 14, c: 6 }, 'witness', `${w} stares into the middle distance, questioning its own existence.`),
    }
  } else if (index === 3) {
    const { thing, verb, Verb } = twist
    stage = {
      speaker: 'narrator',
      text: twist.intro,
      options: [
        option('logic', 'logic', `Resist. A cat of principle does not ${verb} the ${thing}.`, { s: 6, p: 12, d: 12, c: -6 }, 'judge', 'Remarkable self-control. The court is genuinely impressed.'),
        option('drama', 'drama', `${Verb} the ${thing} in slow motion, as interpretive dance.`, { s: 10, p: -8, d: 6, c: 10 }, 'jury', 'The jury gives it a standing ovation. On one leg each.'),
        option('chaos', 'chaos', `Abandon the trial and ${verb} the ${thing} at full speed.`, { s: -6, p: -18, d: -4, c: 24 }, 'narrator', 'Papers fly. A pigeon loses a feather. The stenographer screams.'),
        option('lazy', 'lazy', `Watch the ${thing} with one eye. Too much effort.`, { s: 2, p: 4, d: 10, c: 0 }, 'narrator', 'A single ear twitches. That is all the court is going to get.'),
        option('cute', 'cute', `Bring the ${thing} to the judge as a gift.`, { s: 14, p: 4, d: -2, c: 4 }, 'judge', '…Thank you? I will put it in evidence. Or the bin. Probably the bin.'),
      ],
      galaxy: option('galaxy', 'brain', `Realise the ${thing} was planted by the prosecution as a test. Point at the pigeon.`, { s: 12, p: -4, d: 14, c: 8 }, 'prosecutor', 'That is a baseless accusation! …Who told you? Coo?!'),
    }
  } else {
    stage = {
      speaker: 'judge',
      text: `The defence may now give its closing statement. Choose your words carefully, ${name}.`,
      options: [
        option('logic', 'logic', '"There is no motive. I already own everything in this house."', { s: 6, p: 10, d: 10, c: 0 }, 'jury', 'The pigeons scribble furiously. That was a strong point.'),
        option('drama', 'drama', 'Deliver a nine-minute monologue ending in "…and THAT is why I am innocent."', { s: 14, p: -12, d: 4, c: 4 }, 'judge', 'That was… very long. But I did cry a little. Do not tell anyone.'),
        option('chaos', 'chaos', '"I regret nothing. I would do it again." *knocks over the microphone*', { s: -10, p: -14, d: 12, c: 20 }, 'narrator', 'The microphone hits the floor. Somehow, it still counts as a mic drop.'),
        option('lazy', 'lazy', '"Mrrp." Then go back to sleep.', { s: 6, p: -2, d: 12, c: 0 }, 'jury', 'Short. Mysterious. Powerful. The pigeons are deeply divided.'),
        option('cute', 'cute', 'Show the jury one tiny toe bean. Hold eye contact.', { s: 18, p: 2, d: -6, c: 0 }, 'jury', 'A pigeon whispers "look at the bean". The jury is lost.'),
      ],
      galaxy: option('galaxy', 'brain', '"The real crime was the friends we knocked off the table along the way."', { s: 16, p: -2, d: 16, c: 8 }, 'judge', 'The court will need to think about that for several years.'),
    }
  }

  const unlocked = record.thoughts.length >= MAX_THOUGHTS
  const options = unlocked ? [...stage.options, stage.galaxy] : stage.options
  return {
    ...stage,
    index,
    title: STAGE_TITLES[index],
    speakerName: stage.speakerName || speakers[stage.speaker],
    options: options.map((o) => ({
      ...o,
      reply: { ...o.reply, name: o.reply.speaker === 'witness' ? w : speakers[o.reply.speaker] },
    })),
    unlocked,
  }
}

export function applyEffects(stats, effects, multiplier = { up: 1, down: 1 }) {
  const next = { ...stats }
  const deltas = {}
  Object.entries(effects).forEach(([k, v]) => {
    if (!v) return
    const scaled = Math.round(v * (v > 0 ? multiplier.up : multiplier.down))
    const before = next[k]
    next[k] = clamp(before + scaled)
    deltas[k] = next[k] - before
  })
  return { stats: next, deltas }
}

export function effectsFor(opt, personalityId) {
  const tag = getPersonality(personalityId).tag
  const inCharacter = opt.tag === tag
  return { inCharacter, multiplier: inCharacter ? { up: 1.5, down: 0.5 } : { up: 1, down: 1 } }
}

export function nextThought(game) {
  const crime = getCrime(game.crimeId)
  const record = game.history[game.stage]
  const level = Math.min(record.thoughts.length, thoughtPools.length - 1)
  const used = new Set(game.history.flatMap((h) => h.thoughts))
  const fill = (t) => t.replaceAll('{thing}', crime.thing).replaceAll('{name}', game.cat.name)
  const pool = thoughtPools[level].map(fill)
  const fresh = pool.filter((t) => !used.has(t))
  return pick(fresh.length ? fresh : pool)
}

export function computeEnding(game) {
  const { s, p, d, c } = game.stats
  if (p <= 0) return 'contempt'
  if (c >= 100) return 'mistrial'
  if (game.overthinks >= 8 && game.galaxyUsed >= 2) return 'ascended'
  if (s >= 75 && d >= 70) return 'majestic'
  if (s >= 75) return 'cuteness'
  if (p >= 70 && d >= 55) return 'technicality'
  if (c >= 70) return 'legend'
  if (d <= 20) return 'shame'
  if (s >= 50) return 'service'
  return 'notuna'
}

export function interruptLine(game) {
  if (game.forced === 'mistrial') {
    return { speaker: 'narrator', name: speakers.narrator, text: 'The overthinking reaches critical mass. Furniture begins to levitate. The court descends into chaos.' }
  }
  return { speaker: 'judge', name: speakers.judge, text: 'ENOUGH! The defendant has been staring into the void for eleven minutes. I am done. DONE!' }
}

export function moodFor(game) {
  if (game.phase === 'prompt') {
    const thoughts = game.history[game.stage]?.thoughts.length || 0
    return thoughts ? 'shock' : 'neutral'
  }
  if (game.interrupted) return 'shock'
  const rec = game.history[game.stage]
  const map = { cute: 'happy', chaos: 'smug', drama: 'sad', lazy: 'sleepy', logic: 'smug', brain: 'happy' }
  return map[rec?.chosen === 'galaxy' ? 'brain' : rec?.chosen] || 'neutral'
}
