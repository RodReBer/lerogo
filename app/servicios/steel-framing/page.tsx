import type { Metadata } from "next"
import { ServiceContent } from "@/components/service-content"

export const metadata: Metadata = {
  title: "Steel Framing | Servicios",
  description:
    "Construcción con sistema Steel Framing para proyectos residenciales y comerciales, ofreciendo mayor rapidez y eficiencia.",
}

export default function SteelFramingPage() {
  return <ServiceContent slug="steel-framing" />
}
