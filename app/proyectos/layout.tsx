import type React from "react"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Proyectos de carpintería y construcción",
  description:
    "Galería de trabajos realizados por Lerogo SRL en carpintería, muebles a medida y construcción en Montevideo.",
  path: "/proyectos",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
