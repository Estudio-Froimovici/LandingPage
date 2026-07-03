import type { Metadata } from "next"
import Hero2 from "@/components/hero2"
import Servicios from "@/components/servicios"
import Beneficios from "@/components/beneficios"
import Enfoque from "@/components/enfoque"
import Abogados from "@/components/abogados"
import Formulario from "@/components/formulario"
import WhatsAppButton from "@/components/whatsapp-button"
import Faq from "@/components/faq"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Abogados Societarios en CABA | Froimovici & Asociados",
  description:
    "Creación de sociedades, conflictos societarios, compraventa de acciones y asesoramiento integral a empresas en Buenos Aires. Consulta gratis.",
}

const servicios = [
  {
    titulo: "Creación de sociedades",
    descripcion:
      "Constitución de sociedades anónimas, SRL, sociedades por acciones simplificadas (SAS) y más. Gestión integral ante la IGJ.",
  },
  {
    titulo: "Conflictos societarios",
    descripcion:
      "Representación de socios y accionistas en conflictos internos, exclusión de socios, impugnación de asambleas y más.",
  },
  {
    titulo: "Compraventa de acciones y cuotas sociales",
    descripcion:
      "Asesoramiento y redacción de contratos de transferencia de participaciones sociales, due diligence y negociación.",
  },
  {
    titulo: "Gobierno corporativo",
    descripcion:
      "Diseño de estructuras de gobierno, asambleas, consejos de administración y cumplimiento normativo.",
  },
  {
    titulo: "Disolución y liquidación",
    descripcion:
      "Disolución voluntaria o forzosa de sociedades, liquidación de activos y cancelación registral.",
  },
  {
    titulo: "Reestructuración empresarial",
    descripcion:
      "Fusiones, escisiones, transformaciones societarias y reorganización de grupos empresariales.",
  },
]

const beneficios = [
  {
    titulo: "Expertos en derecho societario",
    descripcion:
      "Amplia experiencia en la creación y gestión de todo tipo de estructuras societarias en Argentina.",
  },
  {
    titulo: "Asesoramiento personalizado",
    descripcion:
      "Cada empresa es única. Diseñamos soluciones a medida para tu negocio.",
  },
  {
    titulo: "Visión integral",
    descripcion:
      "Combinamos derecho societario, impositivo y laboral para brindar asesoramiento completo.",
  },
]

const enfoque = {
  titulo: "Nuestro enfoque",
  descripcion:
    "Entendemos que tu empresa es tu proyecto de vida. Por eso brindamos asesoramiento societario con un enfoque práctico y estratégico, pensando en la protección de tu patrimonio y el crecimiento sostenible de tu negocio.",
  destacados: [
    "Acompañamiento desde la constitución hasta la liquidación",
    "Soluciones ágiles para conflictos entre socios",
    "Protección del patrimonio societario y personal",
    "Actualización permanente en normativa societaria",
  ],
}

export default function SocietarioPage() {
  return (
    <main>
      <Hero2
        titulo="Abogados especialistas en Derecho Societario"
        descripcion="Asesoramiento integral para tu empresa: creación, gobierno corporativo, conflictos entre socios y más."
        area="societario"
      />
      <Servicios items={servicios} />
      <Beneficios items={beneficios} />
      <Enfoque {...enfoque} />
      <Abogados />
      <Formulario area="societario" />
      <Faq
        area="derecho societario"
        items={[
          {
            pregunta: "¿Qué tipo de sociedad me conviene crear?",
            respuesta:
              "Depende de tu actividad, facturación y cantidad de socios. Las opciones más comunes son SAS, SRL y SA. Te asesoramos según tu caso.",
          },
          {
            pregunta: "¿Cuánto cuesta crear una sociedad?",
            respuesta:
              "Los costos varían según el tipo societario y la complejidad. Incluyen honorarios, tasas de inscripción y gastos registrales.",
          },
          {
            pregunta: "¿Cómo resuelvo un conflicto entre socios?",
            respuesta:
              "Podemos mediar, renegociar el contrato societario o, si es necesario, iniciar acciones legales como la exclusión de socios.",
          },
          {
            pregunta: "¿Qué es la IGJ y para qué sirve?",
            respuesta:
              "La Inspección General de Justicia es el organismo que controla y registra las sociedades en CABA. Toda sociedad debe inscribirse ante ella.",
          },
          {
            pregunta: "¿Puedo vender mis acciones de una sociedad?",
            respuesta:
              "Sí, pero puede haber restricciones según el contrato societario. Te asesoramos en la compraventa y en la redacción de los contratos correspondientes.",
          },
        ]}
      />
      <WhatsAppButton />
      <Footer />
    </main>
  )
}
