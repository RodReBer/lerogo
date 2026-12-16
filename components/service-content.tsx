"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2, ChevronDown, ChevronRight, Hammer, Lightbulb, MapPin, PenToolIcon as Tool, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import Footer from "@/components/footer"
import InstagramButton from "@/components/instagram-button"
import Navbar from "@/components/navbar"
import { ServiceRelatedProjects } from "@/components/service-related-projects"
import WhatsAppButton from "@/components/whatsapp-button"
import { useBudgetModal } from "@/contexts/budget-modal-context"
import { serviceContentBySlug, type IconKey } from "@/data/service-content"
import { getServiceBySlug, type Service, services } from "@/data/services"

const iconMap: Record<IconKey, typeof Users> = {
  users: Users,
  lightbulb: Lightbulb,
  tool: Tool,
  mapPin: MapPin,
}

interface ServiceContentProps {
  slug?: string
  service?: Service
}

export function ServiceContent({ slug, service: propService }: ServiceContentProps) {
  const { openBudgetModal } = useBudgetModal()
  const service = propService || getServiceBySlug(slug || "")

  if (!service) {
    return <div>Servicio no encontrado</div>
  }

  const extendedInfo = serviceContentBySlug[service.slug]
  const otherServices = services.filter(item => item.slug !== service.slug).slice(0, 4)
  const serviceIndex = services.findIndex(item => item.slug === service.slug)
  const intro = extendedInfo?.intro ?? [
    `En Lerogo trabajamos ${service.title.toLowerCase()} con criterio técnico, materiales adecuados y coordinación clara.`,
  ]
  const gallery = extendedInfo?.gallery?.length ? extendedInfo.gallery : [service.image, service.image, service.image]
  const process = extendedInfo?.process ?? []
  const benefits = extendedInfo?.benefits ?? service.features
  const faq = extendedInfo?.faq ?? []

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f4ef]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-secondary pt-32 text-white">
          <div className="container mx-auto grid gap-10 px-4 pb-16 md:pb-20 lg:grid-cols-[0.95fr_1fr] lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-2 text-sm text-white/45">
                <Link href="/" className="hover:text-white">Inicio</Link>
                <ChevronRight className="h-3 w-3" />
                <Link href="/servicios" className="hover:text-white">Servicios</Link>
                <ChevronRight className="h-3 w-3" />
                <span className="text-primary-light">{service.title}</span>
              </div>
              <p className="section-kicker text-primary-light">
                Servicio {String(serviceIndex + 1).padStart(2, "0")}
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">{service.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{service.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button className="bg-primary text-white hover:bg-primary/90" onClick={openBudgetModal}>
                  <Hammer className="mr-2 h-5 w-5" />
                  Solicitar presupuesto
                </Button>
                <Button asChild variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white hover:text-secondary">
                  <Link href="/proyectos">
                    Ver proyectos
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative min-h-[320px] overflow-hidden border border-white/10 lg:min-h-[460px]">
              <Image src={service.image} alt={service.title} fill className="object-cover" priority />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.9fr_1fr]">
            <AnimateOnScroll>
              <p className="section-kicker">Sobre el servicio</p>
              <h2 className="section-title mt-4">
                {extendedInfo?.heroTitle || `Trabajo serio en ${service.title.toLowerCase()}`}
              </h2>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-gray-600">
                {intro.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll>
              <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
                {service.features.map(feature => (
                  <div key={feature} className="flex gap-3 bg-[#fbfaf6] p-5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-primary" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-10">
              <p className="section-kicker">Referencias visuales</p>
              <h2 className="mt-4 text-3xl font-semibold text-secondary">Materiales, oficio y terminación</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {gallery.slice(0, 3).map((image, index) => (
                <div key={`${image}-${index}`} className="relative aspect-[4/3] overflow-hidden bg-white">
                  <Image src={image} alt={`${service.title} ${index + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {process.length > 0 && (
          <section className="bg-secondary py-16 text-white md:py-24">
            <div className="container mx-auto px-4">
              <div className="mb-12 max-w-2xl">
                <p className="section-kicker text-primary-light">Proceso</p>
                <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Cómo trabajamos</h2>
                <p className="mt-4 leading-relaxed text-white/60">
                  Un recorrido claro desde la consulta inicial hasta la entrega instalada.
                </p>
              </div>
              <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
                {process.map((item, index) => {
                  const Icon = iconMap[item.icon]

                  return (
                    <div key={item.title} className="bg-secondary p-6">
                      <div className="flex items-center justify-between">
                        <Icon className="h-6 w-6 text-primary-light" />
                        <span className="text-sm text-white/35">{String(index + 1).padStart(2, "0")}</span>
                      </div>
                      <h3 className="mt-8 text-xl font-semibold">{item.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/60">{item.description}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-10 max-w-2xl">
              <p className="section-kicker">Ventajas</p>
              <h2 className="section-title mt-4">Por qué elegir Lerogo</h2>
            </div>
            <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit, index) => (
                <div key={benefit} className="bg-[#fbfaf6] p-6">
                  <span className="text-sm font-semibold text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <p className="mt-5 text-lg font-medium leading-relaxed text-secondary">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {faq.length > 0 && (
          <section className="py-16 md:py-24">
            <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.65fr_1fr]">
              <div>
                <p className="section-kicker">FAQ</p>
                <h2 className="section-title mt-4">Preguntas frecuentes</h2>
                <Button className="mt-8 bg-primary text-white hover:bg-primary/90" onClick={openBudgetModal}>
                  Hacer una consulta
                </Button>
              </div>
              {/* <details> deja las respuestas en el HTML estático: Google y los buscadores con IA las pueden leer y citar */}
              <div className="space-y-3">
                {faq.map(item => (
                  <details key={item.question} className="group border bg-white px-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold [&::-webkit-details-marker]:hidden">
                      <h3 className="text-base font-semibold">{item.question}</h3>
                      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <p className="pb-4 leading-relaxed text-gray-600">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <ServiceRelatedProjects serviceSlug={service.slug} serviceTitle={service.title} />

        <section className="bg-secondary py-16 text-white">
          <div className="container mx-auto px-4">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-kicker text-primary-light">Más servicios</p>
                <h2 className="mt-4 text-3xl font-semibold">También podemos ayudarte con</h2>
              </div>
              <Link href="/servicios" className="inline-flex items-center gap-2 text-sm font-semibold text-white/65 hover:text-white">
                Ver todos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.map(item => (
                <Link key={item.slug} href={`/servicios/${item.slug}`} className="group bg-secondary p-5 transition hover:bg-white/5">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={item.image} alt={item.title} fill className="object-cover transition group-hover:scale-105" />
                  </div>
                  <h3 className="mt-5 font-semibold group-hover:text-primary-light">{item.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/55">{item.description}</p>
                </Link>
              ))}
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

export default ServiceContent
