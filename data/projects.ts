export interface Project {
  id: number
  title: string
  category: string
  image: string
  description: string
  longDescription?: string
  location: string
  address?: string
  client?: string
  year: string
  duration?: string
  area?: string
  services?: string[]
  challenges?: string[]
  contactPerson?: {
    name: string
    position: string
    phone: string
    email: string
  }
  gallery?: string[]
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Muebles de Cocina Residencial Las Palmas",
    category: "Muebles",
    image: "/placeholder.svg?height=800&width=1200",
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    description: "Diseño y fabricación de muebles de cocina a medida para el complejo residencial Las Palmas.",
    longDescription:
      "Este proyecto consistió en el diseño y fabricación de muebles de cocina a medida para 50 apartamentos del complejo residencial Las Palmas. Utilizamos materiales de alta calidad y acabados en laminado con cantos de ABS para garantizar durabilidad y estética.\n\nCada cocina fue diseñada considerando el espacio disponible y las necesidades específicas, maximizando el almacenamiento y la funcionalidad. El proyecto incluyó la instalación completa de los muebles, con un tiempo de ejecución de 4 meses.\n\nLos muebles fueron fabricados con tableros de melamina de 18mm con cantos de ABS, herrajes de primera calidad y sistemas de cierre suave. Se incluyeron soluciones especiales como cajones organizadores, sistemas de clasificación de residuos y accesorios para optimizar el espacio.",
    location: "Zona Residencial",
    address: "Complejo Las Palmas, Avenida Principal 123",
    client: "Desarrolladora Inmobiliaria XYZ",
    year: "2022",
    duration: "4 meses",
    area: "1,500 m²",
    services: [
      "Diseño personalizado",
      "Fabricación de muebles",
      "Laminado con ABS",
      "Instalación profesional",
      "Asesoramiento en materiales",
    ],
    challenges: [
      "Coordinación de entregas e instalaciones",
      "Adaptación a diferentes espacios",
      "Cumplimiento de plazos ajustados",
      "Mantenimiento de estándares de calidad en gran volumen",
    ],
    contactPerson: {
      name: "María González",
      position: "Directora de Proyecto",
      phone: "+123 456 7890",
      email: "maria@constructora.com",
    },
    featured: true,
  },
  {
    id: 2,
    title: "Remodelación Residencial Villa Verde",
    category: "Construcción",
    image: "/placeholder.svg?height=400&width=600",
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    description: "Proyecto de remodelación completa de vivienda unifamiliar en el barrio Villa Verde.",
    longDescription:
      "Este proyecto implicó la remodelación integral de una vivienda unifamiliar de 250 m² en el exclusivo barrio Villa Verde. La renovación incluyó la redistribución de espacios, actualización completa de instalaciones eléctricas y sanitarias, y modernización de acabados.\n\nSe derribaron varios muros no estructurales para crear espacios más amplios y luminosos, especialmente en la zona de cocina y sala de estar. Se instalaron nuevos pisos de porcelanato en áreas comunes y madera en dormitorios, se renovaron completamente los baños con sanitarios y griferías de alta gama, y se diseñó una cocina moderna con isla central.\n\nEl proyecto también incluyó la renovación de la fachada, mejoras en el jardín y la construcción de una terraza cubierta para entretenimiento.",
    location: "Barrio Villa Verde",
    address: "Calle Los Robles 456, Barrio Villa Verde",
    client: "Familia Rodríguez",
    year: "2021",
    duration: "6 meses",
    area: "250 m²",
    services: [
      "Diseño arquitectónico",
      "Demolición selectiva",
      "Construcción y acabados",
      "Instalaciones eléctricas y sanitarias",
      "Carpintería a medida",
    ],
    challenges: [
      "Trabajar en una zona residencial con restricciones de horario",
      "Preservar elementos históricos de la vivienda",
      "Integrar sistemas modernos en una estructura antigua",
      "Minimizar molestias a los vecinos durante la construcción",
    ],
    contactPerson: {
      name: "Juan Pérez",
      position: "Arquitecto Principal",
      phone: "+123 456 7891",
      email: "juan@constructora.com",
    },
    featured: true,
  },
  {
    id: 3,
    title: "Placares a Medida Edificio Skyline",
    category: "Placares",
    image: "/placeholder.svg?height=400&width=600",
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    description: "Diseño e instalación de placares a medida para 30 apartamentos del edificio Skyline.",
    longDescription:
      "Este proyecto consistió en el diseño, fabricación e instalación de placares a medida para los 30 apartamentos del nuevo edificio Skyline. Cada placard fue diseñado específicamente para maximizar el espacio disponible en cada dormitorio, con soluciones personalizadas según la distribución y necesidades de cada unidad.\n\nLos placares fueron fabricados con melamina de alta resistencia en color blanco con detalles en roble, equipados con sistemas de puertas corredizas con mecanismos silenciosos y duraderos. El interior incluye una combinación de estantes, cajones, barras para colgar y accesorios especializados como zapateros y pantaloneros.\n\nEl proyecto requirió una coordinación precisa con el avance de la obra para realizar las instalaciones en el momento adecuado, trabajando en estrecha colaboración con el equipo de construcción del edificio.",
    location: "Distrito Financiero",
    address: "Avenida Central 789, Distrito Financiero",
    client: "Constructora Skyline",
    year: "2023",
    duration: "3 meses",
    area: "450 m²",
    services: [
      "Diseño personalizado",
      "Fabricación de placares",
      "Instalación profesional",
      "Sistemas de organización interna",
      "Puertas corredizas",
    ],
    challenges: [
      "Coordinación con múltiples contratistas",
      "Adaptación a diferentes configuraciones de dormitorios",
      "Instalación en un edificio en construcción",
      "Cumplimiento de plazos para no retrasar la entrega del edificio",
    ],
    contactPerson: {
      name: "Laura Sánchez",
      position: "Coordinadora de Proyecto",
      phone: "+123 456 7892",
      email: "laura@constructora.com",
    },
    featured: true,
  },
  {
    id: 4,
    title: "Mobiliario Hotel Oceanview",
    category: "Muebles",
    image: "/placeholder.svg?height=400&width=600",
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    description: "Fabricación de mobiliario personalizado para las áreas comunes del Hotel Oceanview.",
    longDescription:
      "Este proyecto abarcó el diseño y fabricación de mobiliario personalizado para todas las áreas comunes del Hotel Oceanview, un hotel boutique de 5 estrellas con 120 habitaciones. El alcance incluyó muebles para el lobby, restaurante, bar, sala de estar y áreas de descanso.\n\nTrabajamos con el equipo de diseño de interiores del hotel para crear piezas únicas que reflejaran la estética costera contemporánea del establecimiento. Se utilizaron maderas nobles como roble y nogal, combinadas con detalles en metal y tapicerías de alta resistencia en tonos azules y arena.\n\nEntre las piezas destacadas se incluyen un mostrador de recepción curvo de 6 metros con incrustaciones de conchas marinas, sofás modulares para el lobby, mesas de centro con diseños inspirados en la vida marina, y un bar completo con iluminación integrada.",
    location: "Costa del Sol",
    address: "Paseo Marítimo 234, Costa del Sol",
    client: "Grupo Hotelero Oceanview",
    year: "2020",
    duration: "5 meses",
    area: "800 m²",
    services: [
      "Diseño de mobiliario personalizado",
      "Fabricación artesanal",
      "Acabados especiales",
      "Instalación in situ",
      "Mantenimiento post-instalación",
    ],
    challenges: [
      "Creación de piezas resistentes al uso intensivo",
      "Adaptación a la estética específica del hotel",
      "Instalación sin interrumpir las operaciones del hotel",
      "Resistencia a la humedad y salinidad del ambiente costero",
    ],
    contactPerson: {
      name: "Carlos Martínez",
      position: "Gerente de Proyectos",
      phone: "+123 456 7893",
      email: "carlos@constructora.com",
    },
    featured: false,
  },
  {
    id: 5,
    title: "Cortes Especiales Proyecto Milenio",
    category: "Cortes a Medida",
    image: "/placeholder.svg?height=400&width=600",
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    description: "Servicio de cortes especiales para el proyecto de renovación del Centro Milenio.",
    longDescription:
      "Este proyecto consistió en proporcionar servicios de cortes especiales para la renovación completa del Centro Milenio, un centro comercial de 15,000 m². Realizamos más de 2,000 cortes precisos en diversos materiales, incluyendo MDF, melamina, acrílico y aluminio.\n\nUtilizamos tecnología CNC de última generación para garantizar precisión milimétrica en cada corte, fundamental para el ensamblaje posterior de los elementos arquitectónicos y decorativos del centro. Los cortes incluyeron paneles curvos para mostradores, elementos decorativos para techos y paredes, y componentes para mobiliario comercial.\n\nEl proyecto requirió una planificación meticulosa para optimizar el uso de materiales y minimizar desperdicios, así como una coordinación precisa para entregar las piezas según el cronograma de instalación por zonas del centro comercial.",
    location: "Centro Comercial",
    address: "Avenida del Comercio 567, Zona Comercial",
    client: "Desarrolladora Milenio",
    year: "2019",
    duration: "3 meses",
    area: "No aplicable",
    services: [
      "Cortes CNC de precisión",
      "Optimización de materiales",
      "Cortes curvos y especiales",
      "Canteado de piezas",
      "Entrega programada por fases",
    ],
    challenges: [
      "Cumplimiento de tolerancias mínimas",
      "Manejo de grandes volúmenes de material",
      "Coordinación de entregas según avance de obra",
      "Adaptación a cambios de diseño durante el proyecto",
    ],
    contactPerson: {
      name: "Ana López",
      position: "Supervisora de Producción",
      phone: "+123 456 7894",
      email: "ana@constructora.com",
    },
    featured: false,
  },
  {
    id: 6,
    title: "Carpintería Clínica Moderna",
    category: "Carpintería",
    image: "/placeholder.svg?height=400&width=600",
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    description: "Trabajos de carpintería para la nueva Clínica Moderna, incluyendo mostradores y revestimientos.",
    longDescription:
      "Este proyecto abarcó diversos trabajos de carpintería para la nueva Clínica Moderna, un centro médico de 2,000 m² especializado en medicina estética y bienestar. Realizamos la fabricación e instalación de mostradores de recepción, estaciones de enfermería, gabinetes médicos, revestimientos de paredes y puertas especiales.\n\nTodos los elementos fueron diseñados considerando los requisitos específicos de un entorno médico: superficies fáciles de limpiar, bordes redondeados, materiales antibacterianos y resistentes a productos de limpieza. Utilizamos melamina de grado hospitalario, Corian para superficies de trabajo, y chapas de madera tratada para elementos decorativos.\n\nUn aspecto destacado fue la creación de un sistema modular de gabinetes médicos que permite reconfigurar los espacios según las necesidades cambiantes de la clínica, maximizando la flexibilidad sin comprometer la estética.",
    location: "Avenida Principal",
    address: "Avenida de la Salud 890, Distrito Médico",
    client: "Grupo Médico Moderna",
    year: "2022",
    duration: "4 meses",
    area: "2,000 m²",
    services: [
      "Carpintería arquitectónica",
      "Mobiliario médico especializado",
      "Revestimientos de paredes",
      "Puertas técnicas",
      "Mostradores y estaciones de trabajo",
    ],
    challenges: [
      "Cumplimiento de normativas sanitarias",
      "Instalación en un entorno médico activo",
      "Uso de materiales certificados para entornos médicos",
      "Coordinación con otros contratistas especializados",
    ],
    contactPerson: {
      name: "Roberto Gómez",
      position: "Director de Operaciones",
      phone: "+123 456 7895",
      email: "roberto@constructora.com",
    },
    featured: false,
  },
  {
    id: 7,
    title: "Muebles Estadio Municipal",
    category: "Muebles",
    image: "/placeholder.svg?height=400&width=600",
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    description: "Fabricación de muebles para oficinas y áreas VIP del Estadio Municipal.",
    longDescription:
      "Este proyecto consistió en el diseño y fabricación de mobiliario para las oficinas administrativas y áreas VIP del renovado Estadio Municipal con capacidad para 35,000 espectadores. El alcance incluyó escritorios, mesas de conferencias, armarios, mostradores y mobiliario para palcos VIP.\n\nPara las oficinas administrativas, creamos un sistema modular de escritorios y estaciones de trabajo que maximiza el espacio y facilita la colaboración entre departamentos. En las áreas VIP, diseñamos muebles que combinan elegancia y durabilidad, utilizando maderas nobles con acabados de alta resistencia y tapicerías premium en los colores del equipo local.\n\nUn elemento destacado fue la mesa de conferencias principal con forma de óvalo de 6 metros de longitud, fabricada en madera de nogal con incrustaciones del escudo del equipo y sistema integrado de conectividad para presentaciones y videoconferencias.",
    location: "Parque Deportivo",
    address: "Avenida del Deporte 123, Complejo Deportivo Municipal",
    client: "Municipalidad / Club Deportivo Local",
    year: "2018",
    duration: "6 meses",
    area: "1,200 m²",
    services: [
      "Diseño de mobiliario corporativo",
      "Fabricación de muebles de alta resistencia",
      "Mobiliario para áreas VIP",
      "Sistemas modulares de oficina",
      "Instalación y configuración",
    ],
    challenges: [
      "Diseño de muebles para alto tráfico de personas",
      "Incorporación de identidad del club en el diseño",
      "Coordinación con la renovación general del estadio",
      "Instalación en espacios con acceso limitado",
    ],
    contactPerson: {
      name: "Fernando Torres",
      position: "Gerente de Instalaciones",
      phone: "+123 456 7896",
      email: "fernando@constructora.com",
    },
    featured: false,
  },
  {
    id: 8,
    title: "Laminado ABS Campus Universitario",
    category: "Laminado con ABS",
    image: "/placeholder.svg?height=400&width=600",
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    description: "Aplicación de laminado con cantos ABS para mobiliario del nuevo Campus Universitario.",
    longDescription:
      "Este proyecto abarcó la aplicación de laminado y cantos de ABS para todo el mobiliario del nuevo Campus Universitario, que incluye 10 edificios académicos y residencias estudiantiles. Procesamos más de 5,000 piezas de mobiliario educativo, incluyendo mesas, escritorios, estanterías y mostradores.\n\nUtilizamos tecnología de última generación para aplicar cantos de ABS de 2mm en todos los bordes visibles, garantizando durabilidad y resistencia al uso intensivo típico de un entorno universitario. Se seleccionaron colores y texturas específicas para cada facultad, siguiendo el código cromático establecido por el diseño institucional de la universidad.\n\nUn aspecto destacado fue el desarrollo de un sistema de laminado especial para las superficies de laboratorio, que proporciona resistencia a productos químicos, calor y abrasión, fundamental para los espacios de investigación y prácticas.",
    location: "Zona Universitaria",
    address: "Campus Universitario, Avenida del Conocimiento 456",
    client: "Universidad Nacional",
    year: "2021",
    duration: "8 meses",
    area: "No aplicable",
    services: [
      "Laminado de superficies",
      "Aplicación de cantos ABS",
      "Acabados especiales para laboratorios",
      "Procesamiento de grandes volúmenes",
      "Coordinación de entregas por edificios",
    ],
    challenges: [
      "Mantenimiento de consistencia en grandes volúmenes",
      "Cumplimiento de especificaciones técnicas rigurosas",
      "Adaptación a diferentes tipos de mobiliario",
      "Coordinación logística compleja por fases de construcción",
    ],
    contactPerson: {
      name: "Patricia Vega",
      position: "Directora de Infraestructura",
      phone: "+123 456 7897",
      email: "patricia@constructora.com",
    },
    featured: false,
  },
  {
    id: 9,
    title: "Construcción Oficinas Tech Hub",
    category: "Construcción",
    image: "/placeholder.svg?height=400&width=600",
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
    description: "Proyecto de construcción y acabados para las nuevas oficinas de Tech Hub.",
    longDescription:
      "Este proyecto consistió en la construcción y acabados completos para las nuevas oficinas de Tech Hub, un espacio de 1,800 m² dedicado a empresas tecnológicas emergentes. El proyecto implicó la transformación de un antiguo espacio industrial en un moderno centro de trabajo colaborativo.\n\nRealizamos obras estructurales para crear un espacio abierto y flexible, conservando elementos industriales originales como vigas expuestas y conductos visibles, combinados con acabados modernos. Instalamos suelos técnicos para facilitar el cableado, sistemas avanzados de climatización e iluminación LED programable, y acondicionamiento acústico especializado.\n\nUn aspecto destacado fue la creación de espacios multifuncionales que pueden reconfigurarse fácilmente mediante sistemas de divisiones móviles, permitiendo adaptarse a diferentes necesidades: desde espacios de trabajo individual hasta áreas para eventos y presentaciones.",
    location: "Parque Tecnológico",
    address: "Parque Tecnológico, Edificio Innovación 789",
    client: "Tech Hub Innovations",
    year: "2023",
    duration: "7 meses",
    area: "1,800 m²",
    services: [
      "Remodelación estructural",
      "Instalaciones eléctricas y de red avanzadas",
      "Sistemas de climatización eficientes",
      "Acondicionamiento acústico",
      "Acabados arquitectónicos",
    ],
    challenges: [
      "Preservación de elementos históricos del edificio",
      "Integración de tecnología avanzada en estructura antigua",
      "Cumplimiento de normativas de eficiencia energética",
      "Creación de espacios flexibles y multifuncionales",
    ],
    contactPerson: {
      name: "Miguel Ángel Ruiz",
      position: "Director de Proyecto",
      phone: "+123 456 7898",
      email: "miguel@constructora.com",
    },
    featured: false,
  },
]

export const projectCategories = [
  "Todos",
  "Carpintería",
  "Construcción",
  "Muebles",
  "Placares",
  "Cortes a Medida",
  "Laminado con ABS",
]

export const getProjectById = (id: string | number): Project | undefined => {
  const numericId = typeof id === "string" ? Number.parseInt(id, 10) : id
  return projects.find((project) => project.id === numericId)
}

export const getFeaturedProjects = (): Project[] => {
  return projects.filter((project) => project.featured)
}

export const getRelatedProjects = (currentProject: Project, limit = 3): Project[] => {
  return projects
    .filter((project) => project.category === currentProject.category && project.id !== currentProject.id)
    .slice(0, limit)
}
