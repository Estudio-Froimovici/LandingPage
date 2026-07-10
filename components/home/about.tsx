import Image from 'next/image'
import { Reveal } from '@/components/reveal'

const stats = [
  { value: '2000', label: 'Año de fundación' },
  { value: '+20', label: 'Años de experiencia' },
  { value: '7', label: 'Jurisdicciones' },
]

export function About() {
  return (
    <section id="quienes-somos" className="bg-background">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="/imagenes/about-office.png"
                alt="Oficinas del estudio jurídico Froimovici & Asociados"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 border-b-2 border-r-2 border-gold sm:block" />
          </Reveal>

          <Reveal delay={120}>
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-gold" />
                <span className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">
                  Quiénes somos
                </span>
              </div>

              <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-balance lg:text-5xl">
                Un estudio jurídico único en su clase
              </h2>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>
                  <strong className="font-semibold text-foreground">Froimovici & Asociados</strong> es
                  un estudio jurídico cuyo principal objetivo es servir a la comunidad, brindando a
                  cada cliente un acompañamiento integral, tanto en lo jurídico como en lo personal.
                </p>
                <p>
                  Nuestro estudio fue fundado en el año 2000 por el{' '}
                  <strong className="font-semibold text-foreground">Dr. Jorge Daniel Froimovici</strong>{' '}
                  y hoy se encuentra en constante crecimiento, ofreciendo asesoramiento legal a todos
                  por igual y con patrocinio a la comunidad Cristiana Evangélica, abarcando todas las áreas del derecho y basándonos en los principios bíblicos y legales, siendo éstos nuestros cimientos y bases fundamentales de trabajo.
                </p>
                <p>
                  El Estudio pertenece a la <strong className="font-semibold text-foreground">Asociación Argentina de Abogados Cristianos</strong>.
                </p>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-serif text-4xl font-semibold text-primary">{stat.value}</dd>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
