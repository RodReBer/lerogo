import type React from "react"

import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Administración",
  description:
    "Panel interno.",
  path: "/admin/proyectos",
  noindex: true,
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
