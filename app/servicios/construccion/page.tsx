import type { Metadata } from "next"
import { ServiceContent } from "@/components/service-content"

export const metadata: Metadata = {
  title: "Construcción | Servicios",
  description: "Servicios de construcción para proyectos residenciales y comerciales con atención al detalle.",
}

export default function ConstruccionPage() {
  return <ServiceContent slug="construccion" />
}
