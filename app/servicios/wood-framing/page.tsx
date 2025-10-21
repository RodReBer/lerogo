import type { Metadata } from "next"
import { ServiceContent } from "@/components/service-content"

export const metadata: Metadata = {
  title: "Wood Framing | Servicios",
  description:
    "Construcción con sistema Wood Framing para proyectos sustentables, eficientes y con excelente aislamiento térmico.",
}

export default function WoodFramingPage() {
  return <ServiceContent slug="wood-framing" />
}
