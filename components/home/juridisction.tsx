import { jurisdictions } from '@/lib/areas'
import { Reveal } from '@/components/reveal'

export function Jurisdictions() {
  return (
    <section id="jurisdicciones" className="border-b border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <Reveal duration={500} y={12}>
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              Contamos con jurisdicción en
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-end">
              {jurisdictions.map((j) => (
                <li
                  key={j}
                  className="text-sm font-medium tracking-wide text-foreground/80"
                >
                  {j}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
