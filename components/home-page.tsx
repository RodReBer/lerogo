"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import ProjectGallery from "@/components/project-gallery"
import { SiteHero } from "@/components/site-hero"
import { BentoServices } from "@/components/bento-services"
import { Button } from "@/components/ui/button"
import { services } from "@/data/services"
import { useBudgetModal } from "@/contexts/budget-modal-context"

const standards = [
  "Medición y asesoramiento antes de cotizar",
  "Fabricación propia y coordinación de obra",
  "Materiales elegidos según uso, desgaste y mantenimiento",
  "Comunicación directa durante todo el proceso",
]

const contacts = [
  {
    icon: Phone,
    label: "Teléfono / WhatsApp",
    value: "+598 95 741 610",
    href: "https://wa.me/59895741610",
  },
  {
    icon: Mail,
    label: "Email",
    value: "administracion@lerogosrl.com",
    href: "mailto:administracion@lerogosrl.com",
  },
  {
    icon: MapPin,
    label: "Taller y oficina",
    value: "Vigía 5194, Montevideo",
    href: "https://www.google.com/maps/search/?api=1&query=Vig%C3%ADa%205194%20Montevideo",
  },
]

export default function HomePage() {
  const { openBudgetModal } = useBudgetModal()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <SiteHero
          title="Lerogo"
          subtitle="Carpintería y construcción en Montevideo"
          description="Obra, taller y terminaciones a medida. Carpintería, muebles, placares, cortes, laminado ABS y sistemas Steel/Wood Framing con oficio local."
          primaryButtonText="Ver proyectos"
          primaryButtonLink="/proyectos"
          secondaryButtonText="Solicitar presupuesto"
          backgroundImage="/hero.avif"
        />

        <BentoServices services={services} />

        <section className="bg-white py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1fr] lg:items-center">
              <div>
                <p className="section-kicker">Forma de trabajo</p>
                <h2 className="section-title mt-4">Oficio, criterio y ejecución clara</h2>
                <p className="mt-6 text-lg leading-relaxed text-gray-600">
                  Lerogo no trabaja desde una plantilla. Cada pedido empieza con medidas, uso real
                  del espacio y una conversación honesta sobre materiales, plazos y terminaciones.
                </p>
                <div className="mt-8 space-y-4">
                  {standards.map(item => (
                    <div key={item} className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-primary" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Button className="bg-primary text-white hover:bg-primary/90" onClick={openBudgetModal}>
                    Contar mi proyecto
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/nosotros">
                      Conocer Lerogo
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src="/contacto.jpeg" alt="Equipo de Lerogo" fill className="object-cover" />
                </div>
                <div className="absolute bottom-6 left-6 max-w-[240px] bg-white p-5 shadow-xl">
                  <p className="text-4xl font-semibold text-primary">30+</p>
                  <p className="mt-1 text-sm text-gray-600">años de experiencia en obra y carpintería</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-secondary py-16 text-white">
          <div className="container mx-auto px-4">
            <div className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {[
                ["Carpintería", "Muebles, placares, cocinas, oficinas y terminaciones."],
                ["Construcción", "Reformas, ampliaciones, locales y sistemas livianos."],
                ["Taller propio", "Cortes, laminado ABS, maquinaria y fabricación a medida."],
              ].map(([title, text]) => (
                <div key={title} className="py-7 md:px-8 md:py-4">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-white/55">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6f4ef] py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="section-kicker">Proyectos reales</p>
                <h2 className="section-title mt-4">Trabajos destacados</h2>
              </div>
              <Button asChild variant="outline">
                <Link href="/proyectos">
                  Ver galería completa
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <ProjectGallery limit={9} />
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <p className="section-kicker">Contacto</p>
              <h2 className="section-title mt-4">Tres formas simples de empezar</h2>
            </div>
            <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
              {contacts.map(item => {
                const Icon = item.icon

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group bg-white p-7 transition hover:bg-[#fbfaf6]"
                  >
                    <Icon className="h-7 w-7 text-primary" />
                    <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-gray-400">{item.label}</p>
                    <p className="mt-2 text-lg font-semibold text-secondary group-hover:text-primary">{item.value}</p>
                  </a>
                )
              })}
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
