import Link from "next/link"

const variants = [
  {
    id: "home1",
    titulo: "Hero con foto",
    descripcion:
      "Foto grupal con overlay oscuro. Hero inmersivo con badge y dos CTAs.",
    tag: "Actual",
  },
  {
    id: "home2",
    titulo: "Stats cards",
    descripcion:
      "Hero con foto y gradient. Stats de 20+ años y más información superpuestos a la derecha.",
    tag: "Moderno",
  },
  {
    id: "home3",
    titulo: "Centrado con foto",
    descripcion:
      "Hero centrado con foto al 40% de opacidad y gradient sutil. Badge y CTAs claros.",
    tag: "Clean",
  },
  {
    id: "home4",
    titulo: "Hero abajo",
    descripcion:
      "Foto a pantalla completa con contenido abajo. El contenido se desliza sobre la imagen.",
    tag: "Bold",
  },
  {
    id: "home5",
    titulo: "Split con formulario",
    descripcion:
      "Hero dividido con formulario visible en el hero para conversión directa.",
    tag: "Conversión",
  },
  {
    id: "home6",
    titulo: "Dark mode elegante",
    descripcion:
      "Fondo oscuro (#0A0F1A), dorado como acento, estilo premium y sofisticado.",
    tag: "Premium",
  },
  {
    id: "home7",
    titulo: "Magazine editorial",
    descripcion:
      "Layout asimétrico tipo revista. Números de área, líneas divisorias, texto a la izquierda.",
    tag: "Editorial",
  },
]

export default function HomeIndex() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 md:px-12 lg:px-24">
        <span className="text-sm font-semibold text-primary">
          Froimovici & Asociados
        </span>
        <span className="text-xs text-primary-light">
          Selector de diseño
        </span>
      </header>

      <main className="flex-1 px-6 py-16 md:px-12 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-serif text-4xl md:text-5xl">
            Elegí un diseño para la home
          </h1>
          <p className="mt-4 text-lg text-primary-light">
            7 variantes con el mismo contenido, distinto enfoque visual.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {variants.map((v) => (
              <Link
                key={v.id}
                href={`/${v.id}`}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:border-accent hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-accent/10 px-3 py-0.5 text-xs font-semibold text-accent">
                      {v.tag}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold group-hover:text-accent">
                      {v.titulo}
                    </h3>
                  </div>
                  <span className="shrink-0 text-accent transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
                <p className="mt-4 leading-relaxed text-primary-light">
                  {v.descripcion}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-200 bg-white px-6 py-6 text-center text-xs text-gray-400 md:px-12 lg:px-24">
        <p>
          &copy; {new Date().getFullYear()} Froimovici & Asociados. Todos los
          derechos reservados.
        </p>
      </footer>
    </div>
  )
}
