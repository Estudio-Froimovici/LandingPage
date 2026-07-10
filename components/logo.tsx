import { cn } from '@/lib/utils'

type LogoProps = {
  className?: string
  /** Controls the color of the mark and wordmark. */
  tone?: 'light' | 'dark'
  showText?: boolean
}

/**
 * Placeholder brand mark for Froimovici & Asociados.
 * Replace <FishMark /> with the official gold ichthys logo when available.
 */
function FishMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 20C16 6 34 6 46 20C34 34 16 34 4 20Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M44 20L60 8M44 20L60 32"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="2.4" fill="currentColor" />
    </svg>
  )
}

export function Logo({ className, tone = 'dark', showText = true }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <FishMark className={cn('h-8 w-auto', tone === 'light' ? 'text-gold' : 'text-gold')} />
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              'font-serif text-lg font-semibold tracking-wide',
              tone === 'light' ? 'text-navy-foreground' : 'text-primary',
            )}
          >
            Froimovici
          </span>
          <span
            className={cn(
              'text-[0.6rem] font-medium uppercase tracking-[0.28em]',
              tone === 'light' ? 'text-gold' : 'text-muted-foreground',
            )}
          >
            & Asociados
          </span>
        </div>
      )}
    </div>
  )
}
