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
      "/services/carpinteria.avif",
      "/services/carpinteria-2.avif",
      "/services/carpinteria-3.avif",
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
      "/services/construccion.avif",
      "/services/construccion-2.avif",
      "/services/construccion-3.avif",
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
      "/services/muebles.avif",
      "/services/muebles-2.avif",
      "/services/muebles-3.avif",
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
      "/services/placares.avif",
      "/services/placares-2.avif",
      "/services/placares-3.avif",
    ],
  },
  "cortes-a-medida": {
    heroTitle: "Cortes a medida",
    intro: [
      "En Lerogo realizamos cortes a medida para todo tipo de proyectos, garantizando exactitud, prolijidad y terminaciones de calidad profesional. Nuestro servicio permite optimizar materiales, reducir desperdicios y asegurar un ajuste perfecto según las necesidades de cada cliente.",
      "Contamos con maquinaria de alta precisión y un equipo especializado que supervisa cada etapa del proceso, asegurando que cada pieza se adapte exactamente al diseño y las dimensiones requeridas.",
      "Tanto para muebles, revestimientos o estructuras personalizadas, nuestros cortes a medida son la base para lograr un resultado final impecable y duradero.",
    ],
    process: [
      { title: "Recepción del pedido", description: "Recibimos tus medidas y especificaciones, ya sea por plano, lista o en persona.", icon: "users" },
      { title: "Verificación técnica", description: "Nuestro equipo revisa las medidas y materiales para garantizar precisión.", icon: "lightbulb" },
      { title: "Corte con CNC", description: "Ejecutamos los cortes con maquinaria CNC de última generación.", icon: "tool" },
      { title: "Control y entrega", description: "Verificamos cada pieza antes de la entrega para asegurar la calidad.", icon: "mapPin" },
    ],
    benefits: [
      "Precisión milimétrica en cada corte",
      "Maquinaria CNC de última generación",
      "Optimización de materiales para reducir desperdicios",
      "Amplia variedad de materiales disponibles",
      "Entrega rápida y eficiente",
    ],
    faq: [
      { question: "¿Qué materiales pueden cortar?", answer: "Cortamos MDF, melamina, contrachapado, fibrofácil, aglomerado, maderas macizas y otros tableros. Consultanos por materiales específicos." },
      { question: "¿Cuál es el tamaño máximo de corte?", answer: "Nuestra maquinaria permite cortar tableros de hasta 2.80m x 1.80m. Para piezas más grandes, podemos trabajar con ensambles." },
      { question: "¿Hacen envíos a todo el país?", answer: "Sí, realizamos envíos a todo Uruguay. El costo varía según la ubicación y el volumen del pedido." },
      { question: "¿Puedo llevar mi propio material?", answer: "Por supuesto. Podés traer tu material y nosotros realizamos los cortes según tus especificaciones." },
    ],
    testimonials: [
      { name: "Fernando López", position: "Carpintero independiente", comment: "La precisión de los cortes es impecable. Me ahorra tiempo y garantiza un acabado profesional en mis trabajos.", rating: 5 },
    ],
    gallery: [
      "/services/cortes-a-medida.avif",
      "/services/cortes-a-medida-2.avif",
      "/services/cortes-a-medida-3.avif",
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
    process: [
      { title: "Selección del material", description: "Elegimos el color y textura del ABS que mejor combine con tu proyecto.", icon: "lightbulb" },
      { title: "Preparación de cantos", description: "Preparamos los bordes del tablero para una adhesión perfecta.", icon: "tool" },
      { title: "Aplicación del ABS", description: "Aplicamos el laminado con maquinaria especializada de alta precisión.", icon: "users" },
      { title: "Acabado final", description: "Pulimos y verificamos cada borde para un acabado impecable.", icon: "mapPin" },
    ],
    benefits: [
      "Bordes perfectamente sellados y protegidos",
      "Mayor resistencia a golpes y humedad",
      "Amplia gama de colores y texturas disponibles",
      "Acabado profesional y duradero",
      "Ideal para cocinas, baños y muebles de uso intensivo",
    ],
    faq: [
      { question: "¿Qué es el ABS y por qué es mejor que el PVC?", answer: "El ABS (Acrilonitrilo Butadieno Estireno) es un material más ecológico que el PVC, no contiene cloro ni formaldehído, es más resistente a los impactos y ofrece mejor adhesión." },
      { question: "¿Qué espesores de ABS manejan?", answer: "Trabajamos con cantos de 0.4mm, 1mm y 2mm, dependiendo de la aplicación y el acabado deseado." },
      { question: "¿Puedo combinar diferentes colores de ABS?", answer: "Sí, podemos aplicar diferentes colores de ABS en el mismo mueble para crear contrastes o combinaciones especiales." },
      { question: "¿Cuánto tiempo dura el laminado ABS?", answer: "Con el uso normal, el laminado ABS tiene una vida útil de 15-20 años o más, manteniendo su apariencia y protección." },
    ],
    testimonials: [
      { name: "Patricia Mendez", position: "Diseñadora de cocinas", comment: "El acabado con ABS que hacen es superior a cualquier otro que haya visto. Los cantos quedan perfectos.", rating: 5 },
    ],
    gallery: [
      "/services/laminado-abs.avif",
      "/services/laminado-abs-2.avif",
      "/services/laminado-abs-3.avif",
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
    process: [
      { title: "Diseño estructural", description: "Desarrollamos los planos estructurales optimizados para wood framing.", icon: "lightbulb" },
      { title: "Preparación de materiales", description: "Tratamos y cortamos la madera con precisión en nuestro taller.", icon: "tool" },
      { title: "Montaje de estructura", description: "Ensamblamos la estructura en el sitio de manera rápida y eficiente.", icon: "users" },
      { title: "Cerramientos y acabados", description: "Completamos con aislaciones, revestimientos y terminaciones.", icon: "mapPin" },
    ],
    benefits: [
      "Excelente aislamiento térmico y acústico",
      "Construcción un 40% más rápida que la tradicional",
      "Material renovable y sustentable",
      "Menor peso estructural sobre cimientos",
      "Flexibilidad en diseños arquitectónicos",
    ],
    faq: [
      { question: "¿Es resistente el wood framing a la humedad?", answer: "Sí, utilizamos madera tratada con productos que la protegen de la humedad, hongos e insectos. Además, el sistema incluye barreras de vapor e impermeabilización adecuadas." },
      { question: "¿Cuánto dura una construcción en wood framing?", answer: "Con el mantenimiento adecuado, una construcción en wood framing puede durar más de 100 años. Muchas casas de este sistema en Estados Unidos y Europa tienen más de 150 años." },
      { question: "¿Es más económico que la construcción tradicional?", answer: "Generalmente es similar o ligeramente menor en costo, pero el ahorro en tiempo de construcción y en consumo energético a largo plazo lo hace muy competitivo." },
      { question: "¿Resiste bien los vientos fuertes?", answer: "Sí, el wood framing tiene excelente resistencia a vientos y sismos debido a la flexibilidad de la madera y las uniones entre elementos." },
    ],
    testimonials: [
      { name: "Martín Acosta", position: "Propietario de cabaña", comment: "Mi cabaña en wood framing es increíblemente cálida en invierno. La construcción fue rapidísima y el resultado superó todas mis expectativas.", rating: 5 },
    ],
    gallery: [
      "/services/wood-framing.avif",
      "/services/wood-framing-2.avif",
      "/services/wood-framing-3.avif",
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
    process: [
      { title: "Ingeniería estructural", description: "Calculamos y diseñamos la estructura de acero según el proyecto.", icon: "lightbulb" },
      { title: "Fabricación de perfiles", description: "Cortamos y preparamos los perfiles de acero en nuestro taller.", icon: "tool" },
      { title: "Montaje estructural", description: "Ensamblamos la estructura de acero en el sitio de construcción.", icon: "users" },
      { title: "Cerramientos y terminaciones", description: "Instalamos aislaciones, placas y acabados finales.", icon: "mapPin" },
    ],
    benefits: [
      "Estructura 100% reciclable y sustentable",
      "Resistencia superior a termitas y humedad",
      "Construcción seca sin tiempos de fraguado",
      "Excelente comportamiento antisísmico",
      "Precisión dimensional milimétrica",
    ],
    faq: [
      { question: "¿El acero no se oxida con el tiempo?", answer: "No, utilizamos acero galvanizado que tiene un recubrimiento de zinc que lo protege de la oxidación por décadas. Es el mismo material usado en torres de comunicación y estructuras expuestas." },
      { question: "¿Conduce la electricidad y es peligroso?", answer: "La estructura está correctamente puesta a tierra según normativa. Además, los revestimientos interiores (placas de yeso) actúan como aislantes, haciendo la instalación completamente segura." },
      { question: "¿Es más caro que la construcción tradicional?", answer: "El costo es similar, pero el ahorro en tiempo (hasta 50% menos) y la eficiencia energética a largo plazo compensan ampliamente la inversión." },
      { question: "¿Se puede hacer cualquier diseño arquitectónico?", answer: "Sí, el steel framing es muy versátil y permite diseños contemporáneos, tradicionales o cualquier estilo arquitectónico que imagines." },
    ],
    testimonials: [
      { name: "Carolina Viera", position: "Propietaria de vivienda", comment: "Nuestra casa en steel framing se construyó en tiempo récord y la calidad es impresionante. El ahorro en calefacción es notable.", rating: 5 },
    ],
    gallery: [
      "/services/steel-framing.avif",
      "/services/steel-framing-2.avif",
      "/services/steel-framing-3.avif",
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
    process: [
      { title: "Análisis del negocio", description: "Estudiamos tu marca, cliente objetivo y necesidades operativas.", icon: "users" },
      { title: "Diseño de interiores", description: "Creamos propuestas visuales y planos detallados del espacio.", icon: "lightbulb" },
      { title: "Fabricación e instalación", description: "Producimos e instalamos todo el mobiliario y acabados.", icon: "tool" },
      { title: "Entrega llave en mano", description: "Te entregamos el local listo para operar, sin preocupaciones.", icon: "mapPin" },
    ],
    benefits: [
      "Diseño alineado con la identidad de tu marca",
      "Optimización del flujo de clientes y ventas",
      "Mobiliario comercial de alta durabilidad",
      "Cumplimiento de normativas y habilitaciones",
      "Proyectos entregados en tiempo y forma",
    ],
    faq: [
      { question: "¿Trabajan con locales en funcionamiento?", answer: "Sí, podemos realizar remodelaciones por etapas o en horarios nocturnos para minimizar el impacto en tu operación comercial." },
      { question: "¿Hacen el diseño de la identidad visual del local?", answer: "Trabajamos en conjunto con tu equipo de branding o podemos recomendarte diseñadores gráficos de confianza para crear una propuesta integral." },
      { question: "¿Cuánto tiempo toma remodelar un local comercial?", answer: "Depende del tamaño y complejidad, pero un local mediano puede completarse en 4-8 semanas. Siempre proporcionamos un cronograma detallado." },
      { question: "¿Manejan permisos y habilitaciones?", answer: "Sí, gestionamos todos los permisos necesarios ante la intendencia y otras autoridades para que tu local cumpla con todas las normativas." },
    ],
    testimonials: [
      { name: "Ricardo Alonzo", position: "Dueño de tienda de ropa", comment: "Transformaron completamente mi local. Las ventas aumentaron un 30% desde la remodelación. El diseño es moderno y funcional.", rating: 5 },
    ],
    gallery: [
      "/services/locales-comerciales.avif",
      "/services/locales-comerciales-2.avif",
      "/services/locales-comerciales-3.avif",
    ],
  },
}
