"use client"

import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ContactForm from "@/components/contact-form"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"

const contactMethods = [
  {
    icon: Phone,
    title: "Llamanos",
    description: "Lun a vie, 8:00 a 18:00",
    value: "+598 95 741 610",
    href: "tel:+59895741610",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Para coordinar medidas, fotos o visitas",
    value: "Escribinos",
    href: "https://wa.me/59895741610",
  },
  {
    icon: Mail,
    title: "Email",
    description: "Para presupuestos y documentación",
    value: "administracion@lerogosrl.com",
    href: "mailto:administracion@lerogosrl.com",
  },
]

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f4ef]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-secondary pt-36 pb-20 text-white">
          <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.85fr_1fr] lg:items-end">
            <div>
              <p className="section-kicker text-primary-light">Contacto</p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">
                Contanos qué necesitás resolver
              </h1>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-white/65">
              Si tenés fotos, medidas o planos, mandalos por WhatsApp o en el formulario.
              Respondemos con una orientación clara para avanzar.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[0.8fr_1fr]">
            <div className="space-y-5">
              {contactMethods.map(method => {
                const Icon = method.icon

                return (
                  <a
                    key={method.title}
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex gap-5 bg-white p-6 shadow-sm transition hover:bg-[#fbfaf6]"
                  >
                    <div className="flex h-12 w-12 flex-none items-center justify-center bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="font-semibold text-secondary">{method.title}</h2>
                      <p className="mt-1 text-sm text-gray-500">{method.description}</p>
                      <p className="mt-3 text-sm font-semibold text-primary">{method.value}</p>
                    </div>
                  </a>
                )
              })}

              <div className="bg-secondary p-6 text-white">
                <MapPin className="h-7 w-7 text-primary-light" />
                <h2 className="mt-5 font-semibold">Taller y oficina</h2>
                <p className="mt-2 text-white/65">Vigía 5194, esquina Carlos A. López, Montevideo</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Vig%C3%ADa%205194%20Montevideo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-primary-light hover:text-white"
                >
                  Abrir en Google Maps
                </a>
              </div>

              <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
                <div className="bg-white p-5">
                  <Clock className="h-6 w-6 text-primary" />
                  <p className="mt-3 text-sm font-semibold text-secondary">Horarios</p>
                  <p className="mt-1 text-sm text-gray-500">Lun a vie: 8:00 - 18:00</p>
                  <p className="text-sm text-gray-500">Sábados: 9:00 - 13:00</p>
                </div>
                <a
                  href="https://www.instagram.com/lerogosrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-5 transition hover:bg-[#fbfaf6]"
                >
                  <Instagram className="h-6 w-6 text-primary" />
                  <p className="mt-3 text-sm font-semibold text-secondary">Instagram</p>
                  <p className="mt-1 text-sm text-gray-500">@lerogosrl</p>
                </a>
              </div>
            </div>

            <div className="bg-white p-6 shadow-sm md:p-8">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-primary/10 text-primary">
                  <Send className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-secondary">Enviar consulta</h2>
                  <p className="text-sm text-gray-500">Respuesta por email o teléfono.</p>
                </div>
              </div>
              <ContactForm />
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
