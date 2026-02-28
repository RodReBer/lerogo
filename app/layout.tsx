import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { BudgetModalProvider } from "@/contexts/budget-modal-context"
import { QueryProvider } from "@/providers/query-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Lerogo - Carpintería y Construcción",
  description: "Especialistas en carpintería, construcción, muebles, placares, cortes a medida y laminado con ABS.",
  generator: 'Rodrigo Rey'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <QueryProvider>
          <BudgetModalProvider>{children}</BudgetModalProvider>
        </QueryProvider>
      </body>
    </html>
  )
}

