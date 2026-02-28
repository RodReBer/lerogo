"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronRight, MapPin, Phone, Mail, Check, ArrowRight, Hammer, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ProjectGallery from "@/components/project-gallery"
import { PremiumHero } from "@/components/premium-hero"
import { BentoServices } from "@/components/bento-services"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { StatCard } from "@/components/animated-counter"
import { services } from "@/data/services"
import { useBudgetModal } from "@/contexts/budget-modal-context"

export default function Home() {
  const { openBudgetModal } = useBudgetModal()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section Premium */}
        <PremiumHero
          title="Lerogo"
          subtitle="Carpintería y Construcción"
          description="Más de 30 años creando espacios únicos. Expertos en carpintería, construcción, muebles a medida y Steel Framing. Calidad y excelencia en cada detalle."
          primaryButtonText="Ver Proyectos"
          primaryButtonLink="/proyectos"
          secondaryButtonText="Solicitar Presupuesto"
          backgroundImage="/hero.avif"
        />

        {/* Services Section - Bento Grid */}
        <BentoServices
          services={services}
          title="Nuestros Servicios"
          subtitle="Soluciones integrales en carpintería y construcción para todo tipo de proyectos"
        />

        {/* Featured Projects */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <AnimateOnScroll animation="fade-in-up" className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-primary/5 text-primary text-sm font-semibold rounded-full mb-4">
                Portfolio
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary mb-6">
                Proyectos Destacados
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Cada proyecto es una historia de calidad, dedicación y atención al detalle
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-in-up" delay={200}>
              <ProjectGallery />
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-in-up" delay={400} className="mt-16 text-center">
              <Link href="/proyectos">
                <Button
                  variant="outline"
                  size="lg"
                  className="
                    group px-8 py-6 text-lg
                    border-2 border-secondary text-secondary 
                    hover:bg-secondary hover:text-white 
                    transition-all duration-300
                  "
                >
                  Ver todos los proyectos
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </AnimateOnScroll>
          </div>
        </section>

        {/* Why Choose Us - Renovated */}
        <section className="py-24 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left: Content */}
              <div>
                <AnimateOnScroll animation="fade-in-up">
                  <span className="inline-block px-4 py-2 bg-primary/5 text-primary text-sm font-semibold rounded-full mb-4">
                    Por qué elegirnos
                  </span>
                </AnimateOnScroll>

                <AnimateOnScroll animation="fade-in-up" delay={100}>
                  <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6 leading-tight">
                    Construimos con <span className="text-gradient-primary" style={{ background: "linear-gradient(135deg, #05503C, #0a7a5c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>pasión</span> y precisión
                  </h2>
                </AnimateOnScroll>

                <AnimateOnScroll animation="fade-in-up" delay={200}>
                  <p className="text-lg text-gray-600 leading-relaxed mb-10">
                    Con más de tres décadas de experiencia, nos hemos consolidado como referentes en
                    construcción y carpintería, ofreciendo soluciones personalizadas que superan expectativas.
                  </p>
                </AnimateOnScroll>

                <div className="space-y-4">
                  {[
                    "Equipo de profesionales altamente cualificados",
                    "Materiales de primera calidad",
                    "Tecnología y maquinaria de última generación",
                    "Compromiso con plazos y presupuestos",
                    "Servicio post-venta garantizado",
                  ].map((item, index) => (
                    <AnimateOnScroll
                      key={index}
                      animation="slide-in-left"
                      delay={300 + index * 100}
                    >
                      <div className="flex items-center gap-4 group">
                        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        </div>
                        <span className="text-lg text-gray-700 font-medium">{item}</span>
                      </div>
                    </AnimateOnScroll>
                  ))}
                </div>

                <AnimateOnScroll animation="fade-in-up" delay={800} className="mt-10">
                  <Link href="/nosotros">
                    <Button
                      variant="outline"
                      className="
                        px-6 py-5 text-base
                        border-2 border-primary text-primary
                        hover:bg-primary hover:text-white
                        transition-all duration-300 group
                      "
                    >
                      Conocer más sobre nosotros
                      <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </AnimateOnScroll>
              </div>

              {/* Right: Image Collage */}
              <AnimateOnScroll animation="slide-in-right" delay={200} className="relative">
                <div className="relative">
                  {/* Main image */}
                  <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                      src="/contacto.jpeg"
                      alt="Equipo Lerogo"
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Floating card */}
                  <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-premium p-6 max-w-[200px]">
                    <div className="text-4xl font-bold text-primary mb-1">30+</div>
                    <div className="text-gray-600">Años de experiencia</div>
                  </div>

                  {/* Decorative element */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/5 rounded-full -z-10" />
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </section>

        {/* Stats - Renovated */}
        <section className="py-20 gradient-primary relative overflow-hidden">
          {/* Decorative patterns */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <StatCard value={30} suffix="+" label="Años de Experiencia" delay={0} />
              <StatCard value={15} suffix="+" label="Profesionales" delay={100} />
              <StatCard value={100} suffix="%" label="Compromiso" delay={200} />
            </div>
          </div>
        </section>

        {/* Contact Info - Renovated */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <AnimateOnScroll animation="fade-in-up" className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-primary/5 text-primary text-sm font-semibold rounded-full mb-4">
                Contacto
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
                Estamos para ayudarte
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Múltiples formas de comunicarte con nosotros
              </p>
            </AnimateOnScroll>

            <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
              {[
                {
                  icon: <Phone className="h-7 w-7" />,
                  title: "WhatsApp",
                  details: ["+598 95 741 610"],
                  action: "Escribir ahora",
                  href: "https://wa.me/59895741610",
                  highlight: true,
                },
                {
                  icon: <Mail className="h-7 w-7" />,
                  title: "Email",
                  details: ["administracion@lerogosrl.com"],
                  action: "Enviar email",
                  href: "mailto:administracion@lerogosrl.com",
                },
                {
                  icon: <MapPin className="h-7 w-7" />,
                  title: "Oficina",
                  details: ["Vigía 5194, Montevideo"],
                  action: "Ver en mapa",
                  href: "https://maps.google.com",
                },
              ].map((item, index) => (
                <AnimateOnScroll key={index} animation="fade-in-up" delay={index * 100}>
                  <Card
                    className={`
                      group overflow-hidden border-2 h-full
                      transition-all duration-300 hover-lift
                      ${item.highlight
                        ? "border-primary bg-primary/5 hover:border-primary"
                        : "border-gray-100 hover:border-primary/50"
                      }
                    `}
                  >
                    <CardContent className="p-8">
                      <div
                        className={`
                          w-14 h-14 rounded-2xl flex items-center justify-center mb-6
                          transition-colors duration-300
                          ${item.highlight
                            ? "bg-primary text-white"
                            : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
                          }
                        `}
                      >
                        {item.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-secondary mb-3">{item.title}</h3>
                      <div className="space-y-1 mb-6">
                        {item.details.map((detail, i) => (
                          <p key={i} className="text-gray-600 text-lg">{detail}</p>
                        ))}
                      </div>
                      <Link
                        href={item.href}
                        className="
                          inline-flex items-center gap-2
                          text-primary font-semibold
                          group-hover:gap-3 transition-all
                        "
                      >
                        {item.action}
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </CardContent>
                  </Card>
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
