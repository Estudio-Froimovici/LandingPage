'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navLinks } from '@/lib/areas'
import { Logo } from '@/components/logo'

const SECTION_IDS = ['quienes-somos', 'jurisdicciones', 'areas', 'contacto']

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const isLinkActive = (href: string) => {
    if (href === '/') return activeId === ''
    if (href.startsWith('/#')) return activeId === href.slice(2)
    return false
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled ? 'bg-navy/95 backdrop-blur-md shadow-lg shadow-navy/10' : 'bg-navy',
      )}
    >
      <div className="border-b border-gold/20">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" aria-label="Froimovici & Asociados — Inicio">
            <Logo tone="light" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative text-sm font-medium tracking-wide transition-colors',
                    active
                      ? 'text-gold'
                      : 'text-navy-foreground/80 hover:text-gold'
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      'absolute -bottom-1.5 left-0 h-px bg-gold transition-[width] duration-300 ease-out',
                      active ? 'w-full' : 'w-0'
                    )}
                    aria-hidden="true"
                  />
                </Link>
              )
            })}
            <Link
              href="/#contacto"
              className="rounded-sm bg-gold px-5 py-2.5 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
            >
              Solicitar turno
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-sm p-2 text-navy-foreground lg:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-b border-gold/20 bg-navy px-6 pb-6 pt-2 lg:hidden"
          aria-label="Navegación móvil"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block rounded-sm px-2 py-3 text-base font-medium transition-colors',
                      active
                        ? 'text-gold'
                        : 'text-navy-foreground/85 hover:bg-white/5 hover:text-gold'
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
            <li className="pt-2">
              <Link
                href="/#contacto"
                onClick={() => setOpen(false)}
                className="block rounded-sm bg-gold px-4 py-3 text-center text-base font-semibold text-gold-foreground"
              >
                Solicitar turno
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
