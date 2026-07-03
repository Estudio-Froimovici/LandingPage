import Link from "next/link"
import Image from "next/image"

interface HeroProps {
  titulo: string
  descripcion: string
  area: string
}

export default function Hero4({ titulo, descripcion, area }: HeroProps) {
  return (
    <section className="relative flex min-h-[85vh] items-center">
      <Image
        src="/imagenes/abogados.avif"
        alt="Froimovici & Asociados"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/40" />
      <div className="absolute left-6 top-6 z-20 md:left-12 lg:left-24">
        <Link href="/">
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
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-center md:px-12 lg:px-24">
        <div className="max-w-2xl md:pr-12">
          <span className="mb-4 inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
            {area === "divorcios"
              ? "Derecho de Familia"
              : area === "laboral"
                ? "Derecho Laboral"
                : "Derecho Sucesorio"}
          </span>
          <h1 className="font-serif text-4xl leading-tight text-white md:text-5xl lg:text-6xl">
            {titulo}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-100 md:text-xl">
            {descripcion}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={`https://wa.me/5491150073233?text=Hola,%20quiero%20consultar%20sobre%20${area}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3 font-semibold text-primary transition-colors hover:bg-accent-light"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.57 24l6.305-1.654a11.882 11.882 0 005.176 1.174h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Consulta gratis
            </a>
            <a
              href="#formulario"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              Pedí asesoramiento
            </a>
          </div>
        </div>
        <div className="hidden md:flex md:flex-col md:gap-6 md:border-l md:border-white/20 md:pl-12">
          <div>
            <p className="text-3xl font-bold text-accent">20+</p>
            <p className="text-sm text-gray-100">años de experiencia</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-accent">3</p>
            <p className="text-sm text-gray-100">abogados especialistas</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-accent">CABA</p>
            <p className="text-sm text-gray-100">y Provincia de Buenos Aires</p>
          </div>
        </div>
      </div>
    </section>
  )
}
