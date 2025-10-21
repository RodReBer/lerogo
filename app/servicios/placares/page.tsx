import type { Metadata } from "next"
import { ServiceContent } from "@/components/service-content"

export const metadata: Metadata = {
  title: "Placares | Servicios",
  description: "Diseño e instalación de placares a medida para optimizar el espacio en tu hogar.",
}

export default function PlacaresPage() {
  return <ServiceContent slug="placares" />
}
