import type { MetadataRoute } from "next"
import { services } from "@/data/services"
import { absoluteUrl } from "@/lib/seo"

export const dynamic = "force-static"

// URLs con barra final (trailingSlash: true): así coinciden con la URL canónica y no pasan por una redirección 301.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const staticRoutes: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/servicios", priority: 0.9 },
    { path: "/proyectos", priority: 0.8 },
    { path: "/nosotros", priority: 0.6 },
    { path: "/contacto", priority: 0.7 },
    { path: "/trabaja-con-nosotros", priority: 0.3 },
  ]

  return [
    ...staticRoutes.map(route => ({
      url: absoluteUrl(route.path),
      lastModified,
      priority: route.priority,
    })),
    ...services.map(service => ({
      url: absoluteUrl(`/servicios/${service.slug}`),
      lastModified,
      priority: 0.8,
      images: [absoluteUrl(service.image).replace(/\/$/, "")],
    })),
  ]
}
