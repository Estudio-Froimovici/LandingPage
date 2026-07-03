interface FaqItem {
  pregunta: string
  respuesta: string
}

interface FaqProps {
  items: FaqItem[]
  area: string
}

export default function Faq({ items, area }: FaqProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.pregunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.respuesta,
      },
    })),
  }

  return (
    <section className="bg-surface px-6 py-20 md:px-12 lg:px-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-4 text-center text-3xl font-semibold md:text-4xl">
          Preguntas frecuentes sobre {area}
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-center text-lg text-primary-light">
          Respondemos las dudas más comunes
        </p>
        <div className="space-y-3">
          {items.map((item, i) => (
            <details
              key={i}
              className="group cursor-pointer rounded-2xl bg-white transition-shadow hover:shadow-sm"
            >
              <summary className="flex items-center justify-between px-6 py-4 font-medium text-primary">
                <span>{item.pregunta}</span>
                <span className="ml-4 shrink-0 text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="border-t border-gray-100 px-6 pb-4 pt-3 text-sm leading-relaxed text-primary-light">
                {item.respuesta}
              </div>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  )
}
