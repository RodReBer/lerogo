import type { Metadata } from "next"

import { serviceContentBySlug } from "@/data/service-content"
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
    "Empresa de carpintería y construcción en Montevideo, Uruguay, desde 1994. Muebles y placares a medida, cortes de placas, laminado con cantos ABS, construcción en seco con Steel Framing y Wood Framing, reformas y locales comerciales.",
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
export const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  carpinteria: {
    title: "Carpintería a medida en Montevideo",
    description:
      "Carpintería a medida en Montevideo con más de 30 años de oficio: cocinas, baños, vestidores, mostradores y muebles fabricados en taller propio e instalados por nuestro equipo.",
  },
  construccion: {
    title: "Construcción, reformas y ampliaciones en Montevideo",
    description:
      "Construcción residencial y comercial en Montevideo: reformas, ampliaciones y terminaciones con coordinación entre taller y obra. Pedí presupuesto a Lerogo SRL.",
  },
  muebles: {
    title: "Muebles a medida en Montevideo: cocina, baño y oficina",
    description:
      "Diseño y fabricación de muebles a medida en Montevideo: muebles de cocina, baño, oficina y hogar hechos en taller propio con maquinaria de precisión.",
  },
  placares: {
    title: "Placares y vestidores a medida en Montevideo",
    description:
      "Placares y vestidores a medida en Montevideo: diseño, fabricación e instalación con interiores organizados y la terminación que elijas.",
  },
  "cortes-a-medida": {
    title: "Cortes de placas a medida en Montevideo",
    description:
      "Cortes a medida de placas de melamina, MDF y madera en Montevideo, con precisión de taller y asesoramiento técnico. Ideal para carpinteros y particulares.",
  },
  "laminado-abs": {
    title: "Laminado y pegado de cantos ABS en Montevideo",
    description:
      "Servicio de laminado y pegado de cantos ABS en Montevideo para muebles más resistentes a la humedad y al uso diario, con variedad de colores y texturas.",
  },
  "wood-framing": {
    title: "Wood Framing en Uruguay: viviendas y ampliaciones",
    description:
      "Construcción en Wood Framing en Montevideo y Uruguay: viviendas, cabañas y ampliaciones con estructura de madera tratada, buen aislamiento y obra rápida y limpia.",
  },
  "steel-framing": {
    title: "Steel Framing en Montevideo: construcción en seco",
    description:
      "Construcción en seco con Steel Framing en Montevideo para viviendas, ampliaciones y locales: obra más rápida, buen aislamiento térmico y acústico.",
  },
  "locales-comerciales": {
    title: "Armado de locales comerciales en Montevideo",
    description:
      "Diseño, construcción y equipamiento de locales comerciales en Montevideo: obra, mostradores, mobiliario a medida e instalaciones en una sola coordinación.",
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
      areaServed: [
        { "@type": "City", name: "Montevideo" },
        { "@type": "AdministrativeArea", name: "Canelones" },
        { "@type": "Country", name: "Uruguay" },
      ],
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
  const content = serviceContentBySlug[slug]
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

  if (content?.faq?.length) {
    data.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faq.map(item => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    })
  }

  return data
}
