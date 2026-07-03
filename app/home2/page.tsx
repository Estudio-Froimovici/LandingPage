import Image from "next/image"
import Link from "next/link"

const allAreas = [
  { area: "sucesiones", titulo: "Sucesiones", descripcion: "Sucesiones, particiones de herencias y reclamos entre herederos." },
  { area: "laboral", titulo: "Derecho Laboral", descripcion: "Defensa de trabajadores y empleadores en litigios laborales." },
  { area: "divorcios", titulo: "Divorcios", descripcion: "Divorcios express, división de bienes, acuerdos de tenencia." },
  { area: "derecho-societario", titulo: "Derecho Societario", descripcion: "Creación de sociedades, conflictos societarios, compraventa de acciones." },
  { area: "internacional-privado", titulo: "Internacional Privado", descripcion: "Contratos internacionales, comercio exterior, sucesiones transfronterizas." },
  { area: "civil", titulo: "Derecho Civil", descripcion: "Contratos, obligaciones, responsabilidad civil y daños." },
  { area: "comercial", titulo: "Derecho Comercial", descripcion: "Operaciones comerciales, defensa del consumidor, concursos." },
  { area: "penal", titulo: "Derecho Penal", descripcion: "Defensa penal, recursos y garantías constitucionales." },
  { area: "inmobiliario", titulo: "Derecho Inmobiliario", descripcion: "Compraventas, desarrollos inmobiliarios, fideicomisos." },
]

const abogados = [
  { nombre: "Dr. Emanuel G. Froimovici", rol: "Abogado", tel: "+54 911 5863-9411", imagen: "/imagenes/abogado1.avif" },
  { nombre: "Dr. Jorge D. Froimovici", rol: "Socio Fundador", tel: "+54 911 5007-3233", imagen: "/imagenes/abogado2.avif" },
  { nombre: "Dr. Mauricio G. Furmanski", rol: "Abogado", tel: "+54 911 2456-9334", imagen: "/imagenes/abogado3.avif" },
]

export default function Home2() {
  return (
    <div className="flex flex-col bg-[#0A1628]">
      <header className="relative z-20 flex items-center justify-between px-6 py-5 md:px-12 lg:px-24">
        <Link href="/">
          <Image src="/imagenes/logo.avif" alt="Froimovici & Asociados" width={120} height={64} priority />
        </Link>
        <div className="flex items-center gap-4">
          <a href="tel:+541143714927" className="hidden text-xs text-white/60 md:block">
            +54 11 4371-4927
          </a>
          <a href="https://wa.me/5491150073233" target="_blank" rel="noopener noreferrer"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-primary transition-colors hover:bg-accent-light">
            Consulta gratis
          </a>
        </div>
      </header>

      <main>
        <section className="relative min-h-[90vh] overflow-hidden">
          <Image src="/imagenes/abogados.avif" alt="" fill className="object-cover object-left" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/95 via-[#0A1628]/80 to-[#0A1628]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/50 to-transparent" />
          <div className="relative z-10 flex min-h-[90vh] items-center px-6 md:px-12 lg:px-24">
            <div className="mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">
              <div className="text-white">
                <p className="mb-4 font-serif text-sm italic text-accent">
                  &ldquo;Para anunciar que Jehova mi fortaleza es recto, y que en él no hay injusticia.&rdquo;
                </p>
                <h1 className="font-serif text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
                  Froimovici<br />
                  <span className="text-accent">&</span> Asociados
                </h1>
                <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">
                  Somos un Estudio Jurídico único en su clase. Nuestro principal objetivo es servir a la comunidad, brindo un acompañamiento integral, tanto en lo jurídico como en lo personal, buscando soluciones a sus problemas, sean sencillos o complejos.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-xs text-white/50">
                  {["CABA", "Pcia. Buenos Aires", "Mendoza", "Río Negro", "Tierra del Fuego", "Córdoba", "Santa Fe", "Misiones"].map((j) => (
                    <span key={j} className="rounded-full border border-white/20 px-3 py-1">{j}</span>
                  ))}
                </div>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a href="https://wa.me/5491150073233" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3 font-semibold text-primary transition-colors hover:bg-accent-light">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.57 24l6.305-1.654a11.882 11.882 0 005.176 1.174h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    WhatsApp
                  </a>
                  <a href="#areas"
                    className="rounded-full border border-white/30 px-8 py-3 text-center font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10">
                    Ver áreas
                  </a>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-accent/10 p-6 backdrop-blur-sm">
                    <p className="font-serif text-4xl font-bold text-accent">20+</p>
                    <p className="mt-1 text-sm text-white/60">años de experiencia</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm">
                    <p className="font-serif text-4xl font-bold text-white">3</p>
                    <p className="mt-1 text-sm text-white/60">abogados</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm">
                    <p className="font-serif text-4xl font-bold text-white">8</p>
                    <p className="mt-1 text-sm text-white/60">provincias</p>
                  </div>
                  <div className="rounded-2xl bg-accent/10 p-6 backdrop-blur-sm">
                    <p className="font-serif text-4xl font-bold text-accent">2000</p>
                    <p className="mt-1 text-sm text-white/60">año de fundación</p>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">Asociación</p>
                  <p className="mt-2 text-sm text-white/80">Asociación Argentina de Abogados Cristianos</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-[#061018] px-6 py-24 md:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-16 md:grid-cols-2 md:items-center">
              <div>
                <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Sobre el estudio
                </span>
                <h2 className="font-serif text-4xl text-white md:text-5xl">
                  Froimovici<br />& Asociados
                </h2>
                <p className="mt-6 leading-relaxed text-white/60">
                  Estudio Jurídico único en su clase. Nuestro principal objetivo es servir a la comunidad, brindo un acompañamiento integral, tanto en lo jurídico como en lo personal, buscando soluciones a sus problemas, sean sencillos o complejos.
                </p>
                <p className="mt-4 leading-relaxed text-white/60">
                  Fundado en el año 2000 por el <strong className="text-white">Dr. Jorge Daniel Froimovici</strong>, el estudio se encuentra en constante crecimiento, ofreciendo asesoramiento legal a todos por igual y con patrocinio a la comunidad Cristiana Evangélica.
                </p>
                <p className="mt-4 leading-relaxed text-white/60">
                  Basamos nuestro trabajo en <strong className="text-white">principios bíblicos y legales</strong>, siendo estos nuestros cimientos fundamentales. Pertenecemos a la <strong className="text-accent">Asociación Argentina de Abogados Cristianos</strong>.
                </p>
              </div>
              <div className="space-y-6">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                  <p className="font-serif text-5xl font-bold text-accent">2000</p>
                  <p className="mt-2 text-sm text-white/60">Año de fundación</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                  <p className="font-serif text-5xl font-bold text-white">24/7</p>
                  <p className="mt-2 text-sm text-white/60">Compromiso con cada caso</p>
                </div>
                <div className="rounded-2xl border border-accent/30 bg-accent/5 p-8 backdrop-blur-sm">
                  <p className="font-serif text-2xl font-bold text-accent">Asociación Argentina de Abogados Cristianos</p>
                  <p className="mt-2 text-sm text-white/60">Miembros desde nuestros inicios</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="areas" className="px-6 py-24 md:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Especialidades
            </span>
            <h2 className="mb-16 font-serif text-4xl text-white md:text-5xl">
              Áreas de práctica
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {allAreas.map((a) => (
                <Link key={a.area} href={`/${a.area}`}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-accent hover:bg-white/10">
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold text-white group-hover:text-accent">
                      {a.titulo}
                    </h3>
                    <span className="ml-4 shrink-0 text-accent transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-white/50">
                    {a.descripcion}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24 md:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Nuestro equipo
            </span>
            <h2 className="mb-12 font-serif text-4xl text-white md:text-5xl">
              Nuestros abogados
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {abogados.map((ab) => (
                <div key={ab.nombre} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-all hover:border-accent/50">
                  <div className="relative mx-auto aspect-[3/4] w-32 overflow-hidden rounded-xl">
                    <Image src={ab.imagen} alt={ab.nombre} fill className="object-cover" sizes="128px" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{ab.nombre}</h3>
                  <p className="text-sm text-accent">{ab.rol}</p>
                  <a href={`https://wa.me/${ab.tel.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm text-white/60 hover:text-accent">
                    {ab.tel}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-[#061018] px-6 py-24 md:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl text-white md:text-4xl">
                ¿Necesitás asesoramiento legal?
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-white/60">
                Contactanos y evaluemos juntos la mejor solución para tu caso. Respondemos en menos de 24 horas.
              </p>
              <div className="mt-8 flex flex-col gap-4">
                <a href="https://wa.me/5491150073233" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-accent px-8 py-3 font-semibold text-primary transition-colors hover:bg-accent-light">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.57 24l6.305-1.654a11.882 11.882 0 005.176 1.174h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  +54 911 5007-3233
                </a>
                <a href="mailto:froimoviciabogados@gmail.com"
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-3 font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white">
                  froimoviciabogados@gmail.com
                </a>
              </div>
              <p className="mt-6 text-sm text-white/40">
                Lun a Vie de 9 a 18 hs · +54 11 4371-4927
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white">Envianos tu consulta</h3>
              <p className="mt-1 text-sm text-white/50">Te respondemos a la brevedad</p>
              <form className="mt-6 space-y-4">
                <input type="text" placeholder="Tu nombre"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent" />
                <input type="tel" placeholder="11 1234-5678"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent" />
                <textarea rows={3} placeholder="Contanos tu caso..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent" />
                <button type="button"
                  className="w-full rounded-full bg-accent px-8 py-3 font-semibold text-primary transition-colors hover:bg-accent-light">
                  Enviar
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0A1628] px-6 py-8 md:px-12 lg:px-24">
        <div className="mx-auto flex flex-col items-center justify-between gap-4 text-xs text-white/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Froimovici & Asociados. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <span>Av. Corrientes 1464, Piso 17, Of. 1703 · CABA</span>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/FroimoviciAbogados/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </a>
              <a href="https://www.linkedin.com/company/froimoviciabogados" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
              <a href="https://www.instagram.com/froimoviciabogados/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
