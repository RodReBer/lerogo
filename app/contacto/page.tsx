"use client"

import Image from "next/image"
import Link from "next/link"
import { Mail, Phone, MapPin, Clock, MessageCircle, Instagram, ArrowRight, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ContactForm from "@/components/contact-form"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

const contactMethods = [
  {
    icon: Phone,
    title: "Llamanos",
    description: "Lun - Vie: 8:00 - 18:00",
    value: "+598 95 741 610",
    href: "tel:+59895741610",
    primary: false,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Respuesta inmediata",
    value: "Escribinos ahora",
    href: "https://wa.me/59895741610",
    primary: true,
  },
  {
    icon: Mail,
    title: "Email",
    description: "Respuesta en 24hs",
    value: "administracion@lerogosrl.com",
    href: "mailto:administracion@lerogosrl.com",
    primary: false,
  },
]

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">

        {/* Split Screen Hero + Form */}
        <section className="min-h-screen grid lg:grid-cols-2">
          {/* Left - Info */}
          <div className="bg-secondary relative overflow-hidden flex items-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
            </div>

            <div className="relative z-10 px-8 lg:px-16 py-24 w-full">
              <AnimateOnScroll animation="fadeInUp">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-6">
                  Contacto
                </span>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fadeInUp" delay={100}>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
                  Hablemos de tu <span className="text-primary">proyecto</span>
                </h1>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fadeInUp" delay={200}>
                <p className="text-xl text-white/70 mb-12 max-w-lg leading-relaxed">
                  Estamos listos para ayudarte a crear el espacio que siempre soñaste.
                  Contáctanos y recibí un presupuesto personalizado.
                </p>
              </AnimateOnScroll>

              {/* Contact Methods */}
              <div className="space-y-4 mb-12">
                {contactMethods.map((method, index) => (
                  <AnimateOnScroll key={method.title} animation="slideInLeft" delay={300 + index * 100}>
                    <a
                      href={method.href}
                      target={method.href.startsWith("http") ? "_blank" : undefined}
                      rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={`
                        flex items-center gap-5 p-5 rounded-2xl transition-all duration-300 group
                        ${method.primary
                          ? "bg-primary hover:bg-primary/90"
                          : "bg-white/5 hover:bg-white/10 border border-white/10"
                        }
                      `}
                    >
                      <div className={`
                        w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0
                        ${method.primary ? "bg-white/20" : "bg-white/10"}
                      `}>
                        <method.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold ${method.primary ? "text-white" : "text-white"}`}>
                          {method.title}
                        </h3>
                        <p className={method.primary ? "text-white/70" : "text-white/50"}>
                          {method.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-white">
                          {method.value}
                        </span>
                        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform text-white" />
                      </div>
                    </a>
                  </AnimateOnScroll>
                ))}
              </div>

              {/* Location Card */}
              <AnimateOnScroll animation="fadeIn" delay={600}>
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">Visitanos</h3>
                      <p className="text-white/70">Vigía 5194, esquina Carlos A López</p>
                      <p className="text-white/50 text-sm">Montevideo, Uruguay</p>
                    </div>
                  </div>
                  <div className="mt-4 h-64 rounded-xl overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3272.5375462098126!2d-56.15961692396057!3d-34.85661147284439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959f8166c51a2f51%3A0x5aad1beb61e58aee!2sVig%C3%ADa%205194%2C%2011400%20Montevideo%2C%20Departamento%20de%20Montevideo!5e0!3m2!1ses!2suy!4v1705306123456!5m2!1ses!2suy"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Ubicación de Lerogo"
                    />
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Social */}
              <AnimateOnScroll animation="fadeIn" delay={700}>
                <div className="mt-8 flex items-center gap-4">
                  <span className="text-white/50 text-sm">Síguenos:</span>
                  <a
                    href="https://www.instagram.com/lerogosrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-primary flex items-center justify-center text-white/60 hover:text-white transition-all"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                </div>
              </AnimateOnScroll>
            </div>
          </div>

          {/* Right - Form */}
          <div className="bg-white flex items-center">
            <div className="px-8 lg:px-16 py-24 w-full max-w-xl mx-auto">
              <AnimateOnScroll animation="fadeInUp">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Send className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-secondary">Envianos un mensaje</h2>
                    <p className="text-gray-500 text-sm">Respuesta en menos de 24 horas</p>
                  </div>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fadeIn" delay={200}>
                <ContactForm />
              </AnimateOnScroll>

              {/* Trust Indicators */}
              <AnimateOnScroll animation="fadeIn" delay={400}>
                <div className="mt-10 pt-8 border-t border-gray-100">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-secondary">30+</div>
                      <div className="text-xs text-gray-500">Años</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">500+</div>
                      <div className="text-xs text-gray-500">Proyectos</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-secondary">98%</div>
                      <div className="text-xs text-gray-500">Satisfacción</div>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </section>

        {/* Schedule Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <AnimateOnScroll animation="fadeInUp">
                <div className="bg-white rounded-2xl p-8 shadow-lg flex flex-col md:flex-row items-center gap-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-bold text-secondary mb-2">Horarios de Atención</h3>
                    <div className="flex flex-wrap justify-center md:justify-start gap-6 text-gray-600">
                      <div>
                        <span className="font-medium">Lun - Vie:</span> 8:00 - 18:00
                      </div>
                      <div>
                        <span className="font-medium">Sábados:</span> 9:00 - 13:00
                      </div>
                      <div>
                        <span className="font-medium">Domingos:</span> Cerrado
                      </div>
                    </div>
                  </div>
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-white"
                    asChild
                  >
                    <a href="https://wa.me/59895741610" target="_blank" rel="noopener noreferrer">
                      WhatsApp 24/7
                    </a>
                  </Button>
                </div>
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
