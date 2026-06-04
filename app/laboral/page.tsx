import type { Metadata } from "next"
import Hero3 from "@/components/hero3"
import Servicios from "@/components/servicios"
import Beneficios from "@/components/beneficios"
import Enfoque from "@/components/enfoque"
import Abogados from "@/components/abogados"
import Formulario from "@/components/formulario"
import WhatsAppButton from "@/components/whatsapp-button"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Abogados Laborales en CABA | Froimovici & Asociados",
  description:
    "Indemnizaciones por despido, accidentes laborales, trabajo no registrado y juicios laborales en Buenos Aires. Consulta gratis.",
}

const servicios = [
  {
    titulo: "Indemnización por despido",
    descripcion:
      "Reclamo de todas las indemnizaciones que te corresponden: antigüedad, preaviso, integración del mes de despido y más.",
  },
  {
    titulo: "Despido sin causa",
    descripcion:
      "Asesoramiento y representación en casos de despido arbitrario. Defendemos tus derechos frente al empleador.",
  },
  {
    titulo: "Accidentes de trabajo",
    descripcion:
      "Reclamos por accidentes laborales y enfermedades profesionales ante ART y la justicia laboral.",
  },
  {
    titulo: "Trabajo no registrado",
    descripcion:
      "Regularización del empleo en negro y reclamo de las indemnizaciones correspondientes por falta de registro.",
  },
  {
    titulo: "Juicios laborales",
    descripcion:
      "Representación en todas las instancias del proceso laboral, desde el intercambio telegráfico hasta la sentencia.",
  },
  {
    titulo: "Defensa del empleador",
    descripcion:
      "Asesoramiento a empresas en litigios laborales, negociación de acuerdos y prevención de conflictos.",
  },
]

const beneficios = [
  {
    titulo: "Especialistas en derecho laboral",
    descripcion:
      "Conocemos en profundidad la legislación laboral argentina y la jurisprudencia actualizada.",
  },
  {
    titulo: "Defensa integral",
    descripcion:
      "Representamos tanto a trabajadores como a empleadores en todas las instancias judiciales.",
  },
  {
    titulo: "Resultados comprobados",
    descripcion:
      "Cientos de casos exitosos en indemnizaciones por despido, accidentes laborales y juicios.",
  },
]

const enfoque = {
  titulo: "Nuestro enfoque",
  descripcion:
    "En Froimovici & Asociados entendemos que cada caso laboral es único. Trabajamos con dedicación para defender tus derechos, ya seas trabajador o empleador, buscando siempre la solución más justa y eficiente.",
  destacados: [
    "Asesoramiento personalizado desde la primera consulta",
    "Estrategia legal adaptada a tu caso concreto",
    "Comunicación permanente sobre el estado de tu causa",
    "Resolución ágil con o sin instancia judicial",
  ],
}

export default function LaboralPage() {
  return (
    <>
      <Hero3
        titulo="Abogados especialistas en Derecho Laboral"
        descripcion="Defendemos tus derechos laborales. Indemnizaciones, despidos, accidentes de trabajo y más."
        area="laboral"
      />
      <Servicios items={servicios} />
      <Beneficios items={beneficios} />
      <Enfoque {...enfoque} />
      <Abogados />
      <Formulario area="laboral" />
      <WhatsAppButton />
      <Footer />
    </>
  )
}
