import type React from "react"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Proyectos de carpintería y construcción",
  description:
    "Galería de trabajos de Lerogo SRL en Montevideo: cocinas, placares, muebles a medida, locales comerciales, reformas y obras en Steel y Wood Framing.",
  path: "/proyectos",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
