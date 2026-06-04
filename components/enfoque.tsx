interface EnfoqueProps {
  titulo: string
  descripcion: string
  destacados: string[]
}

export default function Enfoque({ titulo, descripcion, destacados }: EnfoqueProps) {
  return (
    <section className="bg-primary px-6 py-20 text-white md:px-12 lg:px-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-serif text-3xl md:text-4xl">{titulo}</h2>
        <p className="mt-6 leading-relaxed text-gray-300">{descripcion}</p>
        <ul className="mt-8 space-y-3">
          {destacados.map((d) => (
            <li key={d} className="flex items-start gap-3">
              <span className="mt-1 text-accent">◆</span>
              <span className="text-gray-300">{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
