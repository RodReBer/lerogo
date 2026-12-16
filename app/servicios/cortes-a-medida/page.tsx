import { JsonLd } from "@/components/json-ld"
import { ServiceContent } from "@/components/service-content"
import { serviceJsonLd, serviceMetadata } from "@/lib/seo"

export const metadata = serviceMetadata("cortes-a-medida")

export default function CortesAMedidaPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("cortes-a-medida")} />
      <ServiceContent slug="cortes-a-medida" />
    </>
  )
}
