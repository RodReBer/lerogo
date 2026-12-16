import { JsonLd } from "@/components/json-ld"
import { ServiceContent } from "@/components/service-content"
import { serviceJsonLd, serviceMetadata } from "@/lib/seo"

export const metadata = serviceMetadata("steel-framing")

export default function SteelFramingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("steel-framing")} />
      <ServiceContent slug="steel-framing" />
    </>
  )
}
