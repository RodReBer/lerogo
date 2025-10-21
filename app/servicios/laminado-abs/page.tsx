import type { Metadata } from "next"
import { ServiceContent } from "@/components/service-content"

export const metadata: Metadata = {
  title: "Laminado con ABS | Servicios",
  description: "Servicio de laminado con ABS para acabados de alta calidad en muebles y superficies.",
}

export default function LaminadoAbsPage() {
  return <ServiceContent slug="laminado-abs" />
}
