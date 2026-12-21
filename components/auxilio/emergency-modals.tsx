'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { Check, Copy, PhoneCall, X } from 'lucide-react'

import { EMERGENCY_PRESETS } from './data'
import { Modal } from './modal'

interface DialModalProps {
  number: string | null
  onClose: () => void
  onCopy: (number: string) => void | Promise<void>
}

export function DialModal({ number, onClose, onCopy }: DialModalProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setCopied(false)
  }, [number])

  const handleCopy = async () => {
    if (!number) return
    await onCopy(number)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Modal open={number !== null} onClose={onClose} labelledBy="dial-modal-title">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <span className="pill pill-red">Centro de llamadas</span>
          <h2 id="dial-modal-title" className="mt-2 text-xl font-extrabold">
            Marcar número de emergencia
          </h2>
        </div>
        <button type="button" onClick={onClose} className="btn btn-outline btn-sm px-2.5" aria-label="Cerrar">
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Si el navegador bloqueó la llamada automática, copia o marca este número directamente en tu teléfono:
      </p>

      <p className="my-4 rounded-2xl border border-dashed border-danger-border bg-danger-soft p-4 text-center font-heading text-4xl font-extrabold tracking-wider text-danger-dark tabular-nums">
        {number}
      </p>

      <div className="flex flex-wrap gap-2">
        <a href={`tel:${number ?? ''}`} className="btn btn-danger flex-1">
          <PhoneCall className="size-4" aria-hidden="true" />
          Reintentar llamada
        </a>
        <button type="button" onClick={handleCopy} className="btn btn-primary flex-1">
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          {copied ? 'Número copiado' : 'Copiar número'}
        </button>
      </div>
    </Modal>
  )
}

interface EmergencyNumberModalProps {
  open: boolean
  current: string
  onClose: () => void
  onSave: (value: string) => void
}

export function EmergencyNumberModal({ open, current, onClose, onSave }: EmergencyNumberModalProps) {
  const [value, setValue] = useState(current)

  useEffect(() => {
    if (open) setValue(current)
  }, [open, current])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSave(value)
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy="emergency-modal-title">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <span className="pill pill-green">Configuración</span>
          <h2 id="emergency-modal-title" className="mt-2 text-xl font-extrabold">
            Número principal de emergencia
          </h2>
        </div>
        <button type="button" onClick={onClose} className="btn btn-outline btn-sm px-2.5" aria-label="Cerrar">
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="emergency-number" className="field-label">
          Teléfono local (bomberos, policía, ambulancia o emergencias)
        </label>
        <input
          id="emergency-number"
          type="tel"
          inputMode="tel"
          autoComplete="off"
          required
          maxLength={14}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="input"
          placeholder="Ej. 116"
        />

        <div className="mt-3 flex flex-wrap gap-2">
          {EMERGENCY_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setValue(preset)}
              aria-pressed={value === preset}
              className={`rounded-xl border px-3 py-1.5 text-sm font-bold transition ${
                value === preset
                  ? 'border-primary bg-primary-soft text-primary-dark'
                  : 'border-border bg-surface text-muted-foreground hover:bg-surface-soft'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Elige el número de tu localidad. Se guardará solo en este dispositivo y aparecerá en todos los botones de
          llamada.
        </p>

        <button type="submit" className="btn btn-primary btn-block mt-4">
          Guardar número
        </button>
      </form>
    </Modal>
  )
}
