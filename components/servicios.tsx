interface Servicio {
  titulo: string
  descripcion: string
}

interface ServiciosProps {
  items: Servicio[]
}

export default function Servicios({ items }: ServiciosProps) {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-3xl font-semibold md:text-4xl">
          Servicios legales
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-primary-light">
          Ofrecemos asesoramiento integral en cada una de las siguientes áreas
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((s) => (
            <div
              key={s.titulo}
              className="rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:border-accent"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent">
                  ✓
                </div>
                <div>
                  <h3 className="font-semibold">{s.titulo}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-primary-light">
                    {s.descripcion}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
