import type { Metadata } from "next"
import Hero4 from "@/components/hero4"
import Servicios from "@/components/servicios"
import Beneficios from "@/components/beneficios"
import Enfoque from "@/components/enfoque"
import Abogados from "@/components/abogados"
import Formulario from "@/components/formulario"
import WhatsAppButton from "@/components/whatsapp-button"
import Faq from "@/components/faq"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Abogados de Divorcios en CABA | Froimovici & Asociados",
  description:
    "Divorcios express, división de bienes, compensación económica y mediación familiar en Buenos Aires. Consulta gratis.",
}

const servicios = [
  {
    titulo: "Divorcio express",
    descripcion:
      "Tramitación rápida de divorcio por mutuo acuerdo. Sin necesidad de esperar plazos ni justificar causales.",
  },
  {
    titulo: "Divorcio unilateral",
    descripcion:
      "Presentación unilateral cuando una de las partes no está de acuerdo. Defendemos tus derechos en todo el proceso.",
  },
  {
    titulo: "División de bienes matrimoniales",
    descripcion:
      "Liquidación de la sociedad conyugal, valoración y distribución equitativa de los bienes gananciales.",
  },
  {
    titulo: "Compensación económica",
    descripcion:
      "Reclamo u oposición a la compensación económica por desequilibrio tras la separación.",
  },
  {
    titulo: "Mediación y negociación",
    descripcion:
      "Acuerdos extrajudiciales para evitar litigios prolongados. Negociamos en tu beneficio.",
  },
  {
    titulo: "Fraude y ocultamiento de bienes",
    descripcion:
      "Defendemos a víctimas de ocultamiento y fraude en la división de bienes matrimoniales.",
  },
]

const beneficios = [
  {
    titulo: "Especialistas en derecho de familia",
    descripcion:
      "Contamos con amplia experiencia en divorcios, separaciones y conflictos familiares complejos.",
  },
  {
    titulo: "Acompañamiento cercano",
    descripcion:
      "Te guiamos en cada etapa del proceso con calidez humana y profesionalismo.",
  },
  {
    titulo: "Soluciones estratégicas",
    descripcion:
      "Diseñamos la mejor estrategia legal para proteger tus derechos y los de tu familia.",
  },
]

const enfoque = {
  titulo: "Nuestro enfoque",
  descripcion:
    "Brindamos un enfoque basado en principios bíblicos, humano, detallado y profesional. Nuestro equipo especialista en Divorcios brinda acompañamiento cercano, soluciones estratégicas legales diseñadas para proteger tus derechos y los de tu familia.",
  destacados: [
    "Contención profesional y asesoramiento eficiente",
    "Expertos en negociación de bienes matrimoniales",
    "Acompañamiento integral en todo el proceso",
    "Defensa contra fraudes y ocultamientos patrimoniales",
  ],
}

export default function DivorciosPage() {
  return (
    <main>
      <Hero4
        titulo="Abogados especialistas en Divorcios"
        descripcion="Te acompañamos en cada paso del proceso de divorcio con profesionalismo, discreción y un enfoque humano."
        area="divorcios"
      />
      <Servicios items={servicios} />
      <Beneficios items={beneficios} />
      <Enfoque {...enfoque} />
      <Abogados />
      <Formulario area="divorcios" />
      <Faq
        area="divorcios"
        items={[
          {
            pregunta: "¿Cuánto cuesta un divorcio express?",
            respuesta:
              "El costo varía según la complejidad y si es de mutuo acuerdo o unilateral. Consultanos para un presupuesto sin compromiso.",
          },
          {
            pregunta: "¿Cuánto tiempo lleva un divorcio?",
            respuesta:
              "Un divorcio por mutuo acuerdo puede resolverse en 2 a 4 meses. Un divorcio unilateral puede demorar más si hay conflictos.",
          },
          {
            pregunta: "¿Cómo se dividen los bienes en un divorcio?",
            respuesta:
              "Los bienes gananciales adquiridos durante el matrimonio se dividen por mitades. Los bienes propios de cada cónyuge no se dividen.",
          },
          {
            pregunta: "¿Qué es la compensación económica?",
            respuesta:
              "Es un derecho que tiene un cónyuge que sufrió un desequilibrio económico tras el divorcio, por haberse dedicado al hogar o a los hijos.",
          },
          {
            pregunta: "¿Necesito abogado para divorciarme?",
            respuesta:
              "Sí, en Argentina es obligatorio contar con patrocinio letrado para tramitar un divorcio, incluso si es de mutuo acuerdo.",
          },
        ]}
      />
      <WhatsAppButton />
      <Footer />
    </main>
  )
}
