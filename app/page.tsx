import HomePage from "@/components/home-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  title: "Lerogo SRL | Carpintería y construcción en Montevideo",
  absoluteTitle: true,
  description:
    "Lerogo SRL: carpintería y construcción en Montevideo desde 1994. Muebles y placares a medida, cortes, laminado con ABS, Steel Framing, Wood Framing y locales comerciales.",
  path: "/",
})

export default function Page() {
  return <HomePage />
}
