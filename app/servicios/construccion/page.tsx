import { JsonLd } from "@/components/json-ld"
import { ServiceContent } from "@/components/service-content"
import { serviceJsonLd, serviceMetadata } from "@/lib/seo"

export const metadata = serviceMetadata("construccion")

export default function ConstruccionPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("construccion")} />
      <ServiceContent slug="construccion" />
    </>
  )
}
