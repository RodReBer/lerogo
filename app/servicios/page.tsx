import { JsonLd } from "@/components/json-ld"
import ServicesPage from "@/components/services-page"
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Servicios de carpintería y construcción en Montevideo",
  description:
    "Todos los servicios de Lerogo SRL en Montevideo: carpintería, muebles y placares a medida, cortes de placas, laminado ABS, Steel Framing, Wood Framing, construcción y locales comerciales.",
  path: "/servicios",
})

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Servicios", path: "/servicios" }])} />
      <ServicesPage />
    </>
  )
}
