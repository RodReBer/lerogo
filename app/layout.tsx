import type React from "react"
import type { Metadata, Viewport } from "next"
import Script from "next/script"
import "./globals.css"
import { BudgetModalProvider } from "@/contexts/budget-modal-context"
import { QueryProvider } from "@/providers/query-provider"
import { JsonLd } from "@/components/json-ld"
import { BUSINESS, GA_MEASUREMENT_ID, OG_IMAGE, SITE_NAME, SITE_URL, organizationJsonLd } from "@/lib/seo"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lerogo SRL | Carpintería y construcción en Montevideo",
    template: "%s | Lerogo SRL",
  },
  description: BUSINESS.description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: `${SITE_URL}/` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Carpintería y construcción",
  formatDetection: { telephone: true, email: true, address: true },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Lerogo SRL | Carpintería y construcción en Montevideo",
    description:
      "Más de 30 años de oficio en carpintería, construcción y soluciones a medida para hogares, obras y locales comerciales en Montevideo.",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    locale: "es_UY",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Google Search Console se verifica con el archivo public/googlee3873b7bef9f3efd.html.
  // Bing Webmaster Tools se verifica con esta meta (msvalidate.01).
  verification: {
    ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : {}),
    other: { "msvalidate.01": "E5F3E28159DD97B13CACF4DE52EE4B64" },
  },
}

export const viewport: Viewport = {
  themeColor: "#323232",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-UY">
      <body>
        <JsonLd data={organizationJsonLd()} />
        <QueryProvider>
          <BudgetModalProvider>{children}</BudgetModalProvider>
        </QueryProvider>
        {/* Google Analytics 4 (propiedad lerogo-d6fb8). Hasta ahora el sitio no enviaba datos. */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';var t=h.indexOf('wa.me')>-1?'whatsapp':h.indexOf('tel:')===0?'telefono':h.indexOf('mailto:')===0?'email':h.indexOf('instagram.com')>-1?'instagram':null;if(t)gtag('event','contact_click',{method:t,link_url:h});});`}
        </Script>
      </body>
    </html>
  )
}
