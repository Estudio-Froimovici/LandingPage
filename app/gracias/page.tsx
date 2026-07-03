import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Gracias por contactarnos",
  description: "Tu consulta fue enviada con éxito.",
}

export default function GraciasPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-primary px-6 text-center text-white">
      <Link href="/">
        <Image
          src="/imagenes/logo.avif"
          alt="Froimovici & Asociados"
          width={180}
          height={96}
          priority
          className="mx-auto brightness-0 invert"
        />
      </Link>
      <h1 className="mt-10 font-serif text-4xl md:text-5xl">
        Gracias por contactarnos
      </h1>
      <p className="mt-4 max-w-md text-lg text-gray-300">
        Un abogado se comunicará con vos a la brevedad. Te recomendamos tener a
        mano la documentación relacionada a tu consulta.
      </p>
      <a
        href="https://wa.me/5491150073233"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 rounded-full bg-accent px-8 py-3 font-semibold text-primary transition-colors hover:bg-accent-light"
      >
        Contactanos por WhatsApp
      </a>
    </main>
  )
}
