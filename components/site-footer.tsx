import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
 import { practiceAreas, jurisdictions } from '@/lib/areas'
import { Logo } from './logo'
import { ADDRESS, EMAIL, PHONE } from '@/lib/contact'

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-foreground/70">
              Estudio Jurídico dedicado a servir a la comunidad con un acompañamiento legal
              integral, cercano y de excelencia.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Áreas de práctica
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {practiceAreas.slice(0, 5).map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/areas/${area.slug}`}
                    className="text-navy-foreground/70 transition-colors hover:text-gold"
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Jurisdicciones
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-navy-foreground/70">
              {jurisdictions.map((j) => (
                <li key={j}>{j}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Contacto
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-navy-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                <span>{ADDRESS.oneLine}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-gold" />
                <a href={`tel:${PHONE.tel}`} className="transition-colors hover:text-gold">
                  {PHONE.display}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-gold" />
                <a href={EMAIL.mailto} className="transition-colors hover:text-gold">
                  {EMAIL.display}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-8 text-xs text-navy-foreground/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Froimovici & Asociados. Todos los derechos reservados.</p>
          <p className="text-navy-foreground/40">
            Asociación Argentina de Abogados Cristianos
          </p>
        </div>
      </div>
    </footer>
  )
}
