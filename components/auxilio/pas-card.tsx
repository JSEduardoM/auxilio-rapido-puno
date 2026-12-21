'use client'

import { useEffect, useState } from 'react'
import { Check, HeartPulse, Pause, PhoneCall, Play, RotateCcw, ShieldCheck, Siren } from 'lucide-react'

import { useAuxilio } from './app-context'

const PAS_STEPS = [
  {
    letter: 'P',
    title: 'Proteger',
    description:
      'Asegura la escena para ti, para la víctima y para los testigos: corta la energía, detén la máquina o aléjate del agua.',
    Icon: ShieldCheck,
  },
  {
    letter: 'A',
    title: 'Avisar',
    description:
      'Llama al 106 (SAMU) o al 116 (Bomberos) e indica tu distrito, una referencia y el estado de la persona.',
    Icon: PhoneCall,
  },
  {
    letter: 'S',
    title: 'Socorrer',
    description: 'Aplica las medidas básicas del protocolo hasta que llegue ayuda.',
    Icon: HeartPulse,
  },
]

function formatTime(totalSeconds: number) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}

export function PasCard() {
  const { navigate } = useAuxilio()
  const [done, setDone] = useState([false, false, false])
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => window.clearInterval(id)
  }, [running])

  const completed = done.filter(Boolean).length

  const toggleStep = (index: number) => {
    setDone((current) => current.map((value, i) => (i === index ? !value : value)))
  }

  const reset = () => {
    setRunning(false)
    setSeconds(0)
    setDone([false, false, false])
  }

  return (
    <section className="card card-accent" aria-labelledby="pas-title">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 id="pas-title" className="text-xl font-extrabold">
            Protocolo P.A.S.
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">Toca cada paso para marcarlo como completado.</p>
        </div>
        <span className="pill pill-green tabular-nums">{completed} / 3</span>
      </div>

      <div className="grid gap-2.5">
        {PAS_STEPS.map((step, index) => {
          const isDone = done[index]
          return (
            <button
              key={step.letter}
              type="button"
              onClick={() => toggleStep(index)}
              aria-pressed={isDone}
              className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-colors focus-visible:ring-3 focus-visible:ring-primary/30 focus-visible:outline-none ${
                isDone ? 'border-primary/40 bg-primary-soft' : 'border-border bg-surface hover:border-primary/30'
              }`}
            >
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-xl font-heading text-lg font-extrabold ${
                  isDone ? 'bg-primary text-primary-foreground' : 'bg-primary-soft text-primary-dark'
                }`}
              >
                {step.letter}
              </span>
              <span
                className={`hidden size-11 shrink-0 place-items-center rounded-xl border sm:grid ${
                  isDone ? 'border-primary/30 bg-card' : 'border-border bg-card'
                }`}
              >
                <step.Icon aria-hidden="true" strokeWidth={1.9} className="size-5 text-primary-dark" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-heading text-base font-extrabold">{step.title}</span>
                  <span className="text-xs font-bold whitespace-nowrap text-muted-foreground">
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-primary-dark">
                        <Check className="size-3.5" aria-hidden="true" />
                        Listo
                      </span>
                    ) : (
                      `Paso ${index + 1}`
                    )}
                  </span>
                </span>
                <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{step.description}</span>
              </span>
            </button>
          )
        })}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        En Puno el 106 (SAMU) puede fallar: si no contesta, marca el 116 (Bomberos) o llama directo al hospital de tu
        zona.
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-heading text-xl font-extrabold text-primary-dark tabular-nums" aria-live="off">
            {formatTime(seconds)}
          </span>
          <span className="sr-only">Tiempo transcurrido</span>
          <button type="button" onClick={() => setRunning((value) => !value)} className="btn btn-soft btn-sm">
            {running ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
            {running ? 'Pausar' : 'Iniciar'}
          </button>
          <button type="button" onClick={reset} className="btn btn-outline btn-sm">
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Reiniciar
          </button>
        </div>
        <button type="button" onClick={() => navigate('triaje')} className="btn btn-primary btn-sm">
          <Siren className="size-4" aria-hidden="true" />
          Hacer triaje
        </button>
      </div>
    </section>
  )
}
