'use client'

import { createContext, useContext } from 'react'

export type ViewId = 'inicio' | 'guias' | 'triaje' | 'directorio' | 'botiquin' | 'ice'

export interface AuxilioContextValue {
  view: ViewId
  navigate: (view: ViewId) => void
  openProtocol: (id: string) => void
  primaryNumber: string
  call: (raw?: string) => void
  toast: (message: string) => void
}

export const AuxilioContext = createContext<AuxilioContextValue | null>(null)

export function useAuxilio() {
  const value = useContext(AuxilioContext)
  if (!value) {
    throw new Error('useAuxilio debe usarse dentro de AuxilioApp')
  }
  return value
}
