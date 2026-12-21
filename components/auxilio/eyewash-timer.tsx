'use client'

import { useEffect, useState } from 'react'
import { Check, Eye, Pause, Play, RotateCcw } from 'lucide-react'

import { useAuxilio } from './app-context'

const DURATION = 15 * 60
const RADIUS = 66
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function formatTime(totalSeconds: number) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}

export function EyeWashTimer() {
  const { toast } = useAuxilio()
  const [left, setLeft] = useState(DURATION)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setLeft((value) => Math.max(0, value - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [running])

  useEffect(() => {
    if (left === 0 && running) {
      setRunning(false)
      toast('Lavado completado. Busca atención médica si hay dolor o visión borrosa.')
    }
  }, [left, running, toast])

  const progress = left / DURATION
  const finished = left === 0

  const reset = () => {
    setRunning(false)
    setLeft(DURATION)
  }

  return (
    <section className="card card-accent flex flex-col" aria-labelledby="eyewash-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 id="eyewash-title" className="text-lg font-extrabold">
            Lavado ocular guiado
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Enjuaga de 15 a 20 minutos sin pausas.</p>
        </div>
        <span className="pill pill-green">Ojos</span>
      </div>

      <div className="flex flex-1 flex-col items-center py-5 text-center">
        <div className="relative size-40">
          <svg viewBox="0 0 160 160" className="size-full -rotate-90" aria-hidden="true">
            <circle cx="80" cy="80" r={RADIUS} fill="none" stroke="var(--surface-soft)" strokeWidth="12" />
            <circle
              cx="80"
              cy="80"
              r={RADIUS}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
              className="transition-[stroke-dashoffset] duration-1000 ease-linear"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Eye aria-hidden="true" strokeWidth={1.8} className="mb-1 size-5 text-primary" />
            <span className="font-heading text-3xl font-extrabold text-foreground tabular-nums" role="timer" aria-live="off">
              {formatTime(left)}
            </span>
            <span className="text-xs font-semibold text-muted-foreground">{finished ? 'Completado' : 'restantes'}</span>
          </div>
        </div>

        <div className="mt-4 flex w-full flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((value) => !value)}
            disabled={finished}
            className="btn btn-primary min-w-40"
          >
            {finished ? (
              <Check className="size-4" aria-hidden="true" />
            ) : running ? (
              <Pause className="size-4" aria-hidden="true" />
            ) : (
              <Play className="size-4" aria-hidden="true" />
            )}
            {finished ? 'Listo' : running ? 'Pausar' : 'Iniciar lavado'}
          </button>
          <button type="button" onClick={reset} className="btn btn-outline">
            <RotateCcw className="size-4" aria-hidden="true" />
            Reiniciar
          </button>
        </div>
      </div>

      <ol className="grid gap-1.5 border-t border-border pt-3 text-sm text-muted-foreground">
        <li className="flex gap-2">
          <span className="font-bold text-primary-dark">1.</span> Lava tus manos y coloca a la persona mirando hacia la
          luz.
        </li>
        <li className="flex gap-2">
          <span className="font-bold text-primary-dark">2.</span> Irriga con agua limpia o solución salina desde el
          lagrimal hacia afuera.
        </li>
        <li className="flex gap-2">
          <span className="font-bold text-primary-dark">3.</span> No uses colirios caseros ni permitas que se frote el
          ojo.
        </li>
      </ol>
    </section>
  )
}
