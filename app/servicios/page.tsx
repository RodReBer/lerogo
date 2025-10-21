"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { PageHero } from "@/components/page-hero"
import { services } from "@/data/services"

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <PageHero 
          title="Nuestros Servicios"
          subtitle="Soluciones integrales en carpintería y construcción para proyectos residenciales y comerciales"
          image="/placeholder.svg?height=800&width=1920"
        />

        {/* Services Grid */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="group overflow-hidden rounded-2xl border-none bg-white shadow-lg transition-all hover:shadow-2xl hover:-translate-y-2 duration-300"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                    <p className="mt-2 text-gray-600">{service.description}</p>
                    <ul className="mt-4 space-y-2">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-600">
                          <svg
                            className="mr-2 h-4 w-4 text-primary"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Link href={`/servicios/${service.slug}`}>
                        <Button className="w-full bg-primary hover:bg-primary/90">
                          Ver detalles <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para comenzar tu proyecto?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Contáctanos hoy mismo para una consulta gratuita y presupuesto personalizado
            </p>
            <div className="mt-8">
              <Link href="/contacto">
                <Button className="bg-white text-primary hover:bg-gray-100">Solicitar presupuesto</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
      <InstagramButton />
    </div>
  )
}
