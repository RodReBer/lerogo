import type { Metadata } from "next"
import { ServiceContent } from "@/components/service-content"

export const metadata: Metadata = {
  title: "Cortes a Medida | Servicios",
  description: "Servicio de cortes a medida para proyectos de carpintería y construcción.",
}

export default function CortesAMedidaPage() {
  return <ServiceContent slug="cortes-a-medida" />
}
