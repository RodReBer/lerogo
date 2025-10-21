export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  image: string
  author: string
  authorRole: string
  authorImage: string
  date: string
  tags: string[]
  featured: boolean
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Tendencias en construcción sostenible para 2023",
    slug: "tendencias-construccion-sostenible-2023",
    excerpt:
      "Descubre las últimas innovaciones y prácticas en construcción sostenible que están definiendo el futuro del sector.",
    content:
      "La construcción sostenible ha pasado de ser una tendencia a convertirse en una necesidad imperante en el sector. En 2023, estamos presenciando avances significativos que están redefiniendo la manera en que diseñamos y construimos edificaciones.\n\nUna de las principales tendencias es la implementación de materiales eco-amigables y reciclados. Los materiales tradicionales están siendo reemplazados por alternativas más sostenibles, como el concreto de bajo carbono, la madera certificada y los materiales reciclados. Estos no solo reducen la huella de carbono, sino que también ofrecen excelentes propiedades estructurales y estéticas.\n\nOtra tendencia importante es la integración de sistemas de energía renovable. Los edificios están incorporando paneles solares, turbinas eólicas a pequeña escala y sistemas geotérmicos como parte integral de su diseño. Esto permite reducir significativamente el consumo de energía convencional y, en algunos casos, incluso generar excedentes que pueden ser devueltos a la red.\n\nLa gestión eficiente del agua es otro aspecto fundamental. Sistemas de recolección de agua de lluvia, tratamiento y reutilización de aguas grises, y dispositivos de bajo consumo están siendo implementados para minimizar el desperdicio de este recurso vital.\n\nLa digitalización y automatización también están jugando un papel crucial. El uso de BIM (Building Information Modeling), IoT (Internet of Things) y sistemas de automatización permiten optimizar el diseño, construcción y operación de los edificios, mejorando su eficiencia energética y reduciendo costos a largo plazo.\n\nFinalmente, la certificación de edificios sostenibles, como LEED, BREEAM o WELL, se está convirtiendo en un estándar en el sector. Estas certificaciones no solo validan las prácticas sostenibles implementadas, sino que también añaden valor a las propiedades y mejoran su atractivo en el mercado.\n\nEn nuestra empresa, estamos comprometidos con la implementación de estas tendencias en todos nuestros proyectos, contribuyendo así a un futuro más sostenible para las próximas generaciones.",
    category: "Sostenibilidad",
    image: "/placeholder.svg?height=600&width=1200",
    author: "Carlos Rodríguez",
    authorRole: "Director de Sostenibilidad",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "15 de junio de 2023",
    tags: ["Sostenibilidad", "Innovación", "Tendencias"],
    featured: true,
  },
  {
    id: 2,
    title: "Cómo elegir el mejor contratista para tu proyecto de construcción",
    slug: "como-elegir-mejor-contratista-proyecto-construccion",
    excerpt:
      "Guía completa con los aspectos clave que debes considerar al seleccionar un contratista para tu próximo proyecto.",
    content:
      "Seleccionar el contratista adecuado es quizás la decisión más importante que tomarás en tu proyecto de construcción. Una elección acertada puede significar la diferencia entre un proceso fluido y exitoso, y uno lleno de contratiempos, sobrecostos y frustraciones.\n\nEl primer paso es verificar la experiencia y trayectoria del contratista. ¿Cuánto tiempo lleva en el negocio? ¿Ha realizado proyectos similares al tuyo? Solicita un portafolio de trabajos anteriores y, si es posible, visita algunas de sus obras terminadas para evaluar la calidad de su trabajo.\n\nLas licencias y certificaciones son otro aspecto fundamental. Asegúrate de que el contratista cuenta con todas las licencias requeridas por las autoridades locales y que estas estén vigentes. Además, verifica si posee certificaciones adicionales que demuestren su compromiso con la calidad y la profesionalidad.\n\nLas referencias son una fuente invaluable de información. Habla con clientes anteriores para conocer su experiencia trabajando con el contratista. Pregunta sobre la comunicación, el cumplimiento de plazos y presupuestos, la resolución de problemas y la calidad general del trabajo.\n\nEl aspecto financiero también es crucial. Solicita presupuestos detallados a varios contratistas y compáralos. Recuerda que el precio más bajo no siempre es la mejor opción; a veces, un presupuesto demasiado bajo puede ser indicativo de recortes en calidad o de costos ocultos que aparecerán más adelante.\n\nLa comunicación es otro factor determinante. Desde el primer contacto, evalúa cómo responde el contratista a tus preguntas y solicitudes. ¿Es claro, transparente y accesible? Una buena comunicación es esencial para el éxito del proyecto.\n\nFinalmente, asegúrate de que todo quede por escrito en un contrato detallado. Este debe incluir el alcance del trabajo, los materiales a utilizar, los plazos, el presupuesto, las formas de pago, las garantías y cualquier otro aspecto relevante.\n\nTomarse el tiempo para seleccionar cuidadosamente a tu contratista puede ahorrarte muchos dolores de cabeza en el futuro y garantizar que tu proyecto de construcción sea un éxito.",
    category: "Consejos",
    image: "/placeholder.svg?height=600&width=1200",
    author: "María González",
    authorRole: "Gerente de Proyectos",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "28 de mayo de 2023",
    tags: ["Consejos", "Contratistas", "Proyectos"],
    featured: false,
  },
  {
    id: 3,
    title: "Innovaciones tecnológicas que están revolucionando la construcción",
    slug: "innovaciones-tecnologicas-revolucionando-construccion",
    excerpt:
      "Un vistazo a las tecnologías emergentes que están transformando la industria de la construcción a nivel global.",
    content:
      "La industria de la construcción, tradicionalmente considerada como resistente al cambio, está experimentando una revolución tecnológica sin precedentes. Estas innovaciones no solo están mejorando la eficiencia y productividad, sino que también están redefiniendo completamente los procesos constructivos.\n\nUna de las tecnologías más disruptivas es la impresión 3D a gran escala. Esta tecnología permite construir estructuras completas en cuestión de días, reduciendo significativamente los tiempos de construcción, los costos de mano de obra y el desperdicio de materiales. Empresas pioneras ya han construido viviendas, oficinas e incluso puentes utilizando enormes impresoras 3D.\n\nLos drones se han convertido en herramientas indispensables en los sitios de construcción. Estos dispositivos aéreos no tripulados permiten realizar levantamientos topográficos precisos, inspeccionar estructuras en altura, monitorear el progreso de las obras y mejorar la seguridad en el sitio, todo ello con una fracción del tiempo y costo que requerirían los métodos tradicionales.\n\nLa realidad virtual (VR) y la realidad aumentada (AR) están transformando la manera en que se diseñan y visualizan los proyectos. Estas tecnologías permiten a arquitectos, ingenieros y clientes experimentar los espacios antes de que sean construidos, detectar posibles problemas en etapas tempranas y tomar decisiones más informadas.\n\nLa robótica está automatizando tareas repetitivas y peligrosas. Robots especializados pueden colocar ladrillos, instalar paneles de yeso, realizar trabajos de demolición e incluso construir estructuras metálicas complejas con precisión milimétrica y a velocidades muy superiores a las de los trabajadores humanos.\n\nEl Internet de las Cosas (IoT) está permitiendo la creación de edificios inteligentes que pueden monitorear y optimizar su propio rendimiento. Sensores distribuidos por toda la estructura recopilan datos sobre temperatura, humedad, calidad del aire, consumo energético y ocupación, permitiendo ajustes automáticos para maximizar la eficiencia y el confort.\n\nLa inteligencia artificial y el machine learning están siendo aplicados para analizar grandes volúmenes de datos generados en los proyectos de construcción. Estos análisis permiten predecir y prevenir problemas, optimizar cronogramas y presupuestos, y mejorar la toma de decisiones en todos los niveles.\n\nEstas tecnologías no son futuristas; están siendo implementadas hoy en día por empresas visionarias que entienden que la innovación es clave para mantenerse competitivas en un sector cada vez más exigente y complejo.",
    category: "Tecnología",
    image: "/placeholder.svg?height=600&width=1200",
    author: "Javier Méndez",
    authorRole: "Director de Innovación",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "10 de abril de 2023",
    tags: ["Tecnología", "Innovación", "Futuro"],
    featured: true,
  },
  {
    id: 4,
    title: "Los 5 errores más comunes en proyectos de remodelación",
    slug: "5-errores-comunes-proyectos-remodelacion",
    excerpt:
      "Aprende a evitar los errores que pueden convertir tu proyecto de remodelación en una pesadilla costosa y estresante.",
    content:
      "La remodelación de un espacio puede ser un proceso emocionante, pero también está lleno de potenciales obstáculos. Conocer los errores más comunes puede ayudarte a evitarlos y asegurar que tu proyecto sea un éxito.\n\nEl primer error frecuente es subestimar el presupuesto. Muchos propietarios calculan ajustadamente los costos sin considerar imprevistos. La regla de oro es añadir un 20% adicional al presupuesto inicial para cubrir sorpresas desagradables como problemas estructurales ocultos, materiales adicionales o cambios de último minuto.\n\nOtro error crítico es no obtener los permisos necesarios. Saltarse este paso puede resultar en multas, demoliciones forzadas e incluso problemas legales. Antes de iniciar cualquier trabajo, investiga qué permisos requiere tu proyecto y asegúrate de obtenerlos todos.\n\nLa planificación inadecuada es quizás el error más devastador. Muchos propietarios se apresuran a iniciar las obras sin tener un plan detallado, lo que invariablemente lleva a cambios durante la construcción, retrasos y sobrecostos. Invierte tiempo en planificar cada aspecto del proyecto antes de comenzar.\n\nContratar al profesional equivocado es otro error común. Ya sea por elegir la oferta más baja o por no verificar referencias, muchos propietarios terminan con contratistas que no cumplen con sus expectativas. Investiga a fondo, solicita múltiples presupuestos y habla con clientes anteriores antes de tomar una decisión.\n\nFinalmente, muchos propietarios cometen el error de seguir tendencias pasajeras en lugar de optar por diseños atemporales. Lo que está de moda hoy puede verse obsoleto en pocos años. Considera diseños clásicos que resistirán el paso del tiempo, especialmente para elementos costosos o difíciles de reemplazar.\n\nEvitar estos errores comunes no solo te ahorrará dinero y estrés, sino que también te ayudará a conseguir el resultado que deseas en tu proyecto de remodelación.",
    category: "Consejos",
    image: "/placeholder.svg?height=600&width=1200",
    author: "Ana Martínez",
    authorRole: "Diseñadora de Interiores",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "3 de marzo de 2023",
    tags: ["Consejos", "Remodelación", "Errores"],
    featured: false,
  },
  {
    id: 5,
    title: "El impacto de la arquitectura en el bienestar y la productividad",
    slug: "impacto-arquitectura-bienestar-productividad",
    excerpt:
      "Cómo el diseño de los espacios influye directamente en nuestra salud mental, física y en nuestro rendimiento laboral.",
    content:
      "La arquitectura va mucho más allá de la estética; tiene un profundo impacto en cómo nos sentimos, pensamos y actuamos. Los espacios que habitamos influyen directamente en nuestro bienestar físico y mental, así como en nuestra productividad y creatividad.\n\nLa luz natural es uno de los elementos arquitectónicos con mayor impacto en nuestro bienestar. Los espacios bien iluminados con luz natural no solo reducen el consumo energético, sino que también regulan nuestro ritmo circadiano, mejoran nuestro estado de ánimo y aumentan nuestra productividad. Estudios han demostrado que los trabajadores en oficinas con abundante luz natural experimentan un 40% más de productividad y un 15% menos de absentismo.\n\nLa calidad del aire interior es otro factor crucial. Los edificios con sistemas de ventilación eficientes y materiales de baja emisión de compuestos orgánicos volátiles (COV) contribuyen a reducir problemas respiratorios, alergias y el síndrome del edificio enfermo. La incorporación de elementos naturales como plantas no solo mejora la calidad del aire, sino que también reduce el estrés y aumenta la sensación de bienestar.\n\nEl diseño acústico adecuado es fundamental, especialmente en espacios de trabajo. El ruido excesivo o las distracciones auditivas pueden reducir la productividad hasta en un 66% y aumentar los niveles de estrés. La implementación de materiales absorbentes de sonido, barreras acústicas y zonas designadas para diferentes actividades puede crear un ambiente sonoro óptimo.\n\nLa ergonomía y el diseño espacial también juegan un papel importante. Los espacios que permiten el movimiento, ofrecen variedad de posturas y se adaptan a diferentes necesidades físicas no solo previenen lesiones, sino que también fomentan la interacción social y la colaboración, elementos clave para la innovación y la satisfacción laboral.\n\nLa conexión con la naturaleza, conocida como diseño biofílico, tiene beneficios comprobados. La incorporación de elementos naturales, vistas al exterior, materiales orgánicos y patrones inspirados en la naturaleza puede reducir el estrés, mejorar la función cognitiva y acelerar la recuperación física.\n\nEn nuestra empresa, entendemos la responsabilidad que tenemos como constructores y diseñadores de espacios. Cada proyecto que emprendemos considera cuidadosamente estos factores, buscando crear entornos que no solo sean funcionales y estéticamente agradables, sino que también promuevan el bienestar y la productividad de quienes los habitan.",
    category: "Arquitectura",
    image: "/placeholder.svg?height=600&width=1200",
    author: "Roberto Sánchez",
    authorRole: "Arquitecto Senior",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "18 de febrero de 2023",
    tags: ["Arquitectura", "Bienestar", "Diseño"],
    featured: false,
  },
  {
    id: 6,
    title: "Materiales innovadores que están transformando la construcción",
    slug: "materiales-innovadores-transformando-construccion",
    excerpt:
      "Descubre los nuevos materiales que están revolucionando la industria de la construcción por su sostenibilidad, resistencia y versatilidad.",
    content:
      "La industria de la construcción está experimentando una revolución silenciosa gracias a la aparición de materiales innovadores que prometen transformar la manera en que construimos. Estos nuevos materiales no solo ofrecen mejores propiedades técnicas, sino que también responden a la creciente demanda de soluciones más sostenibles y eficientes.\n\nEl concreto autorreparable es uno de los avances más prometedores. Este material contiene bacterias encapsuladas que, al entrar en contacto con el agua a través de grietas, producen caliza que sella automáticamente las fisuras. Esta innovación podría extender significativamente la vida útil de las estructuras de concreto y reducir los costos de mantenimiento.\n\nLos materiales de cambio de fase (PCM, por sus siglas en inglés) están revolucionando la eficiencia energética en edificios. Estos materiales pueden absorber, almacenar y liberar grandes cantidades de energía durante el proceso de fusión y solidificación. Incorporados en paredes, techos o pisos, ayudan a mantener temperaturas estables, reduciendo la necesidad de calefacción y refrigeración artificial.\n\nLos aerogeles, conocidos como el material sólido más ligero del mundo, están encontrando aplicaciones como aislantes térmicos supereficientes. Con una conductividad térmica extremadamente baja, una capa de aerogel de apenas un centímetro puede proporcionar el mismo aislamiento que varios centímetros de materiales tradicionales, permitiendo paredes más delgadas sin sacrificar el rendimiento térmico.\n\nLos materiales transparentes conductores de electricidad están abriendo nuevas posibilidades para ventanas inteligentes y fachadas generadoras de energía. Estos materiales permiten que la luz pase a través de ellos mientras conducen electricidad, posibilitando ventanas que pueden cambiar de transparentes a opacas o incluso generar energía solar.\n\nLos bioplásticos y biomateriales derivados de recursos renovables como algas, hongos o residuos agrícolas están emergiendo como alternativas sostenibles a los materiales tradicionales. Estos materiales no solo reducen la dependencia de recursos no renovables, sino que también suelen ser biodegradables o compostables al final de su vida útil.\n\nLos materiales con memoria de forma pueden cambiar su configuración en respuesta a estímulos externos como temperatura o corriente eléctrica, y luego volver a su forma original. Estos materiales están encontrando aplicaciones en fachadas adaptativas que responden automáticamente a las condiciones climáticas, optimizando el rendimiento energético del edificio.\n\nEn nuestra empresa, estamos constantemente investigando y evaluando estos materiales innovadores para incorporarlos en nuestros proyectos cuando ofrecen beneficios tangibles. Creemos que la adopción responsable de estas nuevas tecnologías es clave para construir un futuro más sostenible y eficiente.",
    category: "Innovación",
    image: "/placeholder.svg?height=600&width=1200",
    author: "Laura Torres",
    authorRole: "Ingeniera de Materiales",
    authorImage: "/placeholder.svg?height=100&width=100",
    date: "5 de enero de 2023",
    tags: ["Innovación", "Materiales", "Sostenibilidad"],
    featured: false,
  },
]

export const getPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find((post) => post.slug === slug)
}

export const getFeaturedPosts = (): BlogPost[] => {
  return blogPosts.filter((post) => post.featured)
}

export const getCategories = (): string[] => {
  const categories = blogPosts.map((post) => post.category)
  return [...new Set(categories)]
}

export const getPostsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter(
    (post) =>
      post.category.toLowerCase() === category.toLowerCase() ||
      post.tags.some((tag) => tag.toLowerCase() === category.toLowerCase()),
  )
}

export const getRelatedPosts = (currentPost: BlogPost, limit = 3): BlogPost[] => {
  return blogPosts
    .filter((post) => post.category === currentPost.category && post.id !== currentPost.id)
    .slice(0, limit)
}

export const searchPosts = (query: string): BlogPost[] => {
  if (!query) return blogPosts

  const lowercaseQuery = query.toLowerCase()
  return blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(lowercaseQuery) ||
      post.excerpt.toLowerCase().includes(lowercaseQuery) ||
      post.content.toLowerCase().includes(lowercaseQuery) ||
      post.category.toLowerCase().includes(lowercaseQuery),
  )
}

// Añadir esta función después de las otras funciones de exportación

export const getRecentPosts = (currentPostId: number, limit = 2): BlogPost[] => {
  // Ordenar los posts por fecha (asumiendo que el formato de fecha es "DD de mes de YYYY")
  // y filtrar el post actual
  return blogPosts
    .filter((post) => post.id !== currentPostId)
    .sort((a, b) => {
      // Convertir las fechas a objetos Date para comparar
      const dateA = new Date(a.date.split(" de ").reverse().join(" "))
      const dateB = new Date(b.date.split(" de ").reverse().join(" "))
      return dateB.getTime() - dateA.getTime() // Orden descendente (más reciente primero)
    })
    .slice(0, limit)
}
