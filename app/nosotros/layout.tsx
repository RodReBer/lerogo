import type React from "react"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Sobre Lerogo: taller de carpintería y obra desde 1994",
  description:
    "Lerogo SRL es una empresa uruguaya de carpintería y construcción fundada en 1994 en Montevideo. Taller propio, maquinaria de precisión y equipo de obra.",
  path: "/nosotros",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
