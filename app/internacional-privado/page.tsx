import type { Metadata } from "next"
import Hero from "@/components/hero"
import Servicios from "@/components/servicios"
import Beneficios from "@/components/beneficios"
import Enfoque from "@/components/enfoque"
import Abogados from "@/components/abogados"
import Formulario from "@/components/formulario"
import WhatsAppButton from "@/components/whatsapp-button"
import Faq from "@/components/faq"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Abogados de Derecho Internacional Privado en CABA | Froimovici & Asociados",
  description:
    "Contratos internacionales, comercio exterior, sucesiones internacionales y mediación internacional en Buenos Aires. Consulta gratis.",
}

const servicios = [
  {
    titulo: "Contratos internacionales",
    descripcion:
      "Redacción, negociación y revisión de contratos comerciales internacionales, joint ventures y acuerdos de distribución.",
  },
  {
    titulo: "Comercio exterior",
    descripcion:
      "Asesoramiento en importación y exportación, contratos de compraventa internacional, Incoterms y documentación aduanera.",
  },
  {
    titulo: "Sucesiones internacionales",
    descripcion:
      "Tramitación de sucesiones con bienes en el extranjero, herencias transfronterizas y planificación patrimonial internacional.",
  },
  {
    titulo: "Daños y perjuicios internacionales",
    descripcion:
      "Reclamos por daños y perjuicios en el ámbito internacional, accidentes en el extranjero y conflictos transfronterizos.",
  },
  {
    titulo: "Mediación internacional",
    descripcion:
      "Mediación y arbitraje internacional para la resolución de conflictos comerciales sin litigio judicial.",
  },
  {
    titulo: "Reclamos de bienes en el exterior",
    descripcion:
      "Recupero y reclamo de bienes privados ubicados en el extranjero, cuentas bancarias e inmuebles.",
  },
]

const beneficios = [
  {
    titulo: "Visión internacional",
    descripcion:
      "Conocemos las legislaciones de los principales países y los tratados internacionales vigentes.",
  },
  {
    titulo: "Red de contactos global",
    descripcion:
      "Trabajamos con estudios jurídicos en el exterior para brindar cobertura internacional.",
  },
  {
    titulo: "Soluciones transfronterizas",
    descripcion:
      "Diseñamos estrategias legales que cruzan fronteras, protegiendo tus intereses donde sea que estén.",
  },
]

const enfoque = {
  titulo: "Nuestro enfoque",
  descripcion:
    "En un mundo cada vez más globalizado, los conflictos legales trascienden fronteras. En Froimovici & Asociados te brindamos asesoramiento especializado en derecho internacional privado, combinando conocimiento local con una visión global.",
  destacados: [
    "Experiencia en litigios y contratos internacionales",
    "Asesoramiento en múltiples jurisdicciones",
    "Mediación y arbitraje internacional",
    "Protección de activos en el exterior",
  ],
}

export default function InternacionalPage() {
  return (
    <main>
      <Hero
        titulo="Abogados especialistas en Derecho Internacional Privado"
        descripcion="Contratos internacionales, comercio exterior, sucesiones transfronterizas y mediación internacional."
        area="internacional"
      />
      <Servicios items={servicios} />
      <Beneficios items={beneficios} />
      <Enfoque {...enfoque} />
      <Abogados />
      <Formulario area="internacional" />
      <Faq
        area="derecho internacional privado"
        items={[
          {
            pregunta: "¿Qué es un contrato internacional?",
            respuesta:
              "Es un acuerdo entre partes de distintos países. Requiere considerar las leyes aplicables, la jurisdicción y los Incoterms, entre otros aspectos.",
          },
          {
            pregunta: "¿Cómo se tramita una sucesión internacional?",
            respuesta:
              "Cuando hay bienes en más de un país, se requiere coordinar los procesos sucesorios en cada jurisdicción, respetando las leyes locales.",
          },
          {
            pregunta: "¿Qué hago si tengo un conflicto comercial con una empresa extranjera?",
            respuesta:
              "Podemos recurrir a mediación internacional, arbitraje o litigio, dependiendo del contrato y las leyes aplicables.",
          },
          {
            pregunta: "¿Cómo puedo recuperar bienes en el exterior?",
            respuesta:
              "Iniciamos acciones legales en el país donde se encuentran los bienes, trabajando con estudios jurídicos locales para maximizar las chances de éxito.",
          },
          {
            pregunta: "¿Qué son los Incoterms?",
            respuesta:
              "Son términos estandarizados que definen las responsabilidades de comprador y vendedor en el comercio internacional, como quién paga el flete o el seguro.",
          },
        ]}
      />
      <WhatsAppButton />
      <Footer />
    </main>
  )
}
