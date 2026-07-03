import type { Metadata } from "next"
import Hero5 from "@/components/hero5"
import Servicios from "@/components/servicios"
import Beneficios from "@/components/beneficios"
import Enfoque from "@/components/enfoque"
import Abogados from "@/components/abogados"
import Formulario from "@/components/formulario"
import WhatsAppButton from "@/components/whatsapp-button"
import Faq from "@/components/faq"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Abogados de Sucesiones en CABA | Froimovici & Asociados",
  description:
    "Sucesiones, partición de herencias, declaratorias de herederos y reclamos entre herederos en Buenos Aires. Consulta gratis.",
}

const servicios = [
  {
    titulo: "Sucesiones testamentarias",
    descripcion:
      "Tramitación de sucesiones con testamento válido. Respetamos la voluntad del causante y asesoramos a los herederos.",
  },
  {
    titulo: "Sucesiones intestadas",
    descripcion:
      "Cuando no hay testamento, determinamos los herederos legales y tramitamos la declaratoria de herederos.",
  },
  {
    titulo: "Partición de herencias",
    descripcion:
      "División equitativa de los bienes hereditarios entre los herederos, incluyendo inmuebles, cuentas y otros activos.",
  },
  {
    titulo: "Declaratoria de herederos",
    descripcion:
      "Trámite judicial para obtener el reconocimiento oficial de los herederos legítimos del causante.",
  },
  {
    titulo: "Acciones de colación y reducción",
    descripcion:
      "Reclamos para que se computen donaciones realizadas en vida y se respete la legítima de los herederos.",
  },
  {
    titulo: "Reclamos entre herederos",
    descripcion:
      "Defensa de derechos hereditarios frente a otros herederos o terceros. Violación de legítima y exclusión indebida.",
  },
]

const beneficios = [
  {
    titulo: "Experiencia en sucesiones",
    descripcion:
      "Más de 20 años tramitando todo tipo de sucesiones en CABA y Provincia de Buenos Aires.",
  },
  {
    titulo: "Acompañamiento integral",
    descripcion:
      "Te guiamos desde el inicio hasta la inscripción definitiva de los bienes a tu nombre.",
  },
  {
    titulo: "Honorarios claros y transparentes",
    descripcion:
      "Te explicamos todos los costos desde la primera consulta. Sin sorpresas.",
  },
]

const enfoque = {
  titulo: "Nuestro enfoque",
  descripcion:
    "Entendemos que una sucesión es un momento sensible para la familia. Por eso brindamos un acompañamiento cercano, profesional y basado en principios de transparencia y respeto. Te ayudamos a proteger tu herencia con soluciones legales eficientes.",
  destacados: [
    "Manejo integral del proceso sucesorio",
    "Asesoramiento claro en cada etapa",
    "Protección de los derechos hereditarios",
    "Resolución ágil y sin conflictos innecesarios",
  ],
}

export default function SucesionesPage() {
  return (
    <main>
      <Hero5
        titulo="Abogados especialistas en Sucesiones"
        descripcion="Protegé tu herencia y la de tu familia. Te acompañamos en todo el proceso sucesorio con experiencia y dedicación."
        area="sucesiones"
      />
      <Servicios items={servicios} />
      <Beneficios items={beneficios} />
      <Enfoque {...enfoque} />
      <Abogados />
      <Formulario area="sucesiones" />
      <Faq
        area="sucesiones"
        items={[
          {
            pregunta: "¿Cuánto tarda una sucesión?",
            respuesta:
              "El plazo depende de la complejidad del caso. Una sucesión simple sin conflictos puede resolverse en 6 a 12 meses. Casos más complejos pueden extenderse.",
          },
          {
            pregunta: "¿Qué pasa si no existe testamento?",
            respuesta:
              "Si no hay testamento, la ley determina quiénes son los herederos legítimos (cónyuge, hijos, padres). Se tramita una declaratoria de herederos ante el juzgado.",
          },
          {
            pregunta: "¿Quiénes son los herederos forzosos?",
            respuesta:
              "Son aquellos que la ley protege y no pueden ser desheredados sin causa justa: los hijos, el cónyuge y los ascendientes del fallecido.",
          },
          {
            pregunta: "¿Es obligatorio hacer la sucesión?",
            respuesta:
              "Sí, para poder disponer legalmente de los bienes del fallecido (vender, transferir, etc.) es necesario tramitar la sucesión.",
          },
          {
            pregunta: "¿Puedo vender un inmueble sin sucesión?",
            respuesta:
              "No. Para transferir la titularidad de un inmueble heredado, primero debe completarse el proceso sucesorio.",
          },
        ]}
      />
      <WhatsAppButton />
      <Footer />
    </main>
  )
}
