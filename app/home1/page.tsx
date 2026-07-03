import Image from "next/image"
import Link from "next/link"

const areas = [
  {
    area: "sucesiones",
    titulo: "Sucesiones",
    descripcion:
      "Asesoramiento integral en sucesiones, partición de herencias y reclamos entre herederos.",
  },
  {
    area: "laboral",
    titulo: "Derecho Laboral",
    descripcion:
      "Defensa de trabajadores y empleadores en litigios laborales, indemnizaciones y despidos.",
  },
  {
    area: "divorcios",
    titulo: "Divorcios",
    descripcion:
      "Divorcios express, división de bienes, acuerdos de tenencia y cuota alimentaria.",
  },
  {
    area: "derecho-societario",
    titulo: "Derecho Societario",
    descripcion:
      "Creación de sociedades, conflictos entre socios, compraventa de acciones y gobierno corporativo.",
  },
  {
    area: "internacional-privado",
    titulo: "Internacional Privado",
    descripcion:
      "Contratos internacionales, comercio exterior, sucesiones transfronterizas y mediación.",
  },
]

export default function Home() {
  return (
    <div className="flex flex-col">
      <header className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-5 md:px-12 lg:px-24">
        <Link href="/">
          <Image
            src="/imagenes/logo.avif"
            alt="Froimovici & Asociados"
            width={120}
            height={64}
            priority
            className="brightness-0 invert"
          />
        </Link>
        <a
          href="https://wa.me/5491150073233"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
        >
          Consulta gratis
        </a>
      </header>

      <main>
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
          <Image
            src="/imagenes/abogados.avif"
            alt="Froimovici & Asociados"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/70 to-primary/90" />
          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white md:px-12 lg:px-24">
            <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
              Estudio Jurídico
            </span>
            <h1 className="font-serif text-5xl leading-tight md:text-6xl lg:text-7xl">
              Froimovici & Asociados
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-200 md:text-xl">
              Más de 20 años brindando asesoramiento legal integral en Buenos
              Aires.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#areas"
                className="rounded-full bg-accent px-8 py-3 font-semibold text-primary transition-colors hover:bg-accent-light"
              >
                Ver áreas de práctica
              </a>
              <a
                href="https://wa.me/5491150073233"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 px-8 py-3 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                Contactanos
              </a>
            </div>
          </div>
        </section>

        <section id="areas" className="px-6 py-24 md:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <span className="mb-4 block text-center text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Especialidades
            </span>
            <h2 className="mb-16 text-center font-serif text-4xl md:text-5xl">
              Áreas de práctica
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {areas.map((a) => (
                <Link
                  key={a.area}
                  href={`/${a.area}`}
                  className="group rounded-2xl border border-gray-100 bg-white p-8 transition-all hover:border-accent hover:shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold group-hover:text-accent">
                      {a.titulo}
                    </h3>
                    <span className="ml-4 shrink-0 text-accent transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-primary-light">
                    {a.descripcion}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface px-6 py-24 md:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/imagenes/abogados.avif"
                alt="Equipo Froimovici & Asociados"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Sobre nosotros
              </span>
              <h2 className="font-serif text-3xl md:text-4xl">
                Un equipo comprometido con tu caso
              </h2>
              <p className="mt-6 leading-relaxed text-primary-light">
                Froimovici & Asociados fue fundado en el año 2000 por el Dr.
                Jorge Daniel Froimovici. Hoy contamos con un equipo de abogados
                especializados en diversas áreas del derecho, brindando
                asesoramiento integral tanto a personas como a empresas.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6">
                <div>
                  <p className="text-3xl font-bold text-accent">20+</p>
                  <p className="mt-1 text-sm text-primary-light">
                    años de experiencia
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-accent">3</p>
                  <p className="mt-1 text-sm text-primary-light">
                    abogados especialistas
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-accent">CABA</p>
                  <p className="mt-1 text-sm text-primary-light">
                    y Provincia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary px-6 py-24 text-white md:px-12 lg:px-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl md:text-4xl">
              ¿Necesitás asesoramiento legal?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
              Contactanos y evaluemos juntos la mejor solución para tu caso.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://wa.me/5491150073233"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3 font-semibold text-primary transition-colors hover:bg-accent-light"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.57 24l6.305-1.654a11.882 11.882 0 005.176 1.174h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
              <a
                href="mailto:froimoviciabogados@gmail.com"
                className="rounded-full border border-white/30 px-8 py-3 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
              >
                froimoviciabogados@gmail.com
              </a>
            </div>
            <p className="mt-8 text-sm text-gray-400">
              Av. Corrientes 1464, Piso 17, Of. 1703, Edificio Lex Tower, CABA
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-primary px-6 py-6 text-center text-xs text-gray-500 md:px-12 lg:px-24">
        <p>
          &copy; {new Date().getFullYear()} Froimovici & Asociados. Todos los
          derechos reservados.
        </p>
      </footer>
    </div>
  )
}
