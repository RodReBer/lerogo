import { JsonLd } from "@/components/json-ld"
import { ServiceContent } from "@/components/service-content"
import { serviceJsonLd, serviceMetadata } from "@/lib/seo"

export const metadata = serviceMetadata("laminado-abs")

export default function LaminadoAbsPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("laminado-abs")} />
      <ServiceContent slug="laminado-abs" />
    </>
  )
}
