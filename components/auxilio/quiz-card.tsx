'use client'

import { useState } from 'react'
import { Check, CircleX, RotateCcw, Trophy } from 'lucide-react'

import { QUIZ_QUESTIONS } from './data'

const TOTAL = QUIZ_QUESTIONS.length
const OPTION_LETTERS = ['A', 'B', 'C', 'D']

function resultMessage(score: number) {
  if (score === TOTAL) return '¡Nivel brigadista! Estás listo para orientar a otros.'
  if (score >= TOTAL - 2) return 'Muy bien. Repasa las preguntas falladas y vuelve a intentarlo.'
  if (score >= TOTAL / 2) return 'Buen inicio. Revisa las guías y practica de nuevo.'
  return 'Todavía hay dudas. Lee las guías con calma y repite el reto.'
}

export function QuizCard() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = QUIZ_QUESTIONS[index]
  const answered = selected !== null
  const isCorrect = selected === question.answer

  const choose = (optionIndex: number) => {
    if (answered) return
    setSelected(optionIndex)
    if (optionIndex === question.answer) setScore((value) => value + 1)
  }

  const next = () => {
    if (!answered) return
    if (index + 1 >= TOTAL) {
      setFinished(true)
      return
    }
    setIndex((value) => value + 1)
    setSelected(null)
  }

  const restart = () => {
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  return (
    <section className="card card-accent flex flex-col" aria-labelledby="quiz-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 id="quiz-title" className="text-lg font-extrabold">
            Reto del brigadista
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Seis preguntas sobre primeros auxilios en el Perú y en Puno.
          </p>
        </div>
        <span className="pill pill-green">{finished ? `${score} / ${TOTAL}` : `Pregunta ${index + 1}`}</span>
      </div>

      {finished ? (
        <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-primary-soft text-primary-dark">
            <Trophy aria-hidden="true" className="size-8" />
          </span>
          <p className="mt-3 font-heading text-4xl font-extrabold text-primary-dark tabular-nums">
            {score} / {TOTAL}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{resultMessage(score)}</p>
          <button type="button" onClick={restart} className="btn btn-primary mt-4">
            <RotateCcw className="size-4" aria-hidden="true" />
            Intentar de nuevo
          </button>
        </div>
      ) : (
        <>
          <div className="mt-4">
            <div className="h-2 overflow-hidden rounded-full bg-surface-soft" aria-hidden="true">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-[#39a872] transition-[width] duration-300"
                style={{ width: `${(index / TOTAL) * 100}%` }}
              />
            </div>
            <h4 className="mt-3 font-heading text-base leading-snug font-extrabold text-foreground sm:text-lg">
              {question.q}
            </h4>
          </div>

          <div className="mt-3 grid gap-2">
            {question.options.map((option, optionIndex) => {
              const isAnswer = optionIndex === question.answer
              const isSelected = optionIndex === selected
              let stateClasses = 'border-border bg-surface hover:border-primary/40 hover:bg-surface-soft/60'
              if (answered) {
                if (isAnswer) stateClasses = 'border-primary bg-primary-soft text-primary-dark'
                else if (isSelected) stateClasses = 'border-danger-border bg-danger-soft text-danger-dark'
                else stateClasses = 'border-border bg-surface text-muted-foreground opacity-70'
              }

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => choose(optionIndex)}
                  disabled={answered}
                  className={`flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-left text-sm leading-snug font-semibold transition focus-visible:ring-3 focus-visible:ring-primary/30 focus-visible:outline-none ${stateClasses}`}
                >
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-lg text-xs font-extrabold ${
                      answered && isAnswer
                        ? 'bg-primary text-primary-foreground'
                        : answered && isSelected
                          ? 'bg-danger text-primary-foreground'
                          : 'bg-surface-soft text-muted-foreground'
                    }`}
                  >
                    {answered && isAnswer ? (
                      <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                    ) : answered && isSelected ? (
                      <CircleX className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      OPTION_LETTERS[optionIndex]
                    )}
                  </span>
                  <span>{option}</span>
                </button>
              )
            })}
          </div>

          {answered ? (
            <div className={`callout mt-3 ${isCorrect ? 'callout-green' : 'callout-danger'}`}>
              <p>
                <strong className="font-extrabold">{isCorrect ? '¡Correcto! ' : 'Respuesta incorrecta. '}</strong>
                {question.explain}
              </p>
            </div>
          ) : null}

          <div className="mt-4 flex justify-end">
            <button type="button" onClick={next} disabled={!answered} className="btn btn-primary btn-sm">
              {index + 1 >= TOTAL ? 'Ver resultado' : 'Siguiente pregunta'}
            </button>
          </div>
        </>
      )}
    </section>
  )
}
