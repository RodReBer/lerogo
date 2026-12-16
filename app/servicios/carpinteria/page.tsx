import { JsonLd } from "@/components/json-ld"
import { ServiceContent } from "@/components/service-content"
import { serviceJsonLd, serviceMetadata } from "@/lib/seo"

export const metadata = serviceMetadata("carpinteria")

export default function CarpinteriaPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("carpinteria")} />
      <ServiceContent slug="carpinteria" />
    </>
  )
}
