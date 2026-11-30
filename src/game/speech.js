const profiles = {
  judge: { pitch: 0.55, rate: 0.92 },
  prosecutor: { pitch: 1.65, rate: 1.12 },
  jury: { pitch: 1.9, rate: 1.15 },
  witness: { pitch: 1.2, rate: 1 },
  narrator: { pitch: 1, rate: 1.02 },
  cat: { pitch: 1.45, rate: 1.05 },
}

const langCodes = {
  en: ['en-gb', 'en-us', 'en'],
  ru: ['ru-ru', 'ru'],
  kk: ['kk-kz', 'kk', 'ru-ru', 'ru'],
}

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window

if (canSpeak()) {
  window.speechSynthesis.getVoices()
  window.speechSynthesis.addEventListener?.('voiceschanged', () => window.speechSynthesis.getVoices())
}

function pickVoice(lang) {
  if (!canSpeak()) return null
  const voices = window.speechSynthesis.getVoices()
  for (const code of langCodes[lang] || langCodes.en) {
    const local = voices.find((v) => v.lang.toLowerCase().replace('_', '-').startsWith(code) && v.localService)
    const any = voices.find((v) => v.lang.toLowerCase().replace('_', '-').startsWith(code))
    if (local || any) return local || any
  }
  return null
}

export const hasVoice = (lang) => Boolean(pickVoice(lang))

const clean = (text) =>
  text
    .replace(/\*[^*]*\*/g, '')
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/[«»"“”]/g, '')
    .trim()

export function stopSpeech() {
  if (canSpeak()) window.speechSynthesis.cancel()
}

export function speak(text, speaker, lang, onEnd) {
  const voice = pickVoice(lang)
  if (!voice) {
    onEnd?.()
    return
  }
  stopSpeech()
  const u = new SpeechSynthesisUtterance(clean(text))
  u.voice = voice
  u.lang = voice.lang
  const p = profiles[speaker] || profiles.narrator
  u.pitch = p.pitch
  u.rate = p.rate
  let finished = false
  const done = () => {
    if (finished) return
    finished = true
    onEnd?.()
  }
  u.onend = done
  u.onerror = done
  window.speechSynthesis.speak(u)
}
