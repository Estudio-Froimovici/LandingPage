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
]

export default function Home() {
  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 md:px-12 lg:px-24">
        <Link href="/">
          <Image
            src="/imagenes/logo.avif"
            alt="Froimovici & Asociados"
            width={120}
            height={64}
            priority
            className="h-auto w-auto"
          />
        </Link>
        <a
          href="https://wa.me/5491150073233"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-light"
        >
          Consulta gratis
        </a>
      </header>

      <main>
        <section className="bg-surface px-6 py-20 md:px-12 lg:px-24">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">
              Froimovici & Asociados
            </h1>
            <p className="mt-4 text-lg text-primary-light md:text-xl">
              Estudio jurídico en Buenos Aires. Te acompañamos en cada paso.
            </p>
          </div>
        </section>

        <section className="px-6 py-20 md:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-12 text-center text-3xl font-semibold md:text-4xl">
              Nuestras áreas de práctica
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              {areas.map((a) => (
                <Link
                  key={a.area}
                  href={`/${a.area}`}
                  className="group rounded-2xl border border-gray-100 bg-surface p-8 transition-all hover:border-accent hover:shadow-lg"
                >
                  <h3 className="text-xl font-semibold group-hover:text-accent">
                    {a.titulo}
                  </h3>
                  <p className="mt-3 leading-relaxed text-primary-light">
                    {a.descripcion}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary px-6 py-16 text-white md:px-12 lg:px-24">
          <div className="mx-auto max-w-3xl text-center">
            <Image
              src="/imagenes/abogados.avif"
              alt="Equipo Froimovici & Asociados"
              width={600}
              height={400}
              className="mx-auto mb-8 rounded-2xl object-cover"
            />
            <h2 className="font-serif text-3xl md:text-4xl">Contacto</h2>
            <p className="mt-4 text-lg text-gray-300">
              Av. Corrientes 1464, Piso 17, Of. 1703, Edificio Lex Tower, CABA
            </p>
            <p className="mt-2 text-gray-300">
              Lunes a Viernes de 9 a 18 hs
            </p>
            <a
              href="https://wa.me/5491150073233"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-semibold text-primary transition-colors hover:bg-accent-light"
            >
              Consulta por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-primary px-6 py-8 text-center text-sm text-gray-400 md:px-12 lg:px-24">
        <p>© 2024 Froimovici & Asociados. Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}
