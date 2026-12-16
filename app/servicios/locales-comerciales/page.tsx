import { JsonLd } from "@/components/json-ld"
import { ServiceContent } from "@/components/service-content"
import { serviceJsonLd, serviceMetadata } from "@/lib/seo"

export const metadata = serviceMetadata("locales-comerciales")

export default function LocalesComercialesPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("locales-comerciales")} />
      <ServiceContent slug="locales-comerciales" />
    </>
  )
}
