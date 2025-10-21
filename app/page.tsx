"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronRight, MapPin, Phone, Mail, Check, ArrowRight, Hammer, Building2, Sofa, DoorClosed, Scissors, Layers, Home as HomeIcon, Store } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ProjectGallery from "@/components/project-gallery"
import ParallaxHero from "@/components/parallax-hero"
import { services } from "@/data/services"

// Primero, importamos el hook para usar el modal
import { useBudgetModal } from "@/contexts/budget-modal-context"

// Mapa de iconos para los servicios
const iconMap: Record<string, any> = {
  Hammer: Hammer,
  Building2: Building2,
  Sofa: Sofa,
  DoorClosed: DoorClosed,
  Scissors: Scissors,
  Layers: Layers,
  Home: HomeIcon,
  Store: Store,
}

// Modificamos el componente para usar el hook
export default function Home() {
  const { openBudgetModal } = useBudgetModal()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section con Parallax */}
        <ParallaxHero
          title="Lerogo"
          subtitle="Carpintería y Construcción"
          description="Somos expertos en carpintería, construcción, muebles a medida, placares, cortes a medida y laminado con ABS. Realizamos locales a nuevo, trabajos en Yeso Steel framing con maquinaria de última generación. Calidad y excelencia en cada detalle."
          primaryButtonText="Nuestros Proyectos"
          primaryButtonLink="/proyectos"
          secondaryButtonText="Contáctanos"
          backgroundImage={"/hero.png"}
        />

        {/* Services Section */}
        <section className="bg-white py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold tracking-tight text-secondary mb-4">Nuestros Servicios</h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-600">
                Ofrecemos soluciones integrales para todo tipo de proyectos de construcción y carpintería
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const IconComponent = iconMap[service.icon || 'Hammer']
                return (
                  <Card key={index} className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-center justify-center rounded-full bg-primary/10 p-4 w-20 h-20 mb-6 mx-auto group-hover:bg-primary/20 transition-colors">
                        {IconComponent && <IconComponent className="h-10 w-10 text-primary" />}
                      </div>
                      <h3 className="text-2xl font-bold text-secondary mb-3 text-center">{service.title}</h3>
                      <p className="text-gray-600 leading-relaxed text-center mb-6">{service.description}</p>
                      <Link
                        href={`/servicios/${service.slug}`}
                        className="flex items-center justify-center text-primary hover:text-primary/80 font-semibold transition-colors group"
                      >
                        Saber más <ChevronRight className="ml-1 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="bg-gray-50 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold tracking-tight text-secondary mb-4">Proyectos Destacados</h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-600">
                Descubre algunos de nuestros proyectos más emblemáticos
              </p>
            </div>

            <ProjectGallery />

            {/* Actualizar el botón "Ver todos los proyectos" en la sección de proyectos destacados */}
            <div className="mt-16 text-center">
              <Link href="/proyectos">
                <Button variant="outline" size="lg" className="group border-primary text-primary hover:bg-primary hover:text-white transition-all">
                  Ver todos los proyectos
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-white py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
              <div>
                <h2 className="text-4xl font-bold tracking-tight text-secondary mb-6">¿Por qué elegirnos?</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-10">
                  Con más de 30 años de experiencia en el sector, nos hemos consolidado como una empresa líder en
                  construcción, ofreciendo soluciones integrales y personalizadas para cada cliente.
                </p>

                <div className="space-y-5">
                  {[
                    "Equipo de profesionales altamente cualificados",
                    "Materiales de primera calidad",
                    "Cumplimiento de plazos y presupuestos",
                    "Tecnología de vanguardia",
                    "Compromiso con la sostenibilidad",
                    "Servicio post-venta garantizado",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start group">
                      <div className="flex-shrink-0">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <Check className="h-5 w-5 text-primary" />
                        </div>
                      </div>
                      <p className="ml-4 text-lg text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 lg:mt-0">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
                  <Image
                    src="/placeholder.svg?height=600&width=800"
                    alt="Construction team"
                    width={800}
                    height={600}
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-gradient-to-br from-primary to-primary/90 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                { value: "500+", label: "Proyectos Completados" },
                { value: "30+", label: "Años de Experiencia" },
                { value: "100+", label: "Profesionales" },
                { value: "98%", label: "Clientes Satisfechos" },
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="text-5xl font-bold text-white mb-3 group-hover:scale-110 transition-transform">{stat.value}</div>
                  <div className="text-lg text-white/90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-secondary py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:flex lg:items-center lg:justify-between">
              <div>
                <h2 className="text-4xl font-bold tracking-tight text-white mb-4 lg:mb-0">
                  ¿Listo para comenzar tu proyecto?
                </h2>
                <p className="text-xl text-white/90">
                  Contactanos hoy y hagamos realidad tu idea
                </p>
              </div>
              <div className="mt-8 lg:mt-0 lg:flex-shrink-0">
                <Button size="lg" className="bg-white hover:bg-white/90 text-primary shadow-xl hover:shadow-2xl transition-all" onClick={openBudgetModal}>
                  <Hammer className="mr-2 h-5 w-5" />
                  Solicitar Presupuesto
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="bg-white py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold tracking-tight text-secondary mb-4">Contáctanos</h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-600">
                Estamos aquí para responder a todas tus preguntas
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: <Phone className="h-8 w-8" />,
                  title: "Teléfono",
                  details: ["095 741 610"],
                  action: "Llamar ahora",
                  href: "https://wa.me/59895741610",
                },
                {
                  icon: <Mail className="h-8 w-8" />,
                  title: "Email",
                  details: ["info@lerogo.com"],
                  action: "Enviar email",
                  href: "mailto:info@lerogo.com",
                },
                {
                  icon: <MapPin className="h-8 w-8" />,
                  title: "Oficina",
                  details: ["Vigía 5194, esquina Carlos A López", "Montevideo, Uruguay"],
                  action: "Ver en mapa",
                  href: "https://maps.google.com",
                },
              ].map((item, index) => (
                <Card key={index} className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-6">
                      {item.icon}
                    </div>
                    <h3 className="text-2xl font-semibold text-secondary mb-4">{item.title}</h3>
                    <div className="space-y-2 mb-6">
                      {item.details.map((detail, i) => (
                        <p key={i} className="text-gray-600 text-lg">
                          {detail}
                        </p>
                      ))}
                    </div>
                    <div>
                      <Link href={item.href} className="inline-flex items-center text-primary hover:text-primary/80 font-semibold transition-colors group">
                        {item.action} <ChevronRight className="ml-1 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="bg-gray-50 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
                <div className="px-8 py-12 sm:p-16">
                  <h3 className="text-3xl font-bold text-secondary mb-4">Envíanos un mensaje</h3>
                  <p className="text-gray-600 text-lg mb-10">
                    Completa el formulario y nos pondremos en contacto contigo lo antes posible
                  </p>

                  <form className="space-y-8">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="first-name" className="block text-sm font-medium text-gray-700 mb-2">
                          Nombre
                        </label>
                        <input
                          type="text"
                          id="first-name"
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary transition-all px-4 py-3"
                          placeholder="Tu nombre"
                        />
                      </div>
                      <div>
                        <label htmlFor="last-name" className="block text-sm font-medium text-gray-700 mb-2">
                          Apellido
                        </label>
                        <input
                          type="text"
                          id="last-name"
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary transition-all px-4 py-3"
                          placeholder="Tu apellido"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary transition-all px-4 py-3"
                          placeholder="ejemplo@correo.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Teléfono
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary transition-all px-4 py-3"
                          placeholder="+123 456 7890"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Asunto
                      </label>
                      <input
                        type="text"
                        id="subject"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary transition-all px-4 py-3"
                        placeholder="¿En qué podemos ayudarte?"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Mensaje
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary transition-all resize-none px-4 py-3"
                        placeholder="Escribe tu mensaje aquí..."
                      ></textarea>
                    </div>

                    <div>
                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 text-white transition-all group"
                      >
                        Enviar Mensaje
                        <svg
                          className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </Button>
                    </div>
                  </form>
                </div>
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
