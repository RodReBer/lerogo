import type { Metadata } from "next"
import Link from "next/link"

import { services } from "@/data/services"

export const metadata: Metadata = {
  title: { absolute: "Página no encontrada | Lerogo SRL" },
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-[#f6f4ef]">
      <div className="container mx-auto px-4 py-24">
        <p className="section-kicker">Error 404</p>
        <h1 className="mt-4 text-4xl font-semibold text-secondary md:text-6xl">No encontramos esta página</h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-600">
          Puede que el enlace haya cambiado. Estos son los servicios de Lerogo SRL en Montevideo:
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(service => (
            <li key={service.slug}>
              <Link href={`/servicios/${service.slug}/`} className="block border bg-white p-4 font-semibold text-secondary hover:border-primary">
                {service.title}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-6 font-semibold text-primary">
          <Link href="/">Ir al inicio</Link>
          <Link href="/contacto/">Pedir presupuesto</Link>
        </div>
      </div>
    </main>
  )
}
