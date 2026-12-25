const RATE = 0.85
const START_TIMEOUT_MS = 4000

export const isSpeechSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

let playingId: string | null = null
let voices: SpeechSynthesisVoice[] = []
let audio: HTMLAudioElement | null = null
let startTimer: number | undefined
let utterance: SpeechSynthesisUtterance | null = null
const listeners = new Set<() => void>()

function setPlaying(id: string | null) {
  playingId = id
  listeners.forEach((listener) => listener())
}

if (isSpeechSupported) {
  const refreshVoices = () => {
    voices = window.speechSynthesis.getVoices()
  }
  refreshVoices()
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices)
}

function pickVoice(): SpeechSynthesisVoice | null {
  if (voices.length === 0) voices = window.speechSynthesis.getVoices()
  const english = voices.filter(({ lang }) => /^en([-_]|$)/i.test(lang))
  const american = english.filter(({ lang }) => /^en[-_]us/i.test(lang))
  return american.find((voice) => voice.default) ?? american[0] ?? english[0] ?? null
}

export function stopSpeech() {
  window.clearTimeout(startTimer)
  if (audio) {
    audio.onended = audio.onerror = null
    audio.pause()
    audio = null
  }
  if (utterance) {
    utterance.onstart = utterance.onend = utterance.onerror = null
    utterance = null
    window.speechSynthesis.cancel()
  }
  if (playingId !== null) setPlaying(null)
}

function speak(text: string) {
  if (!isSpeechSupported) {
    setPlaying(null)
    return
  }
  const next = new SpeechSynthesisUtterance(text)
  const voice = pickVoice()
  if (voice) next.voice = voice
  next.lang = voice?.lang ?? 'en-US'
  next.rate = RATE
  next.onstart = () => window.clearTimeout(startTimer)
  next.onend = next.onerror = () => {
    window.clearTimeout(startTimer)
    utterance = null
    setPlaying(null)
  }
  utterance = next
  window.speechSynthesis.speak(next)
  startTimer = window.setTimeout(stopSpeech, START_TIMEOUT_MS)
}

export function playSpeech(id: string, text: string, audioSrc?: string) {
  stopSpeech()
  setPlaying(id)
  if (!audioSrc) {
    speak(text)
    return
  }
  const recording = new Audio(audioSrc)
  audio = recording
  const fallBackToVoice = () => {
    if (audio !== recording) return
    audio = null
    speak(text)
  }
  recording.onended = () => {
    audio = null
    setPlaying(null)
  }
  recording.onerror = fallBackToVoice
  recording.play().catch(fallBackToVoice)
}

export function subscribeToSpeech(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const getPlayingId = () => playingId
