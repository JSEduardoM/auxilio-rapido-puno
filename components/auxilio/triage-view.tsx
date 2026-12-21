'use client'

import { useState } from 'react'
import { ArrowRight, PhoneCall, RotateCcw, Stethoscope } from 'lucide-react'

import { useAuxilio } from './app-context'
import { TRIAGE_QUESTIONS, findProtocol, type TriageAnswers } from './data'

const TOTAL = TRIAGE_QUESTIONS.length

function suggestedProtocolIds(answers: TriageAnswers) {
  const ids: string[] = []
  if (answers.unconscious || answers.breathing) ids.push('rcp')
  if (answers.bleeding) ids.push('hemorragia')
  if (answers.chemical) ids.push('intoxicacion-agroquimica')
  if (answers.moderate) ids.push('golpe-calor', 'picadura-vibora')
  return ids
}

export function TriageView() {
  const { call, openProtocol, navigate, primaryNumber } = useAuxilio()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<TriageAnswers>({})

  const answer = (value: boolean) => {
    setAnswers((current) => ({ ...current, [TRIAGE_QUESTIONS[step].id]: value }))
    setStep((current) => current + 1)
  }

  const restart = () => {
    setStep(0)
    setAnswers({})
  }

  if (step >= TOTAL) {
    const isRed = Boolean(answers.unconscious || answers.breathing || answers.bleeding || answers.chemical)
    const isYellow = !isRed && Boolean(answers.moderate)
    const level = isRed ? 'red' : isYellow ? 'yellow' : 'green'

    const label = isRed
      ? 'Rojo · Emergencia inmediata'
      : isYellow
        ? 'Amarillo · Atención urgente'
        : 'Verde · Cuidado básico en casa'

    const message = isRed
      ? 'Llama ahora al número de emergencias, sigue el protocolo P.A.S. y aplica la guía correspondiente mientras llega la ayuda.'
      : isYellow
        ? 'Busca evaluación médica pronto, vigila los cambios y no dejes sola a la persona.'
        : 'Limpia y protege la zona, mantén reposo y consulta si aparece alguna señal de alarma.'

    const suggestions = suggestedProtocolIds(answers)
      .map(findProtocol)
      .filter((protocol) => protocol !== undefined)

    return (
      <div className="grid gap-4">
        <section className="hero-card">
          <p className="eyebrow">
            <Stethoscope className="size-3.5" aria-hidden="true" />
            Resultado del triaje
          </p>
          <h1 className="mt-3 text-3xl leading-[1.1] font-extrabold text-balance sm:text-4xl">Orientación sugerida</h1>
        </section>

        <section
          className={`rounded-3xl border p-5 sm:p-6 ${
            level === 'red'
              ? 'border-danger-border bg-danger-soft'
              : level === 'yellow'
                ? 'border-warning-border bg-warning-soft'
                : 'border-primary/30 bg-primary-soft'
          }`}
          aria-live="polite"
        >
          <span className={level === 'red' ? 'pill pill-red' : level === 'yellow' ? 'pill pill-yellow' : 'pill pill-green'}>
            {label}
          </span>
          <p
            className={`mt-3 text-base leading-relaxed sm:text-lg ${
              level === 'red' ? 'text-danger-dark' : level === 'yellow' ? 'text-warning-dark' : 'text-primary-dark'
            }`}
          >
            {message}
          </p>

          {suggestions.length > 0 ? (
            <div className="mt-4">
              <p className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">
                Protocolos recomendados
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {suggestions.map((protocol) => (
                  <button
                    key={protocol.id}
                    type="button"
                    onClick={() => openProtocol(protocol.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-sm font-bold text-foreground transition hover:border-primary/40"
                  >
                    {protocol.title}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-2">
            {isRed ? (
              <button type="button" onClick={() => call()} className="btn btn-danger">
                <PhoneCall className="size-4" aria-hidden="true" />
                Llamar al {primaryNumber}
              </button>
            ) : null}
            <button type="button" onClick={restart} className="btn btn-primary">
              <RotateCcw className="size-4" aria-hidden="true" />
              Repetir triaje
            </button>
            <button type="button" onClick={() => navigate('guias')} className="btn btn-outline">
              Ver todas las guías
            </button>
          </div>
        </section>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Este resultado es orientativo y no reemplaza la evaluación de un profesional de la salud.
        </p>
      </div>
    )
  }

  const question = TRIAGE_QUESTIONS[step]

  return (
    <div className="grid gap-4">
      <section className="hero-card">
        <p className="eyebrow">
          <Stethoscope className="size-3.5" aria-hidden="true" />
          Evaluación orientativa
        </p>
        <h1 className="mt-3 text-3xl leading-[1.1] font-extrabold text-balance sm:text-4xl">Triaje interactivo</h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
          Responde cinco preguntas rápidas para estimar el nivel de urgencia. Si la persona está en peligro, no esperes:
          llama primero a emergencias.
        </p>
      </section>

      <section className="card card-accent" aria-labelledby="triage-question">
        <div className="h-2 overflow-hidden rounded-full bg-surface-soft" aria-hidden="true">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-[#39a872] transition-[width] duration-300"
            style={{ width: `${(step / TOTAL) * 100}%` }}
          />
        </div>
        <p className="mt-3">
          <span className="pill pill-neutral tabular-nums">
            Pregunta {step + 1} de {TOTAL}
          </span>
        </p>
        <h2 id="triage-question" className="mt-3 text-xl leading-snug font-extrabold sm:text-2xl">
          {question.q}
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button type="button" onClick={() => answer(true)} className="btn btn-danger py-3.5 text-base">
            Sí
          </button>
          <button type="button" onClick={() => answer(false)} className="btn btn-outline py-3.5 text-base">
            No
          </button>
        </div>
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep((current) => Math.max(0, current - 1))}
            className="mt-4 text-sm font-bold text-muted-foreground hover:text-foreground"
          >
            ← Volver a la pregunta anterior
          </button>
        ) : null}
      </section>
    </div>
  )
}
