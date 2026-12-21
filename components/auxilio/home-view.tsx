'use client'

import { ArrowRight, BookOpen, BriefcaseMedical, Contact, MapPin, Sprout, Stethoscope } from 'lucide-react'

import { useAuxilio } from './app-context'
import { EppChecklist } from './epp-checklist'
import { EyeWashTimer } from './eyewash-timer'
import { FEATURED_PROTOCOL_IDS, findProtocol } from './data'
import { Metronome } from './metronome'
import { PasCard } from './pas-card'
import { ProtocolCard } from './protocol-card'
import { QuizCard } from './quiz-card'

const featuredProtocols = FEATURED_PROTOCOL_IDS.map(findProtocol).filter((protocol) => protocol !== undefined)

export function HomeView() {
  const { navigate } = useAuxilio()

  return (
    <div className="grid gap-4">
      <section className="hero-card">
        <p className="eyebrow">
          <Sprout className="size-3.5" aria-hidden="true" />
          Puno · Altiplano · Ceja de selva
        </p>
        <h1 className="mt-3 text-3xl leading-[1.08] font-extrabold text-balance sm:text-[2.6rem]">
          ¿Qué está pasando?
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
          Primeros auxilios pensados para la realidad de Puno: el altiplano, la ceja de selva, la chacra, la escuela y
          la casa. Sigue el protocolo P.A.S., evalúa la urgencia y actúa paso a paso.
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button type="button" onClick={() => navigate('triaje')} className="btn btn-primary">
            <Stethoscope className="size-4" aria-hidden="true" />
            Hacer triaje rápido
          </button>
          <button type="button" onClick={() => navigate('guias')} className="btn btn-outline">
            <BookOpen className="size-4" aria-hidden="true" />
            Ver todas las guías
          </button>
        </div>
      </section>

      <PasCard />

      <div className="section-head">
        <div>
          <h2 className="text-xl font-extrabold">Situaciones críticas</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Lo más frecuente en Puno: altura, frío, chacra y ceja de selva.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('guias')}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline"
        >
          Ver todas
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {featuredProtocols.map((protocol) => (
          <ProtocolCard key={protocol.id} protocol={protocol} />
        ))}
      </div>

      <div className="section-head">
        <div>
          <h2 className="text-xl font-extrabold">Herramientas de bolsillo</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">Dos apoyos que puedes usar mientras esperas ayuda.</p>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Metronome />
        <EyeWashTimer />
      </div>

      <div className="section-head">
        <div>
          <h2 className="text-xl font-extrabold">Prepárate antes de necesitarlo</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">Prevención para la escuela, la familia y la brigada.</p>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <EppChecklist />
        <QuizCard />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <button
          type="button"
          onClick={() => navigate('directorio')}
          className="flex items-center gap-3 rounded-3xl border border-border bg-card p-4 text-left shadow-card transition hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-primary/30 focus-visible:outline-none"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary-dark">
            <MapPin className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-heading text-base font-extrabold">Directorio de emergencias de Puno</span>
            <span className="block text-sm text-muted-foreground">
              Hospitales de Puno, Juliaca y Ayaviri con llamada directa.
            </span>
          </span>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => navigate('botiquin')}
          className="flex items-center gap-3 rounded-3xl border border-border bg-card p-4 text-left shadow-card transition hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-primary/30 focus-visible:outline-none"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary-dark">
            <BriefcaseMedical className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-heading text-base font-extrabold">Tu botiquín, siempre listo</span>
            <span className="block text-sm text-muted-foreground">Revisa disponibilidad y fechas de vencimiento.</span>
          </span>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => navigate('ice')}
          className="flex items-center gap-3 rounded-3xl border border-border bg-card p-4 text-left shadow-card transition hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-primary/30 focus-visible:outline-none"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary-dark">
            <Contact className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-heading text-base font-extrabold">Tu ficha ICE puede ayudar</span>
            <span className="block text-sm text-muted-foreground">Datos médicos y contacto listos para una urgencia.</span>
          </span>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
