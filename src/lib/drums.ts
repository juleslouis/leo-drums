/**
 * Petit synthétiseur de batterie (Web Audio).
 * Tous les sons sont générés en temps réel : aucun échantillon,
 * aucune musique enregistrée.
 */
import { useEffect, useRef, useState } from 'react'
import { grooves, type GrooveKey, type Voice } from '../content/grooves'

let ctx: AudioContext | null = null
let noise: AudioBuffer | null = null
let master: GainNode | null = null

const audio = () => {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0.55
    const comp = ctx.createDynamicsCompressor()
    master.connect(comp).connect(ctx.destination)
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

const env = (c: AudioContext, t: number, peak: number, decay: number) => {
  const g = c.createGain()
  g.gain.setValueAtTime(peak, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + decay)
  g.connect(master!)
  return g
}

const tone = (c: AudioContext, t: number, from: number, to: number, decay: number, peak: number) => {
  const o = c.createOscillator()
  o.frequency.setValueAtTime(from, t)
  o.frequency.exponentialRampToValueAtTime(to, t + decay * 0.8)
  o.connect(env(c, t, peak, decay))
  o.start(t)
  o.stop(t + decay + 0.05)
}

const hiss = (c: AudioContext, t: number, type: BiquadFilterType, freq: number, decay: number, peak: number) => {
  const s = c.createBufferSource()
  s.buffer = noise
  const f = c.createBiquadFilter()
  f.type = type
  f.frequency.value = freq
  s.connect(f).connect(env(c, t, peak, decay))
  s.start(t)
  s.stop(t + decay + 0.05)
}

export const playVoice = (v: Voice, accent = 1) => {
  const c = audio()
  const t = c.currentTime + 0.005
  switch (v) {
    case 'kick': tone(c, t, 140, 45, 0.35, 1 * accent); break
    case 'snare': hiss(c, t, 'highpass', 1500, 0.18, 0.5 * accent); tone(c, t, 220, 160, 0.1, 0.35 * accent); break
    case 'hihat': hiss(c, t, 'highpass', 8000, 0.04, 0.22 * accent); break
    case 'open': hiss(c, t, 'highpass', 7000, 0.28, 0.18 * accent); break
    case 'ride': hiss(c, t, 'bandpass', 6500, 0.35, 0.14 * accent); tone(c, t, 2600, 2400, 0.25, 0.03); break
    case 'crash': hiss(c, t, 'highpass', 4500, 1.1, 0.25 * accent); break
    case 'tom1': tone(c, t, 260, 180, 0.3, 0.6 * accent); break
    case 'tom2': tone(c, t, 200, 140, 0.32, 0.6 * accent); break
    case 'floor': tone(c, t, 130, 90, 0.4, 0.7 * accent); break
  }
}

export const VOICES: Voice[] = ['crash', 'ride', 'open', 'hihat', 'tom1', 'tom2', 'snare', 'floor', 'kick']

export const hitsAt = (key: GrooveKey, step: number) => {
  const g = grooves[key]
  return (Object.entries(g.steps) as [Voice, string][])
    .filter(([, s]) => s[step % 16] === 'x' || s[step % 16] === 'o')
    .map(([v, s]) => (s[step % 16] === 'o' ? 'open' : v)) as Voice[]
}

/**
 * Fait avancer un groove en boucle. Retourne le pas courant (0-15)
 * et les voix frappées sur ce pas. Le son n'est joué que si `sound`.
 */
export const useGroove = (key: GrooveKey, playing: boolean, sound: boolean, bpmOverride?: number) => {
  const [step, setStep] = useState(-1)
  const [hits, setHits] = useState<Voice[]>([])
  const [tick, setTick] = useState(0)
  const soundRef = useRef(sound)
  soundRef.current = sound

  useEffect(() => {
    if (!playing) {
      setStep(-1)
      setHits([])
      return
    }
    const bpm = bpmOverride ?? grooves[key].bpm
    const stepMs = 60000 / bpm / 4
    const start = performance.now()
    let last = -1
    let raf = 0
    const loop = (now: number) => {
      const s = Math.floor((now - start) / stepMs)
      if (s !== last) {
        last = s
        const h = hitsAt(key, s)
        setStep(s % 16)
        setTick(s)
        setHits(h)
        if (soundRef.current) h.forEach((v) => playVoice(v, s % 4 === 0 ? 1 : 0.8))
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [key, playing, bpmOverride])

  return { step, hits, tick }
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
