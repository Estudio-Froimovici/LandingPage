import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-774155809"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-774155809');
            `,
          }}
        />
      </head>
      <body className="font-sans text-primary antialiased">{children}</body>
    </html>
  )
}
