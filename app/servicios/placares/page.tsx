import { JsonLd } from "@/components/json-ld"
import { ServiceContent } from "@/components/service-content"
import { serviceJsonLd, serviceMetadata } from "@/lib/seo"

export const metadata = serviceMetadata("placares")

export default function PlacaresPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("placares")} />
      <ServiceContent slug="placares" />
    </>
  )
}
