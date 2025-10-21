import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { BudgetModalProvider } from "@/contexts/budget-modal-context"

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
        <BudgetModalProvider>{children}</BudgetModalProvider>
      </body>
    </html>
  )
}
