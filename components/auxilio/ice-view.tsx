'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { Contact, HeartPulse, PhoneCall, ShieldAlert } from 'lucide-react'

import { useAuxilio } from './app-context'
import { CallLink } from './call-link'
import { EMPTY_ICE, STORAGE_KEYS, type IceData } from './data'

type IceMode = 'edit' | 'view'

function cleanPhone(value: string) {
  return value.replace(/[^+\d]/g, '')
}

export function IceView() {
  const { toast } = useAuxilio()
  const [data, setData] = useState<IceData>(EMPTY_ICE)
  const [mode, setMode] = useState<IceMode>('edit')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.ice)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (parsed && typeof parsed === 'object') {
          setData({ ...EMPTY_ICE, ...(parsed as Partial<IceData>) })
        }
      }
    } catch {
      // Si el dato guardado está dañado, se empieza con la ficha vacía.
    }
    setLoaded(true)
  }, [])

  const update = (field: keyof IceData, value: string) => {
    setData((current) => ({ ...current, [field]: value }))
  }

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const clean: IceData = {
      nombre: data.nombre.trim().slice(0, 80),
      distrito: data.distrito.trim().slice(0, 80),
      sangre: data.sangre,
      seguro: data.seguro,
      contacto: data.contacto.trim().slice(0, 30),
      alergias: data.alergias.trim().slice(0, 300),
      condiciones: data.condiciones.trim().slice(0, 300),
    }
    setData(clean)
    window.localStorage.setItem(STORAGE_KEYS.ice, JSON.stringify(clean))
    toast('Ficha ICE guardada')
    setMode('view')
  }

  const phone = cleanPhone(data.contacto)
  const hasData = Boolean(
    data.nombre || data.distrito || data.contacto || data.alergias || data.condiciones || data.sangre || data.seguro,
  )

  return (
    <div className="grid gap-4">
      <section className="hero-card">
        <p className="eyebrow">
          <Contact className="size-3.5" aria-hidden="true" />
          En caso de emergencia
        </p>
        <h1 className="mt-3 text-3xl leading-[1.1] font-extrabold text-balance sm:text-4xl">Ficha ICE</h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
          Guarda tus datos médicos, tu distrito, tu seguro (SIS o EsSalud) y un contacto de emergencia para que
          cualquier persona pueda ayudar rápido en una posta, centro de salud u hospital. La información se queda solo
          en este dispositivo.
        </p>
      </section>

      <section className="card card-accent" aria-labelledby="ice-title">
        <h2 id="ice-title" className="sr-only">
          Datos de la ficha ICE
        </h2>

        <div className="mb-4 inline-flex rounded-xl bg-surface-soft p-1" role="group" aria-label="Modo de la ficha ICE">
          <button
            type="button"
            onClick={() => setMode('edit')}
            aria-pressed={mode === 'edit'}
            className={`btn btn-sm ${mode === 'edit' ? 'btn-primary' : 'btn-ghost'}`}
          >
            Editar ficha
          </button>
          <button
            type="button"
            onClick={() => setMode('view')}
            aria-pressed={mode === 'view'}
            className={`btn btn-sm ${mode === 'view' ? 'btn-primary' : 'btn-ghost'}`}
          >
            Vista rápida
          </button>
        </div>

        {mode === 'edit' ? (
          <form onSubmit={save}>
            <div className="mb-3.5">
              <label htmlFor="ice-nombre" className="field-label">
                Nombre completo
              </label>
              <input
                id="ice-nombre"
                type="text"
                value={data.nombre}
                onChange={(event) => update('nombre', event.target.value)}
                maxLength={80}
                className="input"
                placeholder="Ej. María Quispe Mamani"
              />
            </div>

            <div className="mb-3.5 grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="ice-distrito" className="field-label">
                  Distrito, provincia o comunidad
                </label>
                <input
                  id="ice-distrito"
                  type="text"
                  value={data.distrito}
                  onChange={(event) => update('distrito', event.target.value)}
                  maxLength={80}
                  className="input"
                  placeholder="Ej. Comunidad de Chucuito, Puno"
                />
              </div>
              <div>
                <label htmlFor="ice-contacto" className="field-label">
                  Contacto de emergencia (teléfono)
                </label>
                <input
                  id="ice-contacto"
                  type="tel"
                  inputMode="tel"
                  value={data.contacto}
                  onChange={(event) => update('contacto', event.target.value)}
                  maxLength={30}
                  className="input"
                  placeholder="Ej. +51 951 000 000"
                />
              </div>
            </div>

            <div className="mb-3.5 grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="ice-sangre" className="field-label">
                  Grupo sanguíneo
                </label>
                <select
                  id="ice-sangre"
                  value={data.sangre}
                  onChange={(event) => update('sangre', event.target.value)}
                  className="input"
                >
                  <option value="">No especificado</option>
                  <option value="O+">O+</option>
                  <option value="O-">O−</option>
                  <option value="A+">A+</option>
                  <option value="A-">A−</option>
                  <option value="B+">B+</option>
                  <option value="B-">B−</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB−</option>
                </select>
              </div>
              <div>
                <label htmlFor="ice-seguro" className="field-label">
                  Seguro de salud
                </label>
                <select
                  id="ice-seguro"
                  value={data.seguro}
                  onChange={(event) => update('seguro', event.target.value)}
                  className="input"
                >
                  <option value="">No especificado</option>
                  <option value="SIS">SIS</option>
                  <option value="EsSalud">EsSalud</option>
                  <option value="Privado / EPS">Privado / EPS</option>
                  <option value="Ninguno">Ninguno</option>
                </select>
              </div>
            </div>

            <div className="mb-3.5">
              <label htmlFor="ice-alergias" className="field-label">
                Alergias conocidas
              </label>
              <textarea
                id="ice-alergias"
                rows={2}
                value={data.alergias}
                onChange={(event) => update('alergias', event.target.value)}
                maxLength={300}
                className="input resize-y"
                placeholder="Medicamentos, alimentos, látex, picaduras…"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="ice-condiciones" className="field-label">
                Condiciones médicas y medicación
              </label>
              <textarea
                id="ice-condiciones"
                rows={2}
                value={data.condiciones}
                onChange={(event) => update('condiciones', event.target.value)}
                maxLength={300}
                className="input resize-y"
                placeholder="Asma, diabetes, anticoagulantes…"
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={!loaded}>
              Guardar ficha ICE
            </button>
          </form>
        ) : (
          <div>
            {hasData ? (
              <div className="rounded-3xl border-2 border-danger/60 bg-surface p-5">
                <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
                  <div>
                    <p className="text-xs font-extrabold tracking-[0.12em] text-danger-dark uppercase">
                      Ficha de emergencia
                    </p>
                    <p className="mt-1 font-heading text-2xl leading-tight font-extrabold">
                      {data.nombre || 'Nombre no registrado'}
                    </p>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-danger-soft text-danger-dark">
                    <HeartPulse className="size-6" aria-hidden="true" />
                  </span>
                </div>

                <dl>
                  <div className="border-b border-border py-3">
                    <dt className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">
                      Distrito, provincia o comunidad
                    </dt>
                    <dd className="mt-0.5 text-lg font-bold break-words">{data.distrito || 'No registrado'}</dd>
                  </div>
                  <div className="border-b border-border py-3">
                    <dt className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">
                      Grupo sanguíneo
                    </dt>
                    <dd className="mt-0.5 text-lg font-bold">{data.sangre || 'No especificado'}</dd>
                  </div>
                  <div className="border-b border-border py-3">
                    <dt className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">
                      Seguro de salud
                    </dt>
                    <dd className="mt-0.5 text-lg font-bold">{data.seguro || 'No especificado'}</dd>
                  </div>
                  <div className="border-b border-border py-3">
                    <dt className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">
                      Contacto de emergencia
                    </dt>
                    <dd className="mt-0.5 text-lg font-bold break-words">{data.contacto || 'No registrado'}</dd>
                    {phone ? (
                      <CallLink number={phone} className="btn btn-danger btn-sm mt-2.5">
                        <PhoneCall className="size-4" aria-hidden="true" />
                        Llamar a mi contacto ICE
                      </CallLink>
                    ) : null}
                  </div>
                  <div className="border-b border-border py-3">
                    <dt className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">Alergias</dt>
                    <dd className="mt-0.5 text-[1.02rem] font-semibold break-words">
                      {data.alergias || 'Ninguna registrada'}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">
                      Condiciones y medicación
                    </dt>
                    <dd className="mt-0.5 text-[1.02rem] font-semibold break-words">
                      {data.condiciones || 'Ninguna registrada'}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-border p-8 text-center">
                <ShieldAlert className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
                <p className="mt-2 font-heading text-lg font-extrabold">Todavía no registraste tus datos</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Completa la ficha para tener un contacto y tu información médica a mano.
                </p>
                <button type="button" onClick={() => setMode('edit')} className="btn btn-primary btn-sm mt-4">
                  Completar ficha
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
