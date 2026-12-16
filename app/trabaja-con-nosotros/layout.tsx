import type React from "react"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Trabajá con nosotros",
  description:
    "Sumate al equipo de Lerogo SRL en Montevideo: buscamos carpinteros, oficiales de obra y personal para taller e instalación.",
  path: "/trabaja-con-nosotros",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
