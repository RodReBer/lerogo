"use client"

import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, MapPin, PenToolIcon as Tool, Users, Lightbulb, Hammer, Wrench, Package, ArrowRight, ChevronRight } from "lucide-react"
import { serviceContentBySlug, type IconKey } from "@/data/service-content"

import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { getServiceBySlug, type Service, services } from "@/data/services"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { useBudgetModal } from "@/contexts/budget-modal-context"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { ServiceRelatedProjects } from "@/components/service-related-projects"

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

  // Related projects are now loaded by ServiceRelatedProjects component from Firebase

  // Otros servicios para mostrar
  const otherServices = services.filter(s => s.slug !== service?.slug).slice(0, 4)

  // Encontrar índice actual para numeración
  const serviceIndex = services.findIndex(s => s.slug === service?.slug)

  if (!service) {
    return <div>Servicio no encontrado</div>
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">

        {/* Premium Split Hero */}
        <section className="relative min-h-[80vh] flex items-center bg-secondary overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>

          <div className="container mx-auto px-4 py-20 lg:py-0">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Content */}
              <div className="relative z-10">
                {/* Service Number */}
                <AnimateOnScroll animation="fade-in-up" delay={100}>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-8xl font-black text-white/10">
                      {String(serviceIndex + 1).padStart(2, '0')}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-primary to-transparent max-w-[100px]" />
                  </div>
                </AnimateOnScroll>

                {/* Breadcrumb */}
                <AnimateOnScroll animation="fade-in-up" delay={200}>
                  <div className="flex items-center gap-2 text-sm text-white/60 mb-4">
                    <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
                    <ChevronRight className="h-3 w-3" />
                    <Link href="/servicios" className="hover:text-white transition-colors">Servicios</Link>
                    <ChevronRight className="h-3 w-3" />
                    <span className="text-primary">{service.title}</span>
                  </div>
                </AnimateOnScroll>

                {/* Title */}
                <AnimateOnScroll animation="fade-in-up" delay={300}>
                  <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight">
                    {service.title}
                  </h1>
                </AnimateOnScroll>

                {/* Description */}
                <AnimateOnScroll animation="fade-in-up" delay={400}>
                  <p className="text-xl text-white/80 mb-8 max-w-lg leading-relaxed">
                    {service.description}
                  </p>
                </AnimateOnScroll>

                {/* CTAs */}
                <AnimateOnScroll animation="fade-in-up" delay={500}>
                  <div className="flex flex-wrap gap-4">
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg font-semibold shadow-glow-primary"
                      onClick={openBudgetModal}
                    >
                      <Hammer className="mr-2 h-5 w-5" />
                      Solicitar Presupuesto
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white text-white bg-white/10 hover:bg-white hover:text-secondary px-8 py-6 text-lg"
                      asChild
                    >
                      <Link href="/proyectos">
                        Ver Proyectos
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </AnimateOnScroll>

                {/* Quick Stats */}
                <AnimateOnScroll animation="fade-in" delay={600}>
                  <div className="flex gap-8 mt-12 pt-8 border-t border-white/10">
                    <div>
                      <div className="text-3xl font-bold text-primary">30+</div>
                      <div className="text-sm text-white/60">Años experiencia</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white">200+</div>
                      <div className="text-sm text-white/60">Proyectos</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white">100%</div>
                      <div className="text-sm text-white/60">Compromiso</div>
                    </div>
                  </div>
                </AnimateOnScroll>
              </div>

              {/* Image with Overlap Effect */}
              <div className="relative">
                <AnimateOnScroll animation="slide-in-right" delay={400}>
                  <div className="relative">
                    {/* Main Image */}
                    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                      <Image
                        src={service.image || "/placeholder.svg?height=800&width=600"}
                        alt={service.title}
                        fill
                        className="object-cover"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary/50 to-transparent" />
                    </div>

                    {/* Floating Card */}
                    <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl max-w-[250px]">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                        </div>
                        <span className="font-semibold text-secondary">Calidad Garantizada</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Materiales de primera y mano de obra certificada
                      </p>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/30 rounded-2xl" />
                    <div className="absolute -bottom-8 right-8 w-16 h-16 bg-primary/20 rounded-full blur-xl" />
                  </div>
                </AnimateOnScroll>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content - Asymmetric Layout */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-12 gap-16">
              {/* Main Content */}
              <div className="lg:col-span-7">
                <AnimateOnScroll animation="fade-in-up">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                    <Package className="h-4 w-4" />
                    Sobre este servicio
                  </div>

                  <h2 className="text-4xl font-bold text-secondary mb-6">
                    {extendedInfo?.heroTitle || `Expertos en ${service.title}`}
                  </h2>
                </AnimateOnScroll>

                <AnimateOnScroll animation="fade-in-up" delay={200}>
                  <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                    {extendedInfo?.intro ? (
                      extendedInfo.intro.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))
                    ) : (
                      <>
                        <p>
                          En Lerogo, nos especializamos en servicios de {service.title.toLowerCase()} que combinan técnicas
                          tradicionales con métodos modernos para crear resultados excepcionales.
                        </p>
                        <p>
                          Nuestro equipo de profesionales trabaja con dedicación y precisión para
                          garantizar la máxima calidad en cada proyecto.
                        </p>
                      </>
                    )}
                  </div>
                </AnimateOnScroll>

                {/* Features List */}
                <AnimateOnScroll animation="fade-in-up" delay={300}>
                  <div className="mt-12 grid sm:grid-cols-2 gap-4">
                    {service.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary/5 transition-colors group"
                      >
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </AnimateOnScroll>
              </div>

              {/* Sidebar - Gallery */}
              <div className="lg:col-span-5">
                <AnimateOnScroll animation="slide-in-right" delay={400}>
                  <div className="sticky top-24 space-y-4">
                    <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
                      <Image
                        src={extendedInfo?.gallery?.[0] || "/placeholder.svg?height=500&width=500"}
                        alt={`${service.title} ejemplo 1`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg">
                        <Image
                          src={extendedInfo?.gallery?.[1] || "/placeholder.svg?height=200&width=300"}
                          alt={`${service.title} ejemplo 2`}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg">
                        <Image
                          src={extendedInfo?.gallery?.[2] || "/placeholder.svg?height=200&width=300"}
                          alt={`${service.title} ejemplo 3`}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </div>
                </AnimateOnScroll>
              </div>
            </div>
          </div>
        </section>

        {/* Process Timeline */}
        <section className="py-24 bg-gray-50 overflow-hidden">
          <div className="container mx-auto px-4">
            <AnimateOnScroll animation="fade-in-up">
              <div className="text-center mb-16">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                  Metodología
                </span>
                <h2 className="text-4xl font-bold text-secondary mb-4">Nuestro Proceso</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Un enfoque sistemático para garantizar resultados excepcionales
                </p>
              </div>
            </AnimateOnScroll>

            {/* Timeline */}
            <div className="relative max-w-4xl mx-auto">
              {/* Line */}
              <div className="absolute left-[27px] lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent" />

              {extendedInfo?.process.map((item: { title: string; description: string; icon: IconKey }, index: number) => {
                const Icon = iconMap[item.icon as IconKey]
                const isEven = index % 2 === 0

                return (
                  <AnimateOnScroll
                    key={index}
                    animation={isEven ? "slide-in-left" : "slide-in-right"}
                    delay={index * 150}
                  >
                    <div className={`relative flex items-center gap-8 mb-12 pl-20 lg:pl-0 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                      {/* Content */}
                      <div className={`flex-1 ${isEven ? 'lg:text-right' : ''}`}>
                        <div className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow ${isEven ? 'lg:ml-auto' : ''} max-w-md`}>
                          <div className={`flex items-center gap-3 mb-3 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                            <span className="text-4xl font-black text-primary/20">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <h3 className="text-xl font-bold text-secondary">{item.title}</h3>
                          </div>
                          <p className="text-gray-600">{item.description}</p>
                        </div>
                      </div>

                      {/* Icon Node */}
                      <div className="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-lg z-10">
                        {Icon ? <Icon className="h-7 w-7" /> : null}
                      </div>

                      {/* Spacer for opposite side */}
                      <div className="flex-1 hidden lg:block" />
                    </div>
                  </AnimateOnScroll>
                )
              })}
            </div>
          </div>
        </section>

        {/* Benefits - Bento Style */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <AnimateOnScroll animation="fade-in-up">
              <div className="text-center mb-16">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                  Ventajas
                </span>
                <h2 className="text-4xl font-bold text-secondary mb-4">
                  ¿Por qué elegirnos?
                </h2>
              </div>
            </AnimateOnScroll>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {extendedInfo?.benefits.map((benefit: string, index: number) => (
                <AnimateOnScroll key={index} animation="fade-in-up" delay={index * 100}>
                  <div className={`
                    relative p-8 rounded-2xl overflow-hidden h-full min-h-[180px]
                    ${index === 0 ? 'bg-primary text-white md:col-span-2' : 'bg-gray-50 hover:bg-gray-100'}
                    transition-all duration-300 hover:shadow-lg group
                  `}>
                    {/* Number */}
                    <span className={`
                      absolute top-4 right-4 text-6xl font-black
                      ${index === 0 ? 'text-white/10' : 'text-gray-200'}
                    `}>
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="relative z-10">
                      <div className={`
                        w-12 h-12 rounded-xl mb-4 flex items-center justify-center
                        ${index === 0 ? 'bg-white/20' : 'bg-primary/10'}
                      `}>
                        <CheckCircle2 className={`h-6 w-6 ${index === 0 ? 'text-white' : 'text-primary'}`} />
                      </div>
                      <p className={`
                        text-lg font-medium leading-relaxed
                        ${index === 0 ? 'text-white' : 'text-gray-700'}
                      `}>
                        {benefit}
                      </p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <AnimateOnScroll animation="fade-in-up">
                <div className="sticky top-24">
                  <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                    FAQ
                  </span>
                  <h2 className="text-4xl font-bold text-secondary mb-6">
                    Preguntas Frecuentes
                  </h2>
                  <p className="text-lg text-gray-600 mb-8">
                    Resolvemos tus dudas sobre nuestros servicios de {service.title.toLowerCase()}
                  </p>
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-white"
                    onClick={openBudgetModal}
                  >
                    ¿Más preguntas? Contáctanos
                  </Button>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-in-up" delay={200}>
                <Accordion type="single" collapsible className="space-y-4">
                  {extendedInfo?.faq.map((item: { question: string; answer: string }, index: number) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="bg-white rounded-xl overflow-hidden shadow-sm border-none"
                    >
                      <AccordionTrigger className="px-6 py-5 text-left font-semibold text-lg hover:no-underline hover:bg-gray-50 transition-colors">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 text-gray-600 leading-relaxed">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </AnimateOnScroll>
            </div>
          </div>
        </section>

        {/* Related Projects from Firebase */}
        <ServiceRelatedProjects serviceSlug={service.slug} serviceTitle={service.title} />

        {/* Other Services */}
        <section className="py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <AnimateOnScroll animation="fade-in-up">
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-white font-medium text-sm mb-4">
                  Más servicios
                </span>
                <h2 className="text-4xl font-bold text-white">
                  Otros Servicios
                </h2>
              </div>
            </AnimateOnScroll>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherServices.map((s, index) => (
                <AnimateOnScroll key={s.slug} animation="fade-in-up" delay={index * 100}>
                  <Link
                    href={`/servicios/${s.slug}`}
                    className="group block bg-white/5 hover:bg-white/10 rounded-2xl p-6 transition-all duration-300 backdrop-blur-sm border border-white/10"
                  >
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                      <Image
                        src={s.image || "/placeholder.svg"}
                        alt={s.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-primary transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-white/60 text-sm mt-2 line-clamp-2">
                      {s.description}
                    </p>
                  </Link>
                </AnimateOnScroll>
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

// Export both named and default
export default ServiceContent
