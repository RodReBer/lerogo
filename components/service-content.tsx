"use client"

import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, MapPin, PenToolIcon as Tool, Users, Lightbulb, Hammer, Wrench, Package } from "lucide-react"
import { serviceContentBySlug, type IconKey } from "@/data/service-content"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { getServiceBySlug, type Service } from "@/data/services"
import { projects } from "@/data/projects"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { useBudgetModal } from "@/contexts/budget-modal-context"
import { ProjectCardWithButton } from "@/components/project-card"
import { PageHero } from "@/components/page-hero"

// Mapa de íconos por clave para usar con los datos externos
const iconMap: Record<IconKey, any> = {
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

  // Contenido extendido centralizado
  const extendedInfo = service ? serviceContentBySlug[service.slug] : undefined

  // Filtrar proyectos relacionados por categoría y adaptar al formato requerido por ProjectCardWithButton
  const relatedProjects = projects
    .filter((project) => project.category === service?.title)
    .slice(0, 3)
    .map((p) => ({
      id: String(p.id),
      title: p.title,
      description: p.description,
      image: p.image,
      category: p.category,
      date: p.year,
      location: p.location,
      status: "completed" as const,
      featured: p.featured,
      gallery: p.gallery,
      details: p.client || p.duration || p.area ? { client: p.client, duration: p.duration, area: p.area } : undefined,
    }))

  if (!service) {
    return <div>Servicio no encontrado</div>
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section with PageHero */}
        <PageHero 
          title={service.title}
          subtitle={service.description}
          image={service.image || "/placeholder.svg?height=800&width=1920"}
        />

        {/* Breadcrumb */}
        <section className="bg-gray-50 py-4">
          <div className="container mx-auto px-4">
            <div className="flex items-center text-sm">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Inicio
              </Link>
              <span className="mx-2 text-gray-400">/</span>
              <Link href="/servicios" className="text-gray-600 hover:text-gray-900">
                Servicios
              </Link>
              <span className="mx-2 text-gray-400">/</span>
              <span className="text-gray-900 font-medium">{service.title}</span>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid gap-16 lg:grid-cols-2 items-start">
              <div>
                <h2 className="text-4xl font-bold mb-6">{extendedInfo?.heroTitle || `Expertos en ${service.title}`}</h2>
                {extendedInfo?.intro ? (
                  <div className="space-y-6">
                    {extendedInfo.intro.map((paragraph, i) => (
                      <p key={i} className="text-lg text-gray-600 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-6">
                    <p className="text-lg text-gray-600 leading-relaxed">
                      En Lerogo, nos especializamos en servicios de {service.title.toLowerCase()} que combinan técnicas
                      tradicionales con métodos modernos para crear resultados excepcionales que superan las expectativas de
                      nuestros clientes.
                    </p>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      Nuestro equipo de profesionales altamente cualificados trabaja con dedicación y precisión para
                      garantizar la máxima calidad en cada proyecto, ya sea para tu hogar, oficina o negocio.
                    </p>
                  </div>
                )}

                <div className="mt-10">
                  <h3 className="text-2xl font-semibold mb-6 flex items-center">
                    <Package className="h-7 w-7 text-primary mr-3" />
                    Nuestros servicios incluyen:
                  </h3>
                  <ul className="space-y-4">
                    {service.features.map((item, index) => (
                      <li key={index} className="flex items-start group">
                        <CheckCircle2 className="mr-3 h-6 w-6 flex-shrink-0 text-primary group-hover:scale-110 transition-transform" />
                        <span className="text-lg text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-10">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white" onClick={openBudgetModal}>
                      <Hammer className="mr-2 h-5 w-5" />
                      Solicitar Presupuesto
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="overflow-hidden rounded-2xl shadow-2xl">
                  <Image
                    src={extendedInfo?.gallery?.[0] || "/placeholder.svg?height=400&width=600"}
                    alt={`${service.title} ejemplo 1`}
                    width={600}
                    height={400}
                    className="w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="overflow-hidden rounded-xl shadow-lg">
                    <Image
                      src={extendedInfo?.gallery?.[1] || "/placeholder.svg?height=200&width=300"}
                      alt={`${service.title} ejemplo 2`}
                      width={300}
                      height={200}
                      className="w-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="overflow-hidden rounded-xl shadow-lg">
                    <Image
                      src={extendedInfo?.gallery?.[2] || "/placeholder.svg?height=200&width=300"}
                      alt={`${service.title} ejemplo 3`}
                      width={300}
                      height={200}
                      className="w-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-gray-50 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Nuestro Proceso</h2>
              <p className="text-lg text-gray-600 mx-auto max-w-3xl">
                Seguimos un proceso estructurado para garantizar la calidad y satisfacción en cada proyecto
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {extendedInfo?.process.map((item: { title: string; description: string; icon: IconKey }, index: number) => {
                const Icon = iconMap[item.icon as IconKey]
                return (
                  <div key={index} className="text-center group">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300 group-hover:scale-110">
                      {Icon ? <Icon className="h-10 w-10" /> : null}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Beneficios de Nuestro Servicio</h2>
              <p className="text-lg text-gray-600 mx-auto max-w-3xl">
                Razones para elegir nuestros servicios de {service.title.toLowerCase()}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {extendedInfo?.benefits.map((benefit: string, index: number) => (
                <Card key={index} className="border-none shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 duration-300 bg-white">
                  <CardContent className="p-8">
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                          <CheckCircle2 className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <p className="text-lg font-medium text-gray-900 leading-relaxed">{benefit}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-gray-50 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Preguntas Frecuentes</h2>
              <p className="text-lg text-gray-600 mx-auto max-w-3xl">
                Respuestas a las dudas más comunes sobre nuestros servicios de {service.title.toLowerCase()}
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="w-full">
                {extendedInfo?.faq.map((item: { question: string; answer: string }, index: number) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-medium text-lg">{item.question}</AccordionTrigger>
                    <AccordionContent className="text-gray-600">{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Proyectos Realizados</h2>
              <p className="text-lg text-gray-600 mx-auto max-w-3xl">
                Algunos de nuestros trabajos de {service.title.toLowerCase()} más destacados
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCardWithButton key={project.id} project={project} />
              ))}
            </div>

            <div className="mt-16 text-center">
              <Link href="/proyectos">
                <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white transition-colors">
                  Ver Todos los Proyectos
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary to-primary/90 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center lg:flex lg:items-center lg:justify-between lg:text-left">
              <div>
                <h2 className="text-4xl font-bold tracking-tight text-white mb-4 lg:mb-0">
                  ¿Listo para comenzar tu proyecto?
                </h2>
                <p className="text-xl text-white/90 mb-8 lg:mb-0">
                  Contactanos hoy y hagamos realidad tu idea
                </p>
              </div>
              <div className="lg:flex-shrink-0">
                <Button size="lg" className="bg-white hover:bg-white/90 text-primary shadow-xl hover:shadow-2xl transition-all" onClick={openBudgetModal}>
                  <Wrench className="mr-2 h-5 w-5" />
                  Contactar Ahora
                </Button>
              </div>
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

// Export both named and default
export default ServiceContent
