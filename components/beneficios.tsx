interface Beneficio {
  titulo: string
  descripcion: string
}

interface BeneficiosProps {
  items: Beneficio[]
}

export default function Beneficios({ items }: BeneficiosProps) {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-3xl font-semibold md:text-4xl">
          ¿Por qué elegirnos?
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-primary-light">
          Más de 20 años de experiencia acompañando a nuestros clientes
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          {items.map((b) => (
            <div
              key={b.titulo}
              className="rounded-2xl border border-gray-100 bg-white p-8"
            >
              <h3 className="text-lg font-semibold">{b.titulo}</h3>
              <p className="mt-3 leading-relaxed text-primary-light">
                {b.descripcion}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
