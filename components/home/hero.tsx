import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-navy text-navy-foreground">
      <Image
        src="/imagenes/abogados.avif"
        alt="Equipo de abogados de Froimovici & Asociados"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-25"
      />
      <div className="absolute inset-0 -z-0 bg-gradient-to-b from-navy/70 via-navy/85 to-navy" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-16 px-6 pb-20 pt-36 lg:grid-cols-12 lg:px-10 lg:pb-28 lg:pt-40">
        <div className="lg:col-span-8">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <span className="text-xs font-medium uppercase tracking-[0.35em] text-gold">
              Estudio Jurídico
            </span>
          </div>

          <h1 className="font-serif text-5xl font-medium leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl xl:text-8xl">
            Froimovici
            <span className="block text-gold">& Asociados</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-navy-foreground/75">
            Asesoramiento legal integral, cercano y de excelencia. Acompañamos a cada cliente en
            todo el proceso, buscando soluciones para problemas sencillos o complejos.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/#areas"
              className="group inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
            >
              Áreas de práctica
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/#contacto"
              className="inline-flex items-center gap-2 rounded-sm border border-navy-foreground/25 px-7 py-3.5 text-sm font-semibold text-navy-foreground transition-colors hover:border-gold hover:text-gold"
            >
              Contactar
            </Link>
          </div>
        </div>

        <div className="flex items-end lg:col-span-4 lg:justify-end">
          <blockquote className="max-w-xs border-l border-gold/40 pl-6">
            <p className="font-serif text-xl italic leading-relaxed text-navy-foreground/90">
              “Para anunciar que Jehová mi fortaleza es recto, y que en Él no hay injusticia.”
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
