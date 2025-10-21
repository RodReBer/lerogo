import type { Metadata } from "next"
import { ServiceContent } from "@/components/service-content"

export const metadata: Metadata = {
  title: "Muebles | Servicios",
  description: "Diseño y fabricación de muebles a medida para hogares y negocios.",
}

export default function MueblesPage() {
  return <ServiceContent slug="muebles" />
}
