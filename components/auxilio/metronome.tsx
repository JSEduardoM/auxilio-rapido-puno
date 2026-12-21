'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { HeartPulse, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react'

const MIN_BPM = 100
const MAX_BPM = 120
const BEATS_PER_CYCLE = 30

export function Metronome() {
  const [bpm, setBpm] = useState(110)
  const [running, setRunning] = useState(false)
  const [pulsing, setPulsing] = useState(false)
  const [beats, setBeats] = useState(0)
  const audioRef = useRef<AudioContext | null>(null)
  const pulseTimer = useRef<number | null>(null)

  const playClick = useCallback(() => {
    try {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return
      audioRef.current = audioRef.current ?? new Ctor()
      const ctx = audioRef.current
      if (ctx.state === 'suspended') void ctx.resume()

      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = 880
      gain.gain.setValueAtTime(0.14, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.08)
    } catch {
      // Sin audio disponible: el metrónomo sigue funcionando de forma visual.
    }
  }, [])

  const tick = useCallback(() => {
    setBeats((value) => value + 1)
    setPulsing(true)
    playClick()
    if (pulseTimer.current) window.clearTimeout(pulseTimer.current)
    pulseTimer.current = window.setTimeout(() => setPulsing(false), 100)
  }, [playClick])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(tick, (60 / bpm) * 1000)
    return () => window.clearInterval(id)
  }, [running, bpm, tick])

  useEffect(() => {
    return () => {
      if (pulseTimer.current) window.clearTimeout(pulseTimer.current)
      if (audioRef.current) void audioRef.current.close()
    }
  }, [])

  const toggle = () => {
    if (running) {
      setRunning(false)
    } else {
      setRunning(true)
      tick()
    }
  }

  const changeBpm = (delta: number) => {
    setBpm((value) => Math.min(MAX_BPM, Math.max(MIN_BPM, value + delta)))
  }

  const reset = () => {
    setBeats(0)
  }

  const cycles = Math.floor(beats / BEATS_PER_CYCLE)

  return (
    <section className="card card-accent flex flex-col" aria-labelledby="metronome-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 id="metronome-title" className="text-lg font-extrabold">
            Metrónomo RCP
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Mantén el ritmo: cada compresión cuenta.</p>
        </div>
        <span className="pill pill-green">Adultos</span>
      </div>

      <div className="flex flex-1 flex-col items-center py-5 text-center">
        <div
          className={`grid size-24 place-items-center rounded-full transition-all duration-100 ${
            pulsing
              ? 'scale-110 bg-primary text-primary-foreground shadow-[0_0_0_10px_rgba(20,108,67,0.12)]'
              : 'bg-primary-soft text-primary shadow-[0_0_0_8px_rgba(20,108,67,0.07)]'
          }`}
        >
          <HeartPulse aria-hidden="true" strokeWidth={2} className="size-10" />
        </div>
        <p className="mt-4 font-heading text-5xl leading-none font-extrabold text-foreground tabular-nums">{bpm}</p>
        <p className="mt-1 text-sm text-muted-foreground">compresiones por minuto</p>

        <div className="mt-4 flex w-full items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => changeBpm(-5)}
            className="btn btn-outline size-11 shrink-0 px-0"
            aria-label="Bajar 5 compresiones por minuto"
            disabled={bpm <= MIN_BPM}
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={toggle} className="btn btn-primary min-w-44 flex-1 sm:flex-none">
            {running ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            {running ? 'Detener' : 'Iniciar metrónomo'}
          </button>
          <button
            type="button"
            onClick={() => changeBpm(5)}
            className="btn btn-outline size-11 shrink-0 px-0"
            aria-label="Subir 5 compresiones por minuto"
            disabled={bpm >= MAX_BPM}
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 w-full">
          <label htmlFor="metronome-bpm" className="sr-only">
            Ritmo en compresiones por minuto
          </label>
          <input
            id="metronome-bpm"
            type="range"
            min={MIN_BPM}
            max={MAX_BPM}
            step={5}
            value={bpm}
            onChange={(event) => setBpm(Number(event.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs font-semibold text-muted-foreground">
            <span>100</span>
            <span>120</span>
          </div>
        </div>

        <div className="mt-3 flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm text-muted-foreground">
          <span>
            Compresiones: <strong className="font-bold text-foreground tabular-nums">{beats}</strong>
          </span>
          <span>
            Ciclos de 30: <strong className="font-bold text-foreground tabular-nums">{cycles}</strong>
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        <p className="text-xs text-muted-foreground">Sube el volumen del dispositivo para escuchar el pulso.</p>
        <button type="button" onClick={reset} className="btn btn-outline btn-sm">
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reiniciar contador
        </button>
      </div>
    </section>
  )
}
