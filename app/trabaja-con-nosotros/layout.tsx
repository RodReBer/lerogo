import type React from "react"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Trabajá con nosotros",
  description:
    "Sumate al equipo de Lerogo SRL en Montevideo. Recibimos postulaciones para carpintería, obra, arquitectura y administración.",
  path: "/trabaja-con-nosotros",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
