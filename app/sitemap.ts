import type { MetadataRoute } from "next"
import { services } from "@/data/services"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://lerogosrl.com"
  const staticRoutes = ["", "/servicios", "/proyectos", "/nosotros", "/contacto", "/trabaja-con-nosotros"]

  return [
    ...staticRoutes.map(route => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })),
    ...services.map(service => ({
      url: `${baseUrl}/servicios/${service.slug}`,
      lastModified: new Date(),
    })),
  ]
}
