import { JsonLd } from "@/components/json-ld"
import { ServiceContent } from "@/components/service-content"
import { serviceJsonLd, serviceMetadata } from "@/lib/seo"

export const metadata = serviceMetadata("wood-framing")

export default function WoodFramingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("wood-framing")} />
      <ServiceContent slug="wood-framing" />
    </>
  )
}
