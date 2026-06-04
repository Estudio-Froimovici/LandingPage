import Link from "next/link"
import Image from "next/image"

interface HeroProps {
  titulo: string
  descripcion: string
  area: string
}

export default function Hero2({ titulo, descripcion, area }: HeroProps) {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary to-primary-light px-6 md:px-12 lg:px-24">
      <div className="absolute left-6 top-6 z-20 md:left-12 lg:left-24">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 backdrop-blur-md transition-colors hover:bg-white/20"
        >
          <Image
            src="/imagenes/logo.avif"
            alt="Froimovici & Asociados"
            width={100}
            height={53}
            priority
            className="brightness-0 invert"
          />
        </Link>
      </div>
      <div className="relative z-10 mx-auto max-w-3xl text-center text-white">
        <h1 className="font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">
          {titulo}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 md:text-xl">
          {descripcion}
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={`https://wa.me/5491150073233?text=Hola,%20quiero%20consultar%20sobre%20${area}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-8 py-3 font-semibold text-primary transition-colors hover:bg-accent-light"
          >
            Consulta gratis por WhatsApp
          </a>
          <a
            href="#formulario"
            className="rounded-full border border-white/30 px-8 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Pedí tu asesoramiento
          </a>
        </div>
      </div>
    </section>
  )
}
