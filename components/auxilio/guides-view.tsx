'use client'

import { useMemo, useState } from 'react'
import { BookMarked, Search, X } from 'lucide-react'

import { CATEGORIES, PROTOCOLS } from './data'
import { ProtocolCard } from './protocol-card'

type CategoryFilter = (typeof CATEGORIES)[number]

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export function GuidesView() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('Todos')

  const filtered = useMemo(() => {
    const needle = normalize(query.trim())
    return PROTOCOLS.filter((protocol) => {
      if (category !== 'Todos' && protocol.category !== category) return false
      if (!needle) return true
      const haystack = normalize(
        `${protocol.title} ${protocol.summary} ${protocol.category} ${protocol.keywords} ${protocol.steps
          .map((step) => step.text)
          .join(' ')}`,
      )
      return haystack.includes(needle)
    })
  }, [query, category])

  const clearFilters = () => {
    setQuery('')
    setCategory('Todos')
  }

  return (
    <div className="grid gap-4">
      <section className="hero-card">
        <p className="eyebrow">
          <BookMarked className="size-3.5" aria-hidden="true" />
          Guías ilustradas
        </p>
        <h1 className="mt-3 text-3xl leading-[1.1] font-extrabold text-balance sm:text-4xl">
          Protocolos de primeros auxilios
        </h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
          Pensados para la realidad de Puno y del Perú: el altiplano, la ceja de selva, la chacra, la escuela y la
          casa. Cada guía incluye pasos ordenados, señales de alarma, errores que debes evitar y un consejo local.
        </p>
      </section>

      <div className="grid gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="protocol-search" className="sr-only">
            Buscar protocolo por síntoma o emergencia
          </label>
          <input
            id="protocol-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar por síntoma, producto o situación…"
            className="input py-3 pr-10 pl-10 shadow-card"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:bg-surface-soft"
              aria-label="Limpiar búsqueda"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Filtrar por categoría">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition ${
                category === item
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-surface text-muted-foreground hover:border-primary/30 hover:text-foreground'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'guía disponible' : 'guías disponibles'}
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((protocol) => (
            <ProtocolCard key={protocol.id} protocol={protocol} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-border bg-card p-8 text-center">
          <p className="font-heading text-lg font-extrabold">No encontramos esa guía</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Prueba con palabras como «soroche», «jergón», «helada», «Titicaca» o «ojo».
          </p>
          <button type="button" onClick={clearFilters} className="btn btn-primary btn-sm mt-4">
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  )
}
