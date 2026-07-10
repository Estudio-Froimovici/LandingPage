import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { practiceAreas } from '@/lib/areas'
import { Reveal } from '@/components/reveal'

export function PracticeAreas() {
  return (
    <section id="areas" className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <span className="text-xs font-medium uppercase tracking-[0.35em] text-gold">
              Nuestra práctica
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-balance lg:text-5xl">
            Áreas de práctica
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-foreground/70">
            Abarcamos todas las áreas del derecho, ofreciendo un asesoramiento dedicado, detallado
            y estratégico para cada caso.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-gold/15 bg-gold/15 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area, i) => (
            <Reveal
              key={area.slug}
              delay={i * 80}
              duration={600}
              y={20}
              className="h-full"
            >
              <Link
                href={`/areas/${area.slug}`}
                className="group relative flex h-full flex-col bg-navy p-8 transition-colors duration-300 hover:bg-white/[0.03]"
              >
                <span className="font-serif text-sm text-gold/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-navy-foreground">
                  {area.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-foreground/65">
                  {area.excerpt}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                  Ver más
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
