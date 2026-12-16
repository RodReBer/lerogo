import { JsonLd } from "@/components/json-ld"
import { ServiceContent } from "@/components/service-content"
import { serviceJsonLd, serviceMetadata } from "@/lib/seo"

export const metadata = serviceMetadata("muebles")

export default function MueblesPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("muebles")} />
      <ServiceContent slug="muebles" />
    </>
  )
}
