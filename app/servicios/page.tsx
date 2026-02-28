"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Hammer } from "lucide-react"

import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { services } from "@/data/services"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { useBudgetModal } from "@/contexts/budget-modal-context"

export default function ServicesPage() {
  const { openBudgetModal } = useBudgetModal()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">

        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center bg-secondary overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          <div className="container mx-auto px-4 py-24 text-center relative z-10">
            <AnimateOnScroll animation="fadeInUp">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-6">
                Nuestros Servicios
              </span>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fadeInUp" delay={100}>
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Soluciones <span className="text-primary">Integrales</span>
              </h1>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fadeInUp" delay={200}>
              <p className="text-xl text-white/70 max-w-2xl mx-auto mb-8">
                Carpintería, construcción, muebles a medida y mucho más.
                Más de 30 años creando espacios únicos.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fadeIn" delay={300}>
              <div className="flex justify-center gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg"
                  onClick={openBudgetModal}
                >
                  <Hammer className="mr-2 h-5 w-5" />
                  Pedir Presupuesto
                </Button>
              </div>
            </AnimateOnScroll>
          </div>
        </section>

        {/* Services Bento Grid */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => {
                // First service is featured (large)
                const isFeatured = index === 0

                return (
                  <AnimateOnScroll
                    key={service.slug}
                    animation="fadeInUp"
                    delay={index * 100}
                    className={isFeatured ? "md:col-span-2 md:row-span-2" : ""}
                  >
                    <Link
                      href={`/servicios/${service.slug}`}
                      className={`
                        group relative flex flex-col overflow-hidden rounded-2xl
                        bg-white shadow-lg hover:shadow-2xl
                        transition-all duration-500
                        ${isFeatured ? "h-full min-h-[500px]" : "h-[280px]"}
                      `}
                    >
                      {/* Image */}
                      <div className="absolute inset-0">
                        <Image
                          src={service.image || "/placeholder.svg"}
                          alt={service.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent opacity-80" />
                      </div>

                      {/* Number */}
                      <span className="absolute top-4 right-4 text-7xl font-black text-white/10">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      {/* Content */}
                      <div className="relative z-10 mt-auto p-6">
                        <h3 className={`
                          font-bold text-white mb-2
                          ${isFeatured ? "text-3xl" : "text-xl"}
                        `}>
                          {service.title}
                        </h3>
                        <p className={`
                          text-white/70 mb-4 line-clamp-2
                          ${isFeatured ? "text-lg" : "text-sm"}
                        `}>
                          {service.description}
                        </p>

                        {/* Features (only on featured) */}
                        {isFeatured && (
                          <ul className="space-y-2 mb-6">
                            {service.features.slice(0, 4).map((feature, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-white/80 text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all">
                          Ver servicio
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </Link>
                  </AnimateOnScroll>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 bg-primary overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <AnimateOnScroll animation="fadeInUp">
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                  ¿No encontrás lo que buscás?
                </h2>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fadeIn" delay={200}>
                <p className="text-xl text-white/80 mb-10">
                  Contáctanos y cuéntanos tu proyecto. Nos adaptamos a tus necesidades.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fadeInUp" delay={300}>
                <Button
                  size="lg"
                  className="bg-white hover:bg-white/90 text-primary px-8 py-6 text-lg font-semibold"
                  onClick={openBudgetModal}
                >
                  Contactar Ahora
                </Button>
              </AnimateOnScroll>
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
