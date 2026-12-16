import type React from "react"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Guías y notas técnicas de Lerogo SRL sobre carpintería, muebles a medida y construcción en seco.",
  path: "/blog",
  noindex: true,
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
