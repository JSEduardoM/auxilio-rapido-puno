'use client'

import { useState } from 'react'
import { Check, HardHat, ShieldCheck } from 'lucide-react'

import { EPP_ITEMS } from './data'

export function EppChecklist() {
  const [checked, setChecked] = useState<boolean[]>(() => EPP_ITEMS.map(() => false))

  const total = EPP_ITEMS.length
  const done = checked.filter(Boolean).length
  const allDone = done === total

  const toggle = (index: number) => {
    setChecked((current) => current.map((value, i) => (i === index ? !value : value)))
  }

  return (
    <section className="card card-accent flex flex-col" aria-labelledby="epp-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 id="epp-title" className="text-lg font-extrabold">
            Checklist antes de salir al campo
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Revisa en 30 segundos lo esencial para la chacra, la obra o la escuela.
          </p>
        </div>
        <span className={allDone ? 'pill pill-green' : 'pill pill-neutral'}>
          {allDone ? (
            <>
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Listo
            </>
          ) : (
            <span className="tabular-nums">
              {done} / {total}
            </span>
          )}
        </span>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-soft" aria-hidden="true">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-[#39a872] transition-[width] duration-300"
          style={{ width: `${(done / total) * 100}%` }}
        />
      </div>

      <ul className="mt-3 grid flex-1 gap-1">
        {EPP_ITEMS.map((item, index) => (
          <li key={item}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl px-1.5 py-2 text-sm leading-snug transition-colors hover:bg-surface-soft/70">
              <input
                type="checkbox"
                checked={checked[index]}
                onChange={() => toggle(index)}
                className="peer sr-only"
              />
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-border bg-surface text-transparent transition peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-3 peer-focus-visible:ring-primary/30">
                <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
              </span>
              <span className={checked[index] ? 'text-muted-foreground line-through' : 'text-foreground'}>{item}</span>
            </label>
          </li>
        ))}
      </ul>

      <p className="mt-3 flex items-start gap-2 border-t border-border pt-3 text-sm text-muted-foreground">
        <HardHat className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        Si falta un equipo de protección, no inicies la tarea: avisa a tu responsable o docente.
      </p>
    </section>
  )
}
