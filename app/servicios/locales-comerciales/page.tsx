import type { Metadata } from "next"
import { ServiceContent } from "@/components/service-content"

export const metadata: Metadata = {
  title: "Locales Comerciales | Servicios",
  description:
    "Diseño y construcción de locales comerciales a nuevo, adaptados a las necesidades específicas de cada negocio.",
}

export default function LocalesComercialesPage() {
  return <ServiceContent slug="locales-comerciales" />
}
