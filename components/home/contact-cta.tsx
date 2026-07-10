'use client'

import { useState, type FormEvent } from 'react'
import { Check, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { ADDRESS, EMAIL, PHONE } from '@/lib/contact'

export function ContactCta() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contacto" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-gold" />
                <span className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">
                  Contacto
                </span>
              </div>
              <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-balance lg:text-5xl">
                Estamos para acompañarte
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                Solicitá un turno o dejanos tu consulta. Un integrante del estudio se comunicará con
                vos a la brevedad para asesorarte.
              </p>

              <ul className="mt-10 space-y-6">
              <li className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-secondary text-gold">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Oficina</p>
                  <p className="text-sm text-muted-foreground">{ADDRESS.short}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-secondary text-gold">
                  <Phone className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Teléfono</p>
                  <a
                    href={`tel:${PHONE.tel}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {PHONE.display}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-secondary text-gold">
                  <Mail className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Email</p>
                  <a
                    href={EMAIL.mailto}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {EMAIL.display}
                  </a>
                </div>
              </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-sm border border-border bg-card p-8 lg:p-10">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <span className="flex size-14 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Check className="size-7" />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl font-medium">¡Consulta enviada!</h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    Gracias por escribirnos. Nos pondremos en contacto con vos a la brevedad.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Nombre" htmlFor="nombre">
                      <input
                        id="nombre"
                        name="nombre"
                        type="text"
                        required
                        className="input-base"
                        placeholder="Tu nombre"
                      />
                    </Field>
                    <Field label="Apellido" htmlFor="apellido">
                      <input
                        id="apellido"
                        name="apellido"
                        type="text"
                        required
                        className="input-base"
                        placeholder="Tu apellido"
                      />
                    </Field>
                  </div>
                  <Field label="Email" htmlFor="email">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="input-base"
                      placeholder="tu@email.com"
                    />
                  </Field>
                  <Field label="Teléfono" htmlFor="telefono">
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      className="input-base"
                      placeholder="+54 11 ..."
                    />
                  </Field>
                  <Field label="Consulta" htmlFor="mensaje">
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      required
                      rows={4}
                      className="input-base resize-none"
                      placeholder="Contanos brevemente tu caso"
                    />
                  </Field>
                  <button
                    type="submit"
                    className="w-full rounded-sm bg-wine px-6 py-3.5 text-sm font-semibold text-wine-foreground transition-colors hover:bg-wine/90"
                  >
                    Enviar consulta
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  )
}
