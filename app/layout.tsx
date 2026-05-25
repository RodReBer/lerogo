import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { BudgetModalProvider } from "@/contexts/budget-modal-context"
import { QueryProvider } from "@/providers/query-provider"

export const metadata: Metadata = {
  metadataBase: new URL("https://lerogosrl.com"),
  title: {
    default: "Lerogo SRL | Carpintería y construcción en Montevideo",
    template: "%s | Lerogo SRL",
  },
  description:
    "Carpintería, construcción, muebles a medida, placares, cortes, laminado ABS, Steel Framing y Wood Framing en Montevideo.",
  applicationName: "Lerogo SRL",
  generator: "Rodrigo Rey",
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Lerogo SRL | Carpintería y construcción",
    description:
      "Más de 30 años de oficio en carpintería, construcción y soluciones a medida para hogares, obras y locales comerciales.",
    url: "https://lerogosrl.com",
    siteName: "Lerogo SRL",
    locale: "es_UY",
    type: "website",
    images: [{ url: "/hero.avif", width: 1536, height: 1024, alt: "Trabajo de Lerogo SRL" }],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body>
        <QueryProvider>
          <BudgetModalProvider>{children}</BudgetModalProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
