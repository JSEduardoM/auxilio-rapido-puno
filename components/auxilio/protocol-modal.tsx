'use client'

import { Ban, MapPin, PhoneCall, TriangleAlert, X } from 'lucide-react'

import { useAuxilio } from './app-context'
import type { Protocol } from './data'
import { ProtocolIcon } from './icons'
import { Modal } from './modal'

export function ProtocolModal({ protocol, onClose }: { protocol: Protocol | null; onClose: () => void }) {
  const { call, primaryNumber } = useAuxilio()

  return (
    <Modal open={Boolean(protocol)} onClose={onClose} labelledBy="protocol-modal-title">
      {protocol ? (
        <>
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <span className={protocol.urgent ? 'pill pill-red' : 'pill pill-green'}>{protocol.category}</span>
              <h2 id="protocol-modal-title" className="mt-2 text-xl leading-tight font-extrabold sm:text-2xl">
                {protocol.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{protocol.summary}</p>
            </div>
            <button type="button" onClick={onClose} className="btn btn-outline btn-sm px-2.5" aria-label="Cerrar protocolo">
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <ol className="grid gap-2.5">
            {protocol.steps.map((step, index) => (
              <li key={index} className="flex items-start gap-3 rounded-2xl border border-border bg-surface-soft/60 p-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-extrabold text-primary-dark">
                  {index + 1}
                </span>
                <span className="hidden size-11 shrink-0 place-items-center rounded-xl border border-border bg-card sm:grid">
                  <ProtocolIcon name={step.icon} className="size-5 text-primary-dark" />
                </span>
                <p className="pt-0.5 text-[0.95rem] leading-relaxed text-foreground">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-3 grid gap-2.5">
            <div className="callout callout-green">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <p>
                <strong className="font-extrabold">En Puno: </strong>
                {protocol.localTip}
              </p>
            </div>
            <div className="callout callout-danger">
              <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <p>
                <strong className="font-extrabold">Señales de alarma: </strong>
                {protocol.alarm}
              </p>
            </div>
            <div className="callout callout-warn">
              <Ban className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <p>
                <strong className="font-extrabold">Qué NO hacer: </strong>
                {protocol.dont}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => call()} className="btn btn-danger flex-1">
              <PhoneCall className="size-4" aria-hidden="true" />
              Llamar al {primaryNumber}
            </button>
            <button type="button" onClick={onClose} className="btn btn-outline">
              Cerrar
            </button>
          </div>
        </>
      ) : null}
    </Modal>
  )
}
