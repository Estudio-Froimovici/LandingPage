import Image from "next/image"

interface Abogado {
  nombre: string
  apellido: string
  titulo: string
  telefono: string
  email: string
  imagen: string
}

const abogados: Abogado[] = [
  {
    nombre: "Emanuel G.",
    apellido: "Froimovici",
    titulo: "Abogado",
    telefono: "+54 911 5863-9411",
    email: "emanuelfroi7@gmail.com",
    imagen: "/imagenes/abogado1.avif",
  },
  {
    nombre: "Jorge D.",
    apellido: "Froimovici",
    titulo: "Abogado | Socio Fundador",
    telefono: "+54 911 5007-3233",
    email: "froimovici@gmail.com",
    imagen: "/imagenes/abogado2.avif",
  },
  {
    nombre: "Mauricio G.",
    apellido: "Furmanski",
    titulo: "Abogado",
    telefono: "+54 911 2456-9334",
    email: "furmanskimauricio@gmail.com",
    imagen: "/imagenes/abogado3.avif",
  },
]

export default function Abogados() {
  return (
    <section className="bg-surface px-6 py-20 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-center text-3xl font-semibold md:text-4xl">
          Nuestros abogados
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-primary-light">
          Conocé a nuestro equipo de profesionales
        </p>
        <div className="grid gap-8 md:grid-cols-3">
          {abogados.map((a) => (
            <div
              key={a.apellido}
              className="overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={a.imagen}
                  alt={`Dr. ${a.nombre} ${a.apellido}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold">
                  {a.nombre} {a.apellido}
                </h3>
                <p className="mt-1 text-xs text-accent">{a.titulo}</p>
                <a
                  href={`https://wa.me/${a.telefono.replace(/[\s+]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block rounded-full border border-accent px-5 py-1.5 text-sm text-accent transition-colors hover:bg-accent hover:text-white"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
