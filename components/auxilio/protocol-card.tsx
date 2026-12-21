'use client'

import { ArrowRight } from 'lucide-react'

import { useAuxilio } from './app-context'
import type { Protocol } from './data'
import { ProtocolIcon } from './icons'

export function ProtocolCard({ protocol }: { protocol: Protocol }) {
  const { openProtocol } = useAuxilio()

  return (
    <button
      type="button"
      onClick={() => openProtocol(protocol.id)}
      className="group flex flex-col gap-3 rounded-3xl border border-border bg-card p-4 text-left shadow-card transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-primary/30 focus-visible:outline-none"
    >
      <span className="flex items-center justify-between gap-2">
        <span className={protocol.urgent ? 'pill pill-red' : 'pill pill-neutral'}>{protocol.category}</span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 text-primary-dark transition-transform group-hover:translate-x-0.5"
        />
      </span>
      <span className="grid h-24 place-items-center rounded-2xl border border-border bg-surface-soft">
        <ProtocolIcon name={protocol.icon} className="size-10 text-primary" />
      </span>
      <span className="block">
        <span className="block font-heading text-[1.02rem] leading-tight font-extrabold text-foreground">
          {protocol.title}
        </span>
        <span className="mt-1 block text-sm leading-snug text-muted-foreground">{protocol.summary}</span>
      </span>
    </button>
  )
}
