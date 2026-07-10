import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
 
import { SiteFooter } from '@/components/site-footer'
import { practiceAreas } from '@/lib/areas'
import { SiteHeader } from '@/components/site-header'

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const area = practiceAreas.find((a) => a.slug === slug)
  if (!area) return { title: 'Área no encontrada' }
  return {
    title: `${area.title} — Froimovici & Asociados`,
    description: area.excerpt,
  }
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const area = practiceAreas.find((a) => a.slug === slug)
  if (!area) notFound()

  const related = practiceAreas.filter((a) => a.slug !== area.slug).slice(0, 3)

  return (
    <>
      <SiteHeader />
      <main>
        {/* Page hero */}
        <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
          <div className="mx-auto max-w-7xl px-6 pb-16 pt-36 lg:px-10 lg:pb-24 lg:pt-44">
            <Link
              href="/#areas"
              className="inline-flex items-center gap-2 text-sm font-medium text-navy-foreground/60 transition-colors hover:text-gold"
            >
              <ArrowLeft className="size-4" />
              Áreas de práctica
            </Link>
            <div className="mt-8 max-w-3xl">
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold">
                {area.subtitle}
              </p>
              <h1 className="mt-5 font-serif text-5xl font-medium leading-[1.05] tracking-tight text-balance lg:text-7xl">
                {area.title}
              </h1>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                  {area.intro.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-12 flex flex-wrap gap-4">
                  <Link
                    href="/#contacto"
                    className="rounded-sm border border-input px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
                  >
                    Asesorarme
                  </Link>
                  <Link
                    href="/#contacto"
                    className="rounded-sm bg-wine px-7 py-3.5 text-sm font-semibold text-wine-foreground transition-colors hover:bg-wine/90"
                  >
                    Contactarme
                  </Link>
                </div>
              </div>

              {/* Specialties */}
              <aside className="lg:col-span-5">
                <div className="rounded-sm border border-border bg-card p-8 lg:p-10">
                  <h2 className="font-serif text-2xl font-medium">¿En qué nos especializamos?</h2>
                  <ul className="mt-6 space-y-3">
                    {area.specialties.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                          <Check className="size-3" />
                        </span>
                        <span className="text-sm text-foreground/85">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Related areas */}
        <section className="border-t border-border bg-secondary">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <h2 className="font-serif text-3xl font-medium tracking-tight lg:text-4xl">
              Otras áreas de práctica
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/areas/${r.slug}`}
                  className="group flex flex-col rounded-sm border border-border bg-card p-8 transition-colors hover:border-gold/60"
                >
                  <h3 className="font-serif text-xl font-medium leading-snug">{r.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {r.excerpt}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-wine">
                    Ver más
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
