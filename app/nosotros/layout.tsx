import type React from "react"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Sobre Lerogo: carpintería y obra desde 1994",
  description:
    "Lerogo SRL trabaja en carpintería y construcción en Montevideo desde 1994. Escuchar, medir, proponer y ejecutar: así encaramos cada mueble, reforma o local comercial.",
  path: "/nosotros",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
