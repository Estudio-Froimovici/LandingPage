import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ADDRESS, EMAIL, PHONE, SITE_URL, STUDIO } from "@/lib/contact"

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
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;}`}</style>
        </noscript>
        <Script
          id="legal-service-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LegalService",
              name: STUDIO.legalName,
              description:
                "Estudio jurídico en Buenos Aires especializado en sucesiones, divorcios, derecho laboral, societario e internacional privado.",
              url: SITE_URL,
              telephone: PHONE.display,
              email: EMAIL.display,
              image: `${SITE_URL}/imagenes/logo.avif`,
              address: {
                "@type": "PostalAddress",
                streetAddress: ADDRESS.street,
                addressLocality: ADDRESS.city,
                addressRegion: ADDRESS.region,
                postalCode: ADDRESS.postalCode,
                addressCountry: ADDRESS.country,
              },
              areaServed: [
                { "@type": "City", name: ADDRESS.city },
                { "@type": "State", name: "Provincia de Buenos Aires" },
              ],
              foundingDate: String(STUDIO.foundingYear),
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
        <WhatsAppButton />
      </body>

    </html>
  )
}
