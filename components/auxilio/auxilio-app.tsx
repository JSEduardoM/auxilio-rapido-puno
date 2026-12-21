'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  BookOpen,
  BriefcaseMedical,
  Contact,
  Cross,
  House,
  MapPin,
  Phone,
  Settings2,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react'

import { cn } from '@/lib/utils'

import { AuxilioContext, type AuxilioContextValue, type ViewId } from './app-context'
import { DEFAULT_NUMBER, findProtocol, SECONDARY_NUMBERS, STORAGE_KEYS } from './data'
import { DirectoryView } from './directory-view'
import { DialModal, EmergencyNumberModal } from './emergency-modals'
import { GuidesView } from './guides-view'
import { HomeView } from './home-view'
import { IceView } from './ice-view'
import { KitView } from './kit-view'
import { ProtocolModal } from './protocol-modal'
import { TriageView } from './triage-view'

const NAV_ITEMS: Array<{ id: ViewId; label: string; Icon: LucideIcon }> = [
  { id: 'inicio', label: 'Inicio', Icon: House },
  { id: 'guias', label: 'Guías', Icon: BookOpen },
  { id: 'triaje', label: 'Triaje', Icon: Stethoscope },
  { id: 'directorio', label: 'Directorio', Icon: MapPin },
  { id: 'botiquin', label: 'Botiquín', Icon: BriefcaseMedical },
  { id: 'ice', label: 'Ficha ICE', Icon: Contact },
]

const BOTTOM_NAV_LABELS: Record<ViewId, string> = {
  inicio: 'Inicio',
  guias: 'Guías',
  triaje: 'Triaje',
  directorio: 'Directorio',
  botiquin: 'Botiquín',
  ice: 'ICE',
}

function sanitizeNumber(value: string) {
  return value.replace(/[^+\d]/g, '').slice(0, 14)
}

export default function AuxilioApp() {
  const [view, setView] = useState<ViewId>('inicio')
  const [primaryNumber, setPrimaryNumber] = useState(DEFAULT_NUMBER)
  const [activeProtocolId, setActiveProtocolId] = useState<string | null>(null)
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false)
  const [dialNumber, setDialNumber] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState('')
  const [toastVisible, setToastVisible] = useState(false)
  const toastTimer = useRef<number | null>(null)

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEYS.emergency)
    if (stored && sanitizeNumber(stored)) setPrimaryNumber(stored)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  const toast = useCallback((message: string) => {
    setToastMessage(message)
    setToastVisible(true)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToastVisible(false), 2600)
  }, [])

  const navigate = useCallback((next: ViewId) => {
    setView(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openProtocol = useCallback((id: string) => {
    setActiveProtocolId(id)
  }, [])

  const call = useCallback(
    (raw?: string) => {
      const clean = sanitizeNumber(raw ?? primaryNumber) || DEFAULT_NUMBER
      const inIframe = window.self !== window.top
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

      if (isMobile && !inIframe) {
        window.location.href = `tel:${clean}`
      }
      setDialNumber(clean)
    },
    [primaryNumber],
  )

  const copyNumber = useCallback(
    async (number: string) => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(number)
          toast(`Número ${number} copiado`)
          return
        }
      } catch {
        // Sin permiso de portapapeles: se muestra el número para marcarlo a mano.
      }
      toast(`Marca el ${number} en tu teléfono`)
    },
    [toast],
  )

  const savePrimaryNumber = useCallback(
    (value: string) => {
      const clean = sanitizeNumber(value) || DEFAULT_NUMBER
      window.localStorage.setItem(STORAGE_KEYS.emergency, clean)
      setPrimaryNumber(clean)
      setEmergencyModalOpen(false)
      toast('Número de emergencia actualizado')
    },
    [toast],
  )

  const contextValue = useMemo<AuxilioContextValue>(
    () => ({ view, navigate, openProtocol, primaryNumber, call, toast }),
    [view, navigate, openProtocol, primaryNumber, call, toast],
  )

  const activeProtocol = activeProtocolId ? (findProtocol(activeProtocolId) ?? null) : null

  return (
    <AuxilioContext.Provider value={contextValue}>
      <div className="min-h-dvh bg-background text-foreground">
        <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur-md">
          <div className="container-app flex items-center justify-between gap-3 py-2.5">
            <button
              type="button"
              onClick={() => navigate('inicio')}
              className="flex shrink-0 items-center gap-2.5 rounded-2xl text-left focus-visible:ring-3 focus-visible:ring-primary/30 focus-visible:outline-none"
              aria-label="Auxilio Rápido Puno, ir al inicio"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary-dark to-primary text-primary-foreground shadow-[0_6px_14px_rgba(20,108,67,0.25)]">
                <Cross className="size-5" strokeWidth={2.6} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-heading text-[1.08rem] leading-none font-extrabold tracking-tight">
                  Auxilio Rápido
                </span>
                <span className="mt-1 block text-[0.62rem] leading-none font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  Puno · Perú
                </span>
              </span>
            </button>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
              {NAV_ITEMS.map((item) => {
                const active = view === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition-colors focus-visible:ring-3 focus-visible:ring-primary/30 focus-visible:outline-none',
                      active
                        ? 'bg-primary-soft text-primary-dark ring-1 ring-primary/20'
                        : 'text-muted-foreground hover:bg-surface-soft hover:text-foreground',
                    )}
                  >
                    <item.Icon className="size-4" aria-hidden="true" />
                    {item.label}
                  </button>
                )
              })}
            </nav>

            <button
              type="button"
              onClick={() => call()}
              className="btn btn-danger btn-sm shrink-0"
              aria-label={`Llamar al número de emergencia ${primaryNumber}`}
            >
              <Phone className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Llamar</span>
              <span className="tabular-nums">{primaryNumber}</span>
            </button>
          </div>
        </header>

        <div className="border-b border-danger-border bg-danger-soft/70">
          <div className="container-app flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2">
            <p className="flex items-center gap-2 text-sm font-extrabold text-danger-dark">
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-danger" />
                <span className="relative inline-flex size-2.5 rounded-full bg-danger" />
              </span>
              Emergencias:
              <span className="tabular-nums">{primaryNumber}</span>
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {SECONDARY_NUMBERS.map((item) => (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => call(item.number)}
                  className="inline-flex items-center gap-1 rounded-xl border border-danger-border bg-card px-2.5 py-1.5 text-xs font-bold text-danger-dark transition-colors hover:bg-danger-soft focus-visible:ring-3 focus-visible:ring-danger/30 focus-visible:outline-none"
                  aria-label={`Llamar a ${item.label}, número ${item.number}`}
                >
                  <Phone className="size-3.5" aria-hidden="true" />
                  <span className="tabular-nums">{item.number}</span>
                  <span className="hidden font-semibold text-danger-dark/80 sm:inline">· {item.label}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setEmergencyModalOpen(true)}
                className="grid size-8 place-items-center rounded-xl border border-danger-border bg-card text-danger-dark transition-colors hover:bg-danger-soft focus-visible:ring-3 focus-visible:ring-danger/30 focus-visible:outline-none"
                aria-label="Configurar número principal de emergencia"
              >
                <Settings2 className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <p className="container-app pb-2 text-[0.78rem] leading-snug text-muted-foreground">
            En Puno el 106 puede fallar: si no responde, marca el 116 o el hospital más cercano. Esta guía es apoyo
            orientativo y no sustituye a los servicios de emergencia ni a un profesional de la salud.
          </p>
        </div>

        <main className="container-app pt-4 pb-[calc(92px+env(safe-area-inset-bottom))] lg:pt-6 lg:pb-14">
          <div key={view} className="animate-fade-up">
            {view === 'inicio' ? <HomeView /> : null}
            {view === 'guias' ? <GuidesView /> : null}
            {view === 'triaje' ? <TriageView /> : null}
            {view === 'directorio' ? <DirectoryView /> : null}

            {view === 'botiquin' ? <KitView /> : null}
            {view === 'ice' ? <IceView /> : null}
          </div>
        </main>

        <nav
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
          aria-label="Navegación móvil"
        >
          <div className="grid grid-cols-6">
            {NAV_ITEMS.map((item) => {
              const active = view === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex h-[68px] flex-col items-center justify-center gap-1 text-[0.68rem] font-bold transition-colors',
                    active ? 'text-primary' : 'text-muted-foreground',
                  )}
                >
                  <span
                    className={cn(
                      'grid h-7 w-12 place-items-center rounded-full transition-colors',
                      active && 'bg-primary-soft',
                    )}
                  >
                    <item.Icon className="size-5" strokeWidth={active ? 2.4 : 2} aria-hidden="true" />
                  </span>
                  {BOTTOM_NAV_LABELS[item.id]}
                </button>
              )
            })}
          </div>
        </nav>

        <ProtocolModal protocol={activeProtocol} onClose={() => setActiveProtocolId(null)} />
        <DialModal number={dialNumber} onClose={() => setDialNumber(null)} onCopy={copyNumber} />
        <EmergencyNumberModal
          open={emergencyModalOpen}
          current={primaryNumber}
          onClose={() => setEmergencyModalOpen(false)}
          onSave={savePrimaryNumber}
        />

        <div
          role="status"
          aria-live="polite"
          className={cn(
            'pointer-events-none fixed bottom-[calc(92px+env(safe-area-inset-bottom))] left-1/2 z-[200] max-w-[90vw] -translate-x-1/2 rounded-2xl bg-foreground px-4 py-2 text-center text-sm font-semibold text-background shadow-float transition-all duration-200 lg:bottom-6',
            toastVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
          )}
        >
          {toastMessage}
        </div>
      </div>
    </AuxilioContext.Provider>
  )
}
