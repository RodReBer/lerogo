import type React from "react"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Guías, casos y notas propias del equipo de Lerogo SRL.",
  path: "/blog",
  noindex: true,
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
