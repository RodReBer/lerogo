"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Hammer } from "lucide-react"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { Button } from "@/components/ui/button"
import { services } from "@/data/services"
import { useBudgetModal } from "@/contexts/budget-modal-context"

export default function ServicesPage() {
  const { openBudgetModal } = useBudgetModal()

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f4ef]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-secondary pt-36 pb-20 text-white">
          <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.9fr_1fr] lg:items-end">
            <div>
              <p className="section-kicker text-primary-light">Servicios</p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">
                Obra y carpintería bajo una misma coordinación
              </h1>
            </div>
            <div>
              <p className="max-w-2xl text-lg leading-relaxed text-white/65">
                Desde una pieza cortada a medida hasta una reforma completa: el foco está en medir,
                fabricar, instalar y entregar con criterio.
              </p>
              <Button className="mt-8 bg-primary text-white hover:bg-primary/90" onClick={openBudgetModal}>
                <Hammer className="mr-2 h-5 w-5" />
                Pedir presupuesto
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <Link
                  key={service.slug}
                  href={`/servicios/${service.slug}`}
                  className="group bg-white transition hover:bg-[#fbfaf6]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute left-5 top-5 bg-secondary px-3 py-1 text-xs font-semibold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl font-semibold text-secondary group-hover:text-primary">
                      {service.title}
                    </h2>
                    <p className="mt-3 line-clamp-3 leading-relaxed text-gray-600">{service.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.features.slice(0, 3).map(feature => (
                        <span key={feature} className="bg-[#f0ece4] px-3 py-1 text-xs text-gray-600">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Ver detalle
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="container mx-auto grid gap-8 px-4 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="section-kicker">A medida</p>
              <h2 className="mt-3 text-3xl font-semibold text-secondary">¿Tu proyecto no entra en una categoría?</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-gray-600">
                Es habitual. Mandanos fotos, medidas o una idea general y te orientamos sobre el camino más conveniente.
              </p>
            </div>
            <Button className="bg-primary text-white hover:bg-primary/90" onClick={openBudgetModal}>
              Consultar
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
      <InstagramButton />
    </div>
  )
}
