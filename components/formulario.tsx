"use client"

import { useState } from "react"
import { trackFormSubmit } from "@/lib/tracking"

interface FormularioProps {
  area: string
}

export default function Formulario({ area }: FormularioProps) {
  const [enviado, setEnviado] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const data = {
      nombre: form.get("nombre"),
      telefono: form.get("telefono"),
      consulta: form.get("consulta"),
      area,
    }

    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => {})

    trackFormSubmit()
    setEnviado(true)
  }

  if (enviado) {
    return (
      <section
        id="formulario"
        className="bg-surface px-6 py-20 md:px-12 lg:px-24"
      >
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-semibold">Gracias por contactarnos</h2>
          <p className="mt-4 text-lg text-primary-light">
            Un abogado se comunicará con vos a la brevedad.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section
      id="formulario"
      className="bg-surface px-6 py-20 md:px-12 lg:px-24"
    >
      <div className="mx-auto max-w-xl">
        <h2 className="text-center text-3xl font-semibold md:text-4xl">
          Consultanos ahora
        </h2>
        <p className="mt-3 text-center text-lg text-primary-light">
          Dejanos tus datos y te contactamos a la brevedad
        </p>
        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium">
              Nombre completo
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              required
              className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="Tu nombre"
            />
          </div>
          <div>
            <label htmlFor="telefono" className="block text-sm font-medium">
              Teléfono
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              required
              className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="11 1234-5678"
            />
          </div>
          <div>
            <label htmlFor="consulta" className="block text-sm font-medium">
              Consulta breve
            </label>
            <textarea
              id="consulta"
              name="consulta"
              rows={3}
              required
              className="mt-1 w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="Contanos brevemente tu caso..."
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-accent px-8 py-3 font-semibold text-primary transition-colors hover:bg-accent-light"
          >
            Quiero asesoramiento
          </button>
        </form>
      </div>
    </section>
  )
}
