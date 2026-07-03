import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import Script from "next/script"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: {
    default: "Froimovici & Asociados | Estudio Jurídico",
    template: "%s | Froimovici & Asociados",
  },
  description:
    "Estudio jurídico en Buenos Aires. Sucesiones, divorcios, derecho laboral. Consulta gratis.",
  openGraph: {
    title: "Froimovici & Asociados | Estudio Jurídico",
    description:
      "Estudio jurídico en Buenos Aires. Sucesiones, divorcios, derecho laboral. Consulta gratis.",
    siteName: "Froimovici & Asociados",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Froimovici & Asociados | Estudio Jurídico",
    description:
      "Estudio jurídico en Buenos Aires. Sucesiones, divorcios, derecho laboral. Consulta gratis.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <head />
      <body className="font-sans text-primary antialiased">
        <Script
          id="legal-service-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LegalService",
              name: "Froimovici & Asociados",
              description:
                "Estudio jurídico en Buenos Aires especializado en sucesiones, divorcios, derecho laboral, societario e internacional privado.",
              url: "https://www.froimoviciabogados.com.ar",
              telephone: "+54 11 4371-4927",
              email: "froimoviciabogados@gmail.com",
              image: "https://www.froimoviciabogados.com.ar/imagenes/logo.avif",
              address: {
                "@type": "PostalAddress",
                streetAddress:
                  "Av. Corrientes 1464, Piso 17, Of. 1703",
                addressLocality: "Ciudad Autónoma de Buenos Aires",
                addressRegion: "CABA",
                postalCode: "1042",
                addressCountry: "AR",
              },
              areaServed: [
                { "@type": "City", name: "Ciudad Autónoma de Buenos Aires" },
                { "@type": "State", name: "Provincia de Buenos Aires" },
              ],
              foundingDate: "2000",
              founder: [
                { "@type": "Person", name: "Jorge Daniel Froimovici" },
              ],
            }),
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-774155809"
          strategy="afterInteractive"
        />
        <Script
          id="google-ads-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-774155809');
            `,
          }}
        />
        {children}
      </body>

    </html>
  )
}
