export type PracticeArea = {
    slug: string
    title: string
    subtitle: string
    excerpt: string
    intro: string[]
    specialties: string[]
  }
  
  export const practiceAreas: PracticeArea[] = [
    {
      slug: 'derecho-civil',
      title: 'Derecho Civil',
      subtitle: 'Soluciones prácticas y estratégicas',
      excerpt:
        'Asesoramiento íntegro en el ámbito judicial y extrajudicial, acompañando al cliente en cada etapa del proceso.',
      intro: [
        'Brindamos asesoramiento íntegro y en la materia del Derecho Civil, especializándonos en el área judicial y extrajudicial. Interactuamos y trabajamos cada situación o conflicto de forma particular con el cliente, proponiendo soluciones adecuadas y exitosas a cada caso, en base a sus características y a la experiencia obtenida en el área.',
        'Otorgamos soluciones prácticas, mediante acuerdos y negociaciones con asistencia personal. Acompañamos al cliente en todo el proceso, desde el inicio hasta el final, trabajando cada caso en forma dedicada, detallada, estratégica y diligente.',
      ],
      specialties: [
        'Sucesiones',
        'Particiones de herencias',
        'Contratos',
        'Daños y perjuicios',
        'Accidentes de tránsito',
        'División de condominios',
        'Compraventas',
      ],
    },
    {
      slug: 'derecho-corporativo',
      title: 'Derecho Corporativo',
      subtitle: 'Asesoramiento integral para empresas',
      excerpt:
        'Asesoramiento integral para empresas, gobernanza corporativa y protección de los derechos de los inversores.',
      intro: [
        'Acompañamos a empresas y grupos económicos en su operatoria diaria, ofreciendo asesoramiento integral en materia societaria, contractual y de gobierno corporativo.',
        'Diseñamos estrategias a medida para proteger los intereses de la compañía y de sus inversores, con una mirada preventiva y orientada a resultados.',
      ],
      specialties: [
        'Gobierno corporativo',
        'Contratos comerciales',
        'Reestructuraciones',
        'Compliance',
        'Fusiones y adquisiciones',
        'Protección de inversores',
      ],
    },
    {
      slug: 'derecho-societario',
      title: 'Derecho Societario',
      subtitle: 'Constitución y conflictos societarios',
      excerpt:
        'Creación de sociedades, representación de socios frente a conflictos, compraventas de acciones y cuotas sociales.',
      intro: [
        'Asesoramos en la creación de sociedades y en la representación de socios frente a conflictos societarios, buscando siempre la solución más conveniente para nuestros clientes.',
        'Intervenimos en compraventas de acciones y cuotas sociales, y realizamos análisis societarios integrales para la toma de decisiones.',
      ],
      specialties: [
        'Constitución de sociedades',
        'Conflictos entre socios',
        'Compraventa de acciones',
        'Cesión de cuotas sociales',
        'Análisis societario',
        'Actas y asambleas',
      ],
    },
    {
      slug: 'derecho-inmobiliario',
      title: 'Derecho Inmobiliario',
      subtitle: 'Operaciones y desarrollos inmobiliarios',
      excerpt:
        'Asesoramiento sobre operaciones inmobiliarias, compra-ventas, donaciones, recupero de inmuebles y fideicomisos.',
      intro: [
        'Brindamos asesoramiento sobre operaciones inmobiliarias de todo tipo: compra-ventas, donaciones y recupero de inmuebles.',
        'Acompañamos desarrollos inmobiliarios y estructuramos fideicomisos, cuidando la seguridad jurídica de cada operación.',
      ],
      specialties: [
        'Compra-ventas',
        'Donaciones',
        'Recupero de inmuebles',
        'Desarrollos inmobiliarios',
        'Fideicomisos',
        'Boletos y escrituras',
      ],
    },
    {
      slug: 'propiedad-intelectual',
      title: 'Propiedad Intelectual',
      subtitle: 'Marcas, patentes y derechos de autor',
      excerpt:
        'Registro de marcas, patentes y derechos de autor, reclamos, oposiciones y defensas ante el INPI y la OMPI.',
      intro: [
        'Registramos marcas, patentes y derechos de autor, y gestionamos reclamos de oposiciones y defensas administrativas y judiciales.',
        'Representamos a nuestros clientes en registros, defensas y reclamos ante el INPI y la OMPI.',
      ],
      specialties: [
        'Registro de marcas',
        'Patentes',
        'Derechos de autor',
        'Oposiciones',
        'Defensas administrativas',
        'Reclamos ante INPI y OMPI',
      ],
    },
    {
      slug: 'derecho-internacional-privado',
      title: 'Internacional Privado',
      subtitle: 'Asuntos legales transfronterizos',
      excerpt:
        'Asesoramiento en asuntos legales con elementos internacionales, contratos y controversias transfronterizas.',
      intro: [
        'Asesoramos en asuntos legales con elementos internacionales, coordinando estrategias entre distintas jurisdicciones.',
        'Intervenimos en contratos internacionales y controversias transfronterizas con un enfoque práctico y global.',
      ],
      specialties: [
        'Contratos internacionales',
        'Controversias transfronterizas',
        'Reconocimiento de sentencias',
        'Ley aplicable',
        'Jurisdicción competente',
      ],
    },
  ]
  
  export const jurisdictions = [
    'CABA',
    'Pcia. de Bs. As.',
    'Mendoza',
    'Río Negro',
    'Tierra del Fuego',
    'Córdoba',
    'Santa Fe',
  ]
  
  export const navLinks = [
    { label: 'Inicio', href: '/' },
    { label: 'Quiénes Somos', href: '/#quienes-somos' },
    { label: 'Áreas de Práctica', href: '/#areas' },
    // { label: 'Jurisdicciones', href: '/#jurisdicciones' },
    { label: 'Contacto', href: '/#contacto' },
  ]
  