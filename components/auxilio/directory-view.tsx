'use client'

import { Building2, Copy, MapPin, PhoneCall } from 'lucide-react'

import { useAuxilio } from './app-context'
import { NATIONAL_LINES, PUNO_HOSPITALS, PUNO_TIPS } from './data'

const CITY_ORDER = ['Puno', 'Juliaca', 'Ayaviri']

export function DirectoryView() {
  const { call, toast } = useAuxilio()

  const copy = async (number: string) => {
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
  }

  return (
    <div className="grid gap-6">
      <section className="hero-card">
        <p className="eyebrow">
          <MapPin className="size-3.5" aria-hidden="true" />
          Directorio · Puno
        </p>
        <h1 className="mt-3 text-3xl leading-[1.1] font-extrabold text-balance sm:text-4xl">
          Teléfonos de emergencia en Puno
        </h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
          Números nacionales del Perú y hospitales de referencia en Puno, Juliaca y Ayaviri. Toca un número para
          llamar; si tu navegador bloquea la llamada, se mostrará para marcarlo a mano.
        </p>
      </section>

      <section aria-labelledby="national-title">
        <div className="mb-3">
          <h2 id="national-title" className="text-xl font-extrabold">
            Números nacionales
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">Gratuitos desde cualquier teléfono del Perú.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {NATIONAL_LINES.map((line) => (
            <article
              key={line.number}
              className="flex flex-col rounded-3xl border border-border bg-card p-4 shadow-card"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-heading text-base font-extrabold">{line.label}</p>
                  <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{line.detail}</p>
                </div>
                <span className="pill pill-green shrink-0 tabular-nums">{line.number}</span>
              </div>
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => call(line.number)} className="btn btn-danger btn-sm flex-1">
                  <PhoneCall className="size-4" aria-hidden="true" />
                  Llamar
                </button>
                <button
                  type="button"
                  onClick={() => copy(line.number)}
                  className="btn btn-outline btn-sm px-2.5"
                  aria-label={`Copiar número ${line.number} de ${line.label}`}
                >
                  <Copy className="size-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="hospitals-title">
        <div className="mb-3">
          <h2 id="hospitals-title" className="text-xl font-extrabold">
            Hospitales de referencia
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Emergencias las 24 horas. Si estás en otra provincia, acude a tu posta o centro de salud.
          </p>
        </div>

        <div className="grid gap-4">
          {CITY_ORDER.map((city) => (
            <div key={city} className="grid gap-2.5">
              <h3 className="flex items-center gap-2 font-heading text-base font-extrabold text-primary-dark">
                <MapPin className="size-4" aria-hidden="true" />
                {city}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {PUNO_HOSPITALS.filter((hospital) => hospital.city === city).map((hospital) => (
                  <article
                    key={hospital.number}
                    className="flex flex-col rounded-3xl border border-border bg-card p-4 shadow-card"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-heading text-base leading-snug font-extrabold">{hospital.name}</p>
                      <span className={hospital.network === 'MINSA' ? 'pill pill-green shrink-0' : 'pill pill-yellow shrink-0'}>
                        {hospital.network}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-snug text-muted-foreground">{hospital.address}</p>
                    <p className="mt-1 text-sm font-semibold text-foreground">{hospital.note}</p>
                    <div className="mt-auto flex items-center gap-2 pt-4">
                      <button
                        type="button"
                        onClick={() => call(hospital.number)}
                        className="btn btn-danger btn-sm flex-1"
                      >
                        <PhoneCall className="size-4" aria-hidden="true" />
                        <span className="tabular-nums">{hospital.display}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => copy(hospital.number)}
                        className="btn btn-outline btn-sm px-2.5"
                        aria-label={`Copiar número de ${hospital.name}`}
                      >
                        <Copy className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card card-accent" aria-labelledby="puno-tips-title">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary-dark">
            <Building2 className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2 id="puno-tips-title" className="text-xl font-extrabold">
              Cómo actuar en Puno
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Realidad del altiplano, las provincias y la ceja de selva.
            </p>
          </div>
        </div>

        <ul className="mt-4 grid gap-2.5">
          {PUNO_TIPS.map((tip) => (
            <li key={tip} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
          Los números fueron verificados en fuentes públicas en diciembre de 2026 y pueden cambiar: confirma con tu
          establecimiento de salud. Esta guía es orientativa y no reemplaza a los servicios de emergencia ni a un
          profesional de la salud.
        </p>
      </section>
    </div>
  )
}
