'use client'

import type { AnchorHTMLAttributes, MouseEvent } from 'react'

import { useAuxilio } from './app-context'
import { DEFAULT_NUMBER } from './data'

export function sanitizeNumber(value: string) {
  return value.replace(/[^+\d]/g, '').slice(0, 14)
}

function hasPhoneDialer() {
  if (typeof navigator === 'undefined') return false
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile/i.test(navigator.userAgent)
  const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false
  const hasTouch = navigator.maxTouchPoints > 0
  return mobileUa || (coarsePointer && hasTouch)
}

interface CallLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  number?: string
}

export function CallLink({ number, onClick, children, ...props }: CallLinkProps) {
  const { primaryNumber, call } = useAuxilio()
  const clean = sanitizeNumber(number ?? primaryNumber) || DEFAULT_NUMBER

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    // En el celular el enlace tel: abre el marcador nativo. En equipos sin teléfono
    // mostramos el modal con el número para copiar o marcar a mano.
    if (!hasPhoneDialer()) {
      event.preventDefault()
      call(clean)
    }
  }

  return (
    <a href={`tel:${clean}`} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}
