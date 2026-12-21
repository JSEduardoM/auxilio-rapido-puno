'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { BriefcaseMedical, Download, Plus, RotateCcw, Trash2 } from 'lucide-react'

import { useAuxilio } from './app-context'
import { DEFAULT_KIT, KIT_STATUS_LABEL, STORAGE_KEYS, type KitItem, type KitStatus } from './data'

const STATUS_ORDER: KitStatus[] = ['ok', 'warn', 'empty']

const STATUS_DOT: Record<KitStatus, string> = {
  ok: 'bg-primary',
  warn: 'bg-[#e09f00]',
  empty: 'bg-danger',
}

function downloadFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export function KitView() {
  const { toast } = useAuxilio()
  const [items, setItems] = useState<KitItem[]>(DEFAULT_KIT)
  const [loaded, setLoaded] = useState(false)
  const [name, setName] = useState('')
  const [status, setStatus] = useState<KitStatus>('ok')

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.kit)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (Array.isArray(parsed)) setItems(parsed as KitItem[])
      }
    } catch {
      // Si el dato guardado está dañado, se usa la lista base.
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    window.localStorage.setItem(STORAGE_KEYS.kit, JSON.stringify(items))
  }, [items, loaded])

  const counts = {
    ok: items.filter((item) => item.status === 'ok').length,
    warn: items.filter((item) => item.status === 'warn').length,
    empty: items.filter((item) => item.status === 'empty').length,
  }

  const addItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const clean = name.trim().slice(0, 80)
    if (!clean) return
    setItems((current) => [{ id: Date.now(), name: clean, status }, ...current])
    setName('')
    setStatus('ok')
    toast('Ítem agregado al botiquín')
  }

  const cycleStatus = (id: number) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, status: STATUS_ORDER[(STATUS_ORDER.indexOf(item.status) + 1) % STATUS_ORDER.length] }
          : item,
      ),
    )
  }

  const removeItem = (id: number) => {
    setItems((current) => current.filter((item) => item.id !== id))
    toast('Ítem eliminado')
  }

  const restoreDefaults = () => {
    setItems(DEFAULT_KIT)
    toast('Lista base restaurada')
  }

  const exportJson = () => {
    downloadFile('botiquin.json', JSON.stringify(items, null, 2), 'application/json')
  }

  const exportCsv = () => {
    const rows = ['nombre,estado', ...items.map((item) => `"${item.name.replace(/"/g, '""')}",${item.status}`)]
    downloadFile('botiquin.csv', `\uFEFF${rows.join('\n')}`, 'text/csv;charset=utf-8')
  }

  return (
    <div className="grid gap-4">
      <section className="hero-card">
        <p className="eyebrow">
          <BriefcaseMedical className="size-3.5" aria-hidden="true" />
          Inventario local
        </p>
        <h1 className="mt-3 text-3xl leading-[1.1] font-extrabold text-balance sm:text-4xl">
          Botiquín para la casa, la chacra y el viaje
        </h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
          Controla qué tienes disponible, qué está por vencer y qué falta reponer antes de la próxima jornada o del
          viaje a la ciudad. Incluye manta térmica y protector solar para la altura.
        </p>
      </section>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl border border-border bg-card p-3 text-center shadow-card">
          <p className="font-heading text-2xl leading-none font-extrabold text-primary-dark tabular-nums">{counts.ok}</p>
          <p className="mt-1 text-xs font-semibold text-muted-foreground">Disponibles</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-3 text-center shadow-card">
          <p className="font-heading text-2xl leading-none font-extrabold text-warning tabular-nums">{counts.warn}</p>
          <p className="mt-1 text-xs font-semibold text-muted-foreground">Por vencer</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-3 text-center shadow-card">
          <p className="font-heading text-2xl leading-none font-extrabold text-danger tabular-nums">{counts.empty}</p>
          <p className="mt-1 text-xs font-semibold text-muted-foreground">Agotados</p>
        </div>
      </div>

      <section className="card card-accent" aria-labelledby="kit-title">
        <h2 id="kit-title" className="text-xl font-extrabold">
          Tu inventario
        </h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Toca el estado de un ítem para cambiarlo entre disponible, por vencer y agotado.
        </p>

        <form onSubmit={addItem} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <div className="flex-[2]">
            <label htmlFor="kit-name" className="sr-only">
              Nombre del ítem
            </label>
            <input
              id="kit-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={80}
              placeholder="Ej. Manta térmica, gasas, suero oral…"
              className="input"
              required
            />
          </div>
          <div className="flex-[1]">
            <label htmlFor="kit-status" className="sr-only">
              Estado
            </label>
            <select
              id="kit-status"
              value={status}
              onChange={(event) => setStatus(event.target.value as KitStatus)}
              className="input"
            >
              <option value="ok">Disponible</option>
              <option value="warn">Por vencer</option>
              <option value="empty">Agotado</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary shrink-0">
            <Plus className="size-4" aria-hidden="true" />
            Agregar
          </button>
        </form>

        <ul className="mt-3 divide-y divide-border">
          {items.length === 0 ? (
            <li className="py-6 text-center text-sm text-muted-foreground">
              Tu botiquín está vacío. Agrega el primer ítem o restaura la lista base.
            </li>
          ) : (
            items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <span className="flex min-w-0 flex-1 items-center gap-2.5 text-sm font-semibold sm:text-[0.95rem]">
                  <span className={`size-2.5 shrink-0 rounded-full ${STATUS_DOT[item.status]}`} aria-hidden="true" />
                  <span className="break-words">{item.name}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => cycleStatus(item.id)}
                    className="btn btn-outline btn-sm"
                    aria-label={`Cambiar estado de ${item.name}. Estado actual: ${KIT_STATUS_LABEL[item.status]}`}
                  >
                    {KIT_STATUS_LABEL[item.status]}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="btn btn-outline btn-sm px-2.5 text-danger"
                    aria-label={`Eliminar ${item.name}`}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                </span>
              </li>
            ))
          )}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
          <button type="button" onClick={exportJson} className="btn btn-outline btn-sm">
            <Download className="size-3.5" aria-hidden="true" />
            Exportar JSON
          </button>
          <button type="button" onClick={exportCsv} className="btn btn-outline btn-sm">
            <Download className="size-3.5" aria-hidden="true" />
            Exportar CSV
          </button>
          <button type="button" onClick={restoreDefaults} className="btn btn-outline btn-sm">
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Restaurar lista base
          </button>
        </div>
      </section>
    </div>
  )
}
