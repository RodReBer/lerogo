import type { Metadata } from "next"

import { getServiceBySlug, services } from "@/data/services"

// Datos del negocio en un solo lugar: los usan los metadatos, el JSON-LD, el sitemap y llms.txt.
export const SITE_URL = "https://lerogosrl.com"
export const SITE_NAME = "Lerogo SRL"
export const GA_MEASUREMENT_ID = "G-M9DWSZ85F0"
export const OG_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: "Lerogo SRL, carpintería y construcción en Montevideo" }

export const BUSINESS = {
  name: SITE_NAME,
  legalName: "Lerogo SRL",
  description:
    "Empresa de carpintería y construcción en Montevideo, Uruguay, desde 1994. Carpintería y muebles a medida, placares, cortes a medida, laminado con ABS, Steel Framing, Wood Framing y locales comerciales.",
  foundingDate: "1994",
  telephone: "+598 95 741 610",
  email: "administracion@lerogosrl.com",
  whatsapp: "https://wa.me/59895741610",
  instagram: "https://www.instagram.com/lerogosrl",
  address: {
    streetAddress: "Vigía 5194, esquina Carlos A. López",
    addressLocality: "Montevideo",
    addressRegion: "Montevideo",
    addressCountry: "UY",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Vig%C3%ADa%205194%20Montevideo",
}

// Títulos y descripciones pensados para búsquedas locales ("<servicio> en Montevideo").
// Títulos y descripciones para búsquedas locales ("<servicio> en Montevideo").
// Todo sale de los textos que ya están en el sitio (data/services.ts y data/service-content.ts): no agregar datos sin confirmar.
export const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  carpinteria: {
    title: "Carpintería a medida en Montevideo",
    description:
      "Carpintería a medida en Montevideo: cocinas, baños, vestidores, mostradores, bares y desayunadores. Maquinaria de primer nivel y más de tres décadas de trayectoria.",
  },
  construccion: {
    title: "Construcción y ampliaciones en Montevideo",
    description:
      "Construcción residencial y comercial en Montevideo con Wood Framing y Steel Framing: remodelaciones y ampliaciones con obras más rápidas, limpias y eficientes.",
  },
  muebles: {
    title: "Muebles a medida en Montevideo",
    description:
      "Muebles a medida en Montevideo: cocinas, baños, vestidores, racks, escritorios y muebles comerciales, con asesoramiento de diseño y maquinaria de primer nivel.",
  },
  placares: {
    title: "Placares y vestidores a medida en Montevideo",
    description:
      "Placares y vestidores a medida en Montevideo: puertas corredizas o batientes, interiores configurables, cajones y estanterías ajustables. Diseño, fabricación e instalación.",
  },
  "cortes-a-medida": {
    title: "Cortes a medida en Montevideo",
    description:
      "Cortes a medida en Montevideo para muebles, revestimientos y estructuras, con maquinaria de alta precisión para optimizar materiales y reducir desperdicios.",
  },
  "laminado-abs": {
    title: "Laminado con ABS en Montevideo",
    description:
      "Laminado con ABS sobre placas melamínicas en Montevideo: bordes prolijos y sellados, más resistencia al desgaste y la humedad, en variedad de colores y texturas.",
  },
  "wood-framing": {
    title: "Wood Framing en Montevideo: viviendas y ampliaciones",
    description:
      "Construcción en Wood Framing: viviendas, cabañas, ampliaciones y locales con estructura de madera tratada, buen aislamiento térmico y acústico y obras más rápidas y limpias.",
  },
  "steel-framing": {
    title: "Steel Framing en Montevideo",
    description:
      "Construcción con Steel Framing en Montevideo: perfiles de acero galvanizado para viviendas, casas de playa, oficinas y locales, con tiempos de obra más cortos.",
  },
  "locales-comerciales": {
    title: "Locales comerciales a medida en Montevideo",
    description:
      "Diseño, construcción y remodelación de locales, tiendas y oficinas en Montevideo: mostradores, áreas de caja, muebles de exhibición y estaciones de trabajo a medida.",
  },
}

export function absoluteUrl(path = "/") {
  if (path === "/" || path === "") return `${SITE_URL}/`
  const withSlash = path.endsWith("/") ? path : `${path}/`
  return `${SITE_URL}${withSlash.startsWith("/") ? "" : "/"}${withSlash}`
}

interface PageMetadataInput {
  title: string
  description: string
  path: string
  noindex?: boolean
  /** Título completo tal cual (sin agregar " | Lerogo SRL"), para la home. */
  absoluteTitle?: boolean
}

export function pageMetadata({ title, description, path, noindex, absoluteTitle }: PageMetadataInput): Metadata {
  const url = absoluteUrl(path)
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "es_UY",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

export function serviceMetadata(slug: string): Metadata {
  const service = getServiceBySlug(slug)
  const seo = SERVICE_SEO[slug]
  return pageMetadata({
    title: seo?.title ?? service?.title ?? "Servicios",
    description: seo?.description ?? service?.description ?? BUSINESS.description,
    path: `/servicios/${slug}`,
  })
}

// ---------- JSON-LD ----------

const BUSINESS_ID = `${SITE_URL}/#negocio`

export function organizationJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
      "@id": BUSINESS_ID,
      name: BUSINESS.name,
      legalName: BUSINESS.legalName,
      description: BUSINESS.description,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-icon.png`,
      image: `${SITE_URL}${OG_IMAGE.url}`,
      foundingDate: BUSINESS.foundingDate,
      telephone: BUSINESS.telephone,
      email: BUSINESS.email,
      address: { "@type": "PostalAddress", ...BUSINESS.address },
      hasMap: BUSINESS.mapsUrl,
      // Horario publicado en /contacto
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
      ],
      areaServed: { "@type": "City", name: "Montevideo" },
      sameAs: [BUSINESS.instagram],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: BUSINESS.telephone,
        email: BUSINESS.email,
        contactType: "customer service",
        availableLanguage: "es",
        areaServed: "UY",
      },
      knowsAbout: services.map(service => service.title),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de carpintería y construcción",
        itemListElement: services.map(service => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: SERVICE_SEO[service.slug]?.title ?? service.title,
            url: absoluteUrl(`/servicios/${service.slug}`),
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#web`,
      url: `${SITE_URL}/`,
      name: BUSINESS.name,
      inLanguage: "es-UY",
      publisher: { "@id": BUSINESS_ID },
    },
  ]
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function serviceJsonLd(slug: string) {
  const service = getServiceBySlug(slug)
  if (!service) return []
  const seo = SERVICE_SEO[slug]
  const url = absoluteUrl(`/servicios/${slug}`)

  const data: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#servicio`,
      name: seo?.title ?? service.title,
      serviceType: service.title,
      description: seo?.description ?? service.description,
      url,
      image: `${SITE_URL}${service.image}`,
      provider: { "@id": BUSINESS_ID },
      areaServed: { "@type": "City", name: "Montevideo" },
    },
    breadcrumbJsonLd([
      { name: "Inicio", path: "/" },
      { name: "Servicios", path: "/servicios" },
      { name: service.title, path: `/servicios/${slug}` },
    ]),
  ]

  // FAQPage queda afuera hasta que Lerogo confirme las respuestas (garantía, plazos, materiales).
  return data
}
