// Centralized service-specific content to keep `ServiceContent` component clean and easy to edit

export type IconKey = "users" | "lightbulb" | "tool" | "mapPin"

export interface ServiceProcessItem {
  title: string
  description: string
  icon: IconKey
}

export interface ServiceFAQItem {
  question: string
  answer: string
}

export interface ServiceTestimonial {
  name: string
  position: string
  comment: string
  rating: number
}

export interface ServiceContent {
  heroTitle?: string
  intro?: string[]
  process: ServiceProcessItem[]
  benefits: string[]
  faq: ServiceFAQItem[]
  testimonials: ServiceTestimonial[]
  gallery: string[]
}

export const serviceContentBySlug: Record<string, ServiceContent> = {
  carpinteria: {
    heroTitle: "Carpintería a medida",
    intro: [
      "En Lerogo transformamos ideas en muebles que perduran. Nuestro servicio de carpintería combina experiencia, diseño y precisión, para crear piezas únicas que se adaptan a vos —y no al revés—.",
      "Creemos que la calidad no solo se ve, se siente con el tiempo: por eso cada trabajo está pensado para durar, resistir el uso diario y mantener su estética y funcionalidad año tras año.",
      "Contamos con maquinaria de primer nivel y un equipo técnico con más de tres décadas de trayectoria, acompañado por un departamento de diseño especializado, que ofrece asesoramiento continuo en cada etapa del proceso. Te ayudamos a encontrar la mejor solución para tu espacio: desde una cocina moderna, un baño funcional o un vestidor personalizado, hasta un mostrador para tu local, un bar o un desayunador hecho a tu medida.",
      "Porque en Lerogo, cada mueble refleja tu estilo, tu espacio y tu forma de vivir.",
    ],
    process: [
      { title: "Consulta inicial", description: "Nos reunimos para entender tus necesidades, tomar medidas y discutir materiales y acabados.", icon: "users" },
      { title: "Diseño y presupuesto", description: "Desarrollamos un diseño detallado y te presentamos un presupuesto claro y transparente.", icon: "lightbulb" },
      { title: "Fabricación", description: "Nuestros carpinteros expertos fabrican cada pieza con precisión y atención al detalle.", icon: "tool" },
      { title: "Instalación", description: "Instalamos el trabajo terminado en tu espacio, asegurando un acabado perfecto.", icon: "mapPin" },
    ],
    benefits: [
      "Materiales de primera calidad seleccionados específicamente para cada proyecto",
      "Acabados duraderos que mantienen su belleza con el paso del tiempo",
      "Diseños personalizados que maximizan la funcionalidad y estética",
      "Atención meticulosa a los detalles en cada etapa del proceso",
      "Instalación profesional que garantiza resultados perfectos",
    ],
    faq: [
      { question: "¿Qué tipos de madera utilizan?", answer: "Trabajamos con una amplia variedad de maderas, incluyendo roble, nogal, pino, cedro y maderas exóticas. También ofrecemos alternativas como MDF, melamina y otros materiales según las necesidades del proyecto." },
      { question: "¿Cuánto tiempo toma completar un proyecto?", answer: "El tiempo varía según la complejidad y tamaño del proyecto. Un mueble individual puede tomar 2-3 semanas, mientras que proyectos más grandes como cocinas completas pueden tomar 4-8 semanas desde el diseño hasta la instalación." },
      { question: "¿Ofrecen garantía por su trabajo?", answer: "Sí, todos nuestros trabajos de carpintería tienen una garantía de 2 años que cubre defectos de fabricación e instalación." },
      { question: "¿Pueden replicar un diseño específico?", answer: "Absolutamente. Podemos trabajar a partir de imágenes, planos o incluso replicar y mejorar piezas existentes según tus especificaciones." },
    ],
    testimonials: [
      { name: "Carlos Rodríguez", position: "Propietario de vivienda", comment: "El trabajo de carpintería que realizaron en mi cocina superó todas mis expectativas. La calidad es excepcional y la atención al detalle es impresionante.", rating: 5 },
      { name: "María González", position: "Diseñadora de interiores", comment: "Como profesional, valoro enormemente la precisión y calidad de su trabajo. Son mi primera opción para proyectos que requieren carpintería personalizada.", rating: 5 },
    ],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  construccion: {
    heroTitle: "Construcción liviana y eficiente",
    intro: [
      "En Lerogo construimos pensando en el futuro. Nuestro sistema de construcción combina tecnología, sustentabilidad y precisión, utilizando wood framing y steel framing, dos métodos innovadores que ofrecen obras más rápidas, limpias y eficientes.",
      "Estos sistemas permiten crear estructuras sólidas, duraderas y con excelente aislamiento térmico y acústico, reduciendo tiempos de obra y optimizando recursos. El resultado: espacios confortables, resistentes y ecológicos, ideales tanto para tu casa principal como para tu hogar de verano o proyectos comerciales.",
      "Contamos con un equipo técnico altamente capacitado y con especialistas en wood framing, una técnica en crecimiento que pocos dominan en el país y que representa el presente y el futuro de la construcción sustentable.",
      "Cada proyecto se planifica y ejecuta con la calidad y el compromiso que caracterizan a Lerogo, cuidando cada detalle desde el diseño hasta la entrega final. Porque construir bien no es solo levantar paredes: es crear espacios pensados para durar, vivir y disfrutar.",
    ],
    process: [
      { title: "Planificación", description: "Desarrollamos un plan detallado, incluyendo cronogramas, presupuestos y especificaciones técnicas.", icon: "lightbulb" },
      { title: "Diseño", description: "Creamos planos arquitectónicos y estructurales que cumplen con todas las normativas vigentes.", icon: "tool" },
      { title: "Construcción", description: "Ejecutamos la obra con equipos especializados y materiales de primera calidad.", icon: "users" },
      { title: "Entrega", description: "Realizamos una inspección final y entregamos la obra terminada con todas las garantías.", icon: "mapPin" },
    ],
    benefits: [
      "Cumplimiento estricto de plazos y presupuestos acordados",
      "Supervisión constante por ingenieros y arquitectos cualificados",
      "Materiales certificados que garantizan durabilidad y seguridad",
      "Adaptabilidad a cambios y requerimientos durante el proceso",
      "Gestión integral de permisos y trámites administrativos",
    ],
    faq: [
      { question: "¿Qué tipos de proyectos de construcción realizan?", answer: "Abarcamos una amplia gama de proyectos, desde remodelaciones residenciales hasta construcciones comerciales e industriales. Nos especializamos en viviendas unifamiliares, edificios residenciales, locales comerciales y oficinas." },
      { question: "¿Cuánto tiempo toma un proyecto de construcción típico?", answer: "Depende del tamaño y complejidad. Una remodelación puede tomar de 2 a 6 meses, mientras que una construcción nueva puede llevar de 8 a 18 meses. Siempre proporcionamos un cronograma detallado al inicio del proyecto." },
      { question: "¿Ofrecen financiamiento para proyectos?", answer: "No ofrecemos financiamiento directo, pero podemos asesorarte sobre opciones de financiamiento y trabajar con tu entidad financiera para facilitar el proceso." },
      { question: "¿Cómo manejan los imprevistos durante la construcción?", answer: "Contamos con un proceso establecido para gestionar cambios e imprevistos. Cualquier modificación se documenta, presupuesta y aprueba antes de proceder, manteniendo total transparencia." },
    ],
    testimonials: [
      { name: "Juan Pérez", position: "Propietario de negocio", comment: "Construyeron nuestro nuevo local comercial en tiempo récord y con una calidad excepcional. El proceso fue transparente y profesional de principio a fin.", rating: 5 },
      { name: "Ana Martínez", position: "Propietaria de vivienda", comment: "La remodelación de nuestra casa fue una experiencia muy positiva. El equipo fue profesional, limpio y respetuoso con nuestro espacio y tiempo.", rating: 5 },
    ],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  muebles: {
    heroTitle: "En Lerogo, cada mueble cuenta una historia: la tuya.",
    intro: [
      "En Lerogo, cada mueble cuenta una historia: la tuya. Diseñamos y fabricamos muebles personalizados, pensados para integrarse a tus espacios y reflejar tu estilo. Desde cocinas modernas y baños funcionales, hasta vestidores, racks, escritorios o muebles comerciales, cada pieza es única y creada con el mismo compromiso con la calidad y la durabilidad.",
      "Nuestro departamento de diseño acompaña todo el proceso con un asesoramiento cercano y profesional, ayudándote a elegir materiales, terminaciones y formas que se ajusten a lo que imaginás. Trabajamos con tecnología y maquinaria de primer nivel, garantizando acabados precisos y una estética cuidada en cada detalle.",
      "Porque un buen mueble no solo completa un ambiente: lo transforma. En Lerogo, combinamos diseño, funcionalidad y calidad para crear espacios que se disfrutan todos los días.",
    ],
    process: [
      { title: "Diseño personalizado", description: "Creamos diseños a medida que se adaptan perfectamente a tus espacios y necesidades específicas.", icon: "lightbulb" },
      { title: "Selección de materiales", description: "Te asesoramos en la elección de los mejores materiales para cada pieza según su uso y estética.", icon: "tool" },
      { title: "Fabricación artesanal", description: "Cada mueble es fabricado con técnicas tradicionales combinadas con tecnología moderna.", icon: "users" },
      { title: "Instalación profesional", description: "Instalamos cada pieza asegurando su correcta colocación y funcionamiento óptimo.", icon: "mapPin" },
    ],
    benefits: [
      "Diseños exclusivos adaptados a tus necesidades y estilo",
      "Optimización del espacio disponible con soluciones a medida",
      "Materiales de alta calidad que garantizan durabilidad",
      "Acabados perfectos que realzan la estética de cada pieza",
      "Funcionalidad superior comparada con muebles estándar",
    ],
    faq: [
      { question: "¿Qué tipos de muebles fabrican?", answer: "Fabricamos todo tipo de muebles: cocinas, bibliotecas, mesas, sillas, camas, armarios, muebles de baño, muebles de oficina y piezas especiales según diseño." },
      { question: "¿Pueden replicar un mueble que vi en una revista o internet?", answer: "Sí, podemos crear versiones personalizadas de diseños existentes, adaptándolos a tus medidas y preferencias de materiales y acabados." },
      { question: "¿Cuánto tiempo toma fabricar un mueble a medida?", answer: "Dependiendo de la complejidad, un mueble individual puede tomar entre 2 y 4 semanas. Proyectos más grandes como amoblamientos completos pueden tomar de 4 a 8 semanas." },
      { question: "¿Ofrecen servicio de mantenimiento para los muebles?", answer: "Sí, ofrecemos servicios de mantenimiento, reparación y restauración para mantener tus muebles en perfectas condiciones a lo largo del tiempo." },
    ],
    testimonials: [
      { name: "Laura Sánchez", position: "Cliente residencial", comment: "Los muebles que diseñaron para nuestra sala son exactamente lo que queríamos. La calidad es excepcional y el servicio fue impecable.", rating: 5 },
      { name: "Roberto Fernández", position: "Gerente de hotel", comment: "Amoblaron todo nuestro hotel boutique con piezas personalizadas que nuestros huéspedes adoran. La durabilidad ha sido excepcional incluso con el uso intensivo.", rating: 5 },
    ],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  placares: {
    heroTitle: "Placares y vestidores a medida",
    intro: [
      "En Lerogo entendemos que un buen placar no es solo un mueble: es el corazón del orden y la practicidad en tu día a día. Diseñamos y fabricamos placares personalizados, pensados para aprovechar al máximo cada rincón, adaptándose a tus rutinas, tus espacios y tu estilo.",
      "Ofrecemos diseños funcionales y modernos, con puertas corredizas o batientes, interiores totalmente configurables, cajones organizadores, estanterías ajustables y sectores específicos para cada necesidad: ropa, calzado, accesorios o incluso espacios ocultos para el canasto de ropa o artículos de limpieza.",
      "Nuestro equipo de diseño brinda un asesoramiento integral, acompañando todo el proceso —desde la planificación hasta la instalación— y realizando visitas al lugar cuando es necesario, para asegurar que cada detalle encaje perfectamente.",
      "Trabajamos con maquinaria de precisión y acabados de alta calidad, cuidando tanto la estética como la durabilidad. Porque un placar bien hecho no solo guarda tus cosas: ordena tu vida y realza tus espacios.",
    ],
    process: [
      { title: "Medición y evaluación", description: "Tomamos medidas precisas y evaluamos el espacio para maximizar el almacenamiento.", icon: "mapPin" },
      { title: "Diseño personalizado", description: "Creamos diseños 3D que te permiten visualizar el resultado final antes de la fabricación.", icon: "lightbulb" },
      { title: "Fabricación a medida", description: "Fabricamos cada componente con precisión milimétrica para un ajuste perfecto.", icon: "tool" },
      { title: "Instalación experta", description: "Nuestros técnicos instalan el placard asegurando su estabilidad y funcionamiento óptimo.", icon: "users" },
    ],
    benefits: [
      "Aprovechamiento máximo del espacio disponible",
      "Organización personalizada según tus necesidades específicas",
      "Materiales resistentes a la humedad y al uso diario",
      "Sistemas de apertura silenciosos y duraderos",
      "Diseños que se integran perfectamente con la estética de tu hogar",
    ],
    faq: [
      { question: "¿Qué sistemas de apertura ofrecen para placares?", answer: "Ofrecemos diversos sistemas: puertas corredizas, puertas batientes, puertas plegables y sistemas sin puertas. Cada uno tiene ventajas según el espacio disponible y preferencias estéticas." },
      { question: "¿Qué opciones de organización interna tienen?", answer: "Disponemos de múltiples accesorios: cajones, zapateros, pantaloneros, corbateros, canastos extraíbles, estantes regulables, barras para colgar, islas centrales y más, todos adaptables a tus necesidades." },
      { question: "¿Cuánto tiempo toma instalar un placard?", answer: "La instalación típica toma de 1 a 2 días, dependiendo del tamaño y complejidad. El proceso completo desde la medición hasta la instalación suele tomar entre 2 y 4 semanas." },
      { question: "¿Pueden adaptar placares a espacios irregulares?", answer: "Absolutamente. Nos especializamos en crear soluciones para espacios con techos inclinados, rincones difíciles o medidas no estándar, aprovechando al máximo cada centímetro disponible." },
    ],
    testimonials: [
      { name: "Marta Gómez", position: "Cliente residencial", comment: "El vestidor que diseñaron para nuestro dormitorio transformó completamente el espacio. La organización es perfecta y el acabado es hermoso.", rating: 5 },
      { name: "Diego Álvarez", position: "Arquitecto", comment: "He recomendado sus placares a varios clientes y todos han quedado encantados. La precisión en las medidas y la calidad de los materiales son excepcionales.", rating: 5 },
    ],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  "cortes-a-medida": {
    heroTitle: "Cortes a medida",
    intro: [
      "En Lerogo realizamos cortes a medida para todo tipo de proyectos, garantizando exactitud, prolijidad y terminaciones de calidad profesional. Nuestro servicio permite optimizar materiales, reducir desperdicios y asegurar un ajuste perfecto según las necesidades de cada cliente.",
      "Contamos con maquinaria de alta precisión y un equipo especializado que supervisa cada etapa del proceso, asegurando que cada pieza se adapte exactamente al diseño y las dimensiones requeridas.",
      "Tanto para muebles, revestimientos o estructuras personalizadas, nuestros cortes a medida son la base para lograr un resultado final impecable y duradero.",
    ],
    process: [],
    benefits: [],
    faq: [],
    testimonials: [],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  "laminado-abs": {
    heroTitle: "Laminado con ABS",
    intro: [
      "En Lerogo ponemos a tu disposición un acabado de alta gama: el laminado con ABS aplicado sobre placas melamínicas de calidad superior. Este proceso consiste en cubrir y sellar los bordes y superficies de tableros con una tira plástica de ABS que aporta protección, estética y durabilidad.",
      "Gracias al laminado con ABS obtenés muebles con bordes prolijos, sin cantos expuestos, que ofrecen un aspecto limpio y moderno. Se mejora la resistencia frente al desgaste cotidiano (golpecitos, roces), la humedad y los cambios de temperatura.",
      "Se logra una terminación más uniforme y profesional, ideal para ambientes exigentes como cocinas, oficinas y muebles a medida. Además, trabajamos con una amplia gama de melamínicos (diferentes colores, texturas y estilos) para que puedas personalizar al máximo tus muebles, integrándolos a cualquier espacio.",
      "En conjunto con nuestra maquinaria de último nivel y experiencia en carpintería, construcción, reformas y muebles sobre medida, este servicio de laminado con ABS se convierte en una garantía de calidad, acabado premium y vida útil prolongada.",
    ],
    process: [],
    benefits: [],
    faq: [],
    testimonials: [],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  "wood-framing": {
    heroTitle: "Wood Framing",
    intro: [
      "El sistema Wood Framing es una de las formas más modernas y sustentables de construir. Basado en una estructura de madera tratada y reforzada, permite crear viviendas, cabañas, ampliaciones o incluso locales comerciales con una eficiencia y confort excepcionales.",
      "Su mayor ventaja está en el aislamiento térmico y acústico, lo que se traduce en espacios más cálidos en invierno y frescos en verano, reduciendo el consumo energético. Además, las obras en Wood Framing son más rápidas, limpias y precisas que las tradicionales, sin perder calidad ni solidez estructural.",
      "Si querés hacer tu casa soñada, una vivienda de verano o una ampliación moderna, el Wood Framing es una alternativa ideal: combina estética, confort y velocidad de ejecución.",
      "En Lerogo trabajamos con materiales certificados y maquinaria de última generación, y contamos con un equipo capacitado específicamente en esta técnica, garantizando resultados duraderos, seguros y visualmente impecables.",
      "Sabemos que en Uruguay todavía no es fácil encontrar empresas que realmente dominen este sistema, por eso te aseguramos experiencia comprobada, precisión en la ejecución y la tranquilidad de dejar tu proyecto en manos de expertos.",
    ],
    process: [],
    benefits: [],
    faq: [],
    testimonials: [],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  "steel-framing": {
    heroTitle: "Steel Framing",
    intro: [
      "El sistema Steel Framing utiliza perfiles de acero galvanizado que forman una estructura liviana pero de alta resistencia y durabilidad. Es una alternativa moderna y eficiente para construir viviendas familiares, casas de playa, oficinas o locales comerciales, con terminaciones de primer nivel y tiempos de obra mucho más cortos que en la construcción tradicional.",
      "El acero ofrece gran estabilidad, precisión y flexibilidad de diseño, permitiendo adaptarse a cualquier estilo arquitectónico. Además, el sistema evita la humedad y reduce los residuos de obra, lo que lo convierte en una opción limpia, sustentable y tecnológicamente avanzada.",
      "Si estás buscando construir tu hogar, tu comercio o tu segunda vivienda con materiales modernos y una estructura firme y duradera, el Steel Framing es la opción perfecta.",
      "En Lerogo contamos con un equipo entrenado y con experiencia real en este tipo de obras, garantizando una ejecución profesional, eficiente y segura. Sabemos que no todas las empresas tienen la formación necesaria para hacerlo bien, por eso nos especializamos en ofrecerte la confianza y el respaldo de una empresa que domina la técnica y cuida cada detalle.",
    ],
    process: [],
    benefits: [],
    faq: [],
    testimonials: [],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
  "locales-comerciales": {
    heroTitle: "Locales Comerciales",
    intro: [
      "Transformamos espacios comerciales en entornos funcionales, estéticos y personalizados.",
      "Nos especializamos en el diseño, construcción y remodelación integral del interior de locales, tiendas y oficinas, ofreciendo soluciones que se adaptan a la identidad de cada marca y al flujo real de trabajo de su equipo.",
      "Contamos con un departamento de diseño, personal con formación en diseño de interiores, que trabajan junto a nuestro equipo técnico para planificar y ejecutar cada detalle: desde estanterías, placares y vestidores, hasta mostradores, áreas de caja, muebles de exhibición y estaciones de trabajo.",
      "Cada proyecto se desarrolla a medida, combinando tecnología de fabricación de primer nivel, materiales de alta calidad y una mirada funcional que prioriza la experiencia del cliente y la eficiencia del espacio.",
      "A lo largo de nuestra trayectoria, grandes marcas y empresas han confiado en nosotros para la creación y remodelación de sus locales comerciales, oficinas y puntos de venta. Nuestra experiencia nos permite ofrecer soluciones innovadoras y específicas para cada rubro, optimizando tanto la estética como el rendimiento del negocio.",
      "En Lerogo, entendemos que cada metro cuadrado cuenta. Por eso, diseñamos espacios que comunican, inspiran y venden.",
    ],
    process: [],
    benefits: [],
    faq: [],
    testimonials: [],
    gallery: [
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
      "/placeholder.svg?height=600&width=800",
    ],
  },
}
