import { Hammer, Building2, Sofa, DoorClosed, Scissors, Layers, Home, Store } from "lucide-react"

export interface Service {
  title: string
  description: string
  image: string
  icon?: JSX.element
  features: string[]
  slug: string
}

export const services: Service[] = [
  {
    title: "Carpintería",
    description: "Trabajos de carpintería personalizados con los más altos estándares de calidad y acabados.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "Hammer",
    features: [
      "Diseño personalizado",
      "Materiales de primera calidad",
      "Acabados profesionales",
      "Atención al detalle",
      "Entrega puntual",
    ],
    slug: "carpinteria",
  },
  {
    title: "Construcción",
    description: "Servicios de construcción para proyectos residenciales y comerciales con atención al detalle.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "Building2" ,
    features: [
      "Proyectos residenciales y comerciales",
      "Remodelaciones",
      "Ampliaciones",
      "Supervisión profesional",
      "Cumplimiento de plazos",
    ],
    slug: "construccion",
  },
  {
    title: "Muebles",
    description:
      "Diseño y fabricación de muebles a medida que combinan funcionalidad y estética, utilizando maquinaria de última generación.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "Sofa",
    features: [
      "Diseño personalizado",
      "Muebles de cocina",
      "Muebles de baño",
      "Muebles de oficina",
      "Muebles para el hogar",
    ],
    slug: "muebles",
  },
  {
    title: "Placares",
    description: "Placares y vestidores personalizados que maximizan el espacio y se adaptan a tu estilo.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "DoorClosed",
    features: [
      "Diseño a medida",
      "Optimización de espacios",
      "Variedad de acabados",
      "Sistemas de organización",
      "Instalación profesional",
    ],
    slug: "placares",
  },
  {
    title: "Cortes a Medida",
    description: "Servicio de cortes precisos según tus especificaciones y necesidades exactas.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "Scissors",
    features: [
      "Cortes precisos",
      "Variedad de materiales",
      "Rapidez en la entrega",
      "Asesoramiento técnico",
      "Precios competitivos",
    ],
    slug: "cortes-a-medida",
  },
  {
    title: "Laminado con ABS",
    description: "Acabados de alta calidad con laminado y cantos de ABS para mayor durabilidad y estética.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "Layers",
    features: [
      "Variedad de colores y texturas",
      "Resistencia a la humedad",
      "Mayor durabilidad",
      "Acabado profesional",
      "Asesoramiento en la selección",
    ],
    slug: "laminado-abs",
  },
  {
    title: "Wood Framing",
    description:
      "Sistema de construcción moderno y sustentable basado en estructura de madera tratada, ideal para viviendas, cabañas y ampliaciones.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "Home",
    features: [
      "Excelente aislamiento térmico y acústico",
      "Construcción rápida y limpia",
      "Sustentable y ecológico",
      "Ideal para viviendas y cabañas",
      "Equipo especializado certificado",
    ],
    slug: "wood-framing",
  },
  {
    title: "Steel Framing",
    description:
      "Construcción con sistema Steel Framing para proyectos residenciales y comerciales, ofreciendo mayor rapidez y eficiencia.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "Home",
    features: [
      "Construcción rápida y eficiente",
      "Mayor aislamiento térmico y acústico",
      "Resistencia a sismos y huracanes",
      "Versatilidad en diseños",
      "Menor impacto ambiental",
    ],
    slug: "steel-framing",
  },
  {
    title: "Locales Comerciales",
    description:
      "Diseño y construcción de locales comerciales a nuevo, adaptados a las necesidades específicas de cada negocio.",
    image: "/placeholder.svg?height=400&width=600",
    icon: "Store",
    features: [
      "Diseño personalizado",
      "Optimización de espacios",
      "Instalaciones eléctricas y sanitarias",
      "Acabados de alta calidad",
      "Cumplimiento de normativas",
    ],
    slug: "locales-comerciales",
  },
]

export const getServiceBySlug = (slug: string): Service | undefined => {
  return services.find((service) => service.slug === slug)
}
