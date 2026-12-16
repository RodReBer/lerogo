import type React from "react"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Contacto y presupuestos",
  description:
    "Pedí presupuesto a Lerogo SRL: WhatsApp +598 95 741 610, administracion@lerogosrl.com. Taller y oficina en Vigía 5194, esquina Carlos A. López, Montevideo.",
  path: "/contacto",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
