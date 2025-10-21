"use client"

import Image from "next/image"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ContactForm from "@/components/contact-form"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { PageHero } from "@/components/page-hero"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <PageHero 
          title="Contacto"
          subtitle="Estamos listos para ayudarte con tu próximo proyecto"
          image="/placeholder.svg?height=800&width=1920"
        />

        {/* Contact Info + Form */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Contact Info */}
              <div>
                <h2 className="text-4xl font-bold mb-6">Información de Contacto</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-10">
                  Contáctanos para obtener más información sobre nuestros servicios o para solicitar un presupuesto
                  personalizado.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start group">
                    <div className="flex-shrink-0">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Phone className="h-7 w-7 text-primary" />
                      </div>
                    </div>
                    <div className="ml-6">
                      <h3 className="text-xl font-semibold mb-1">Teléfono</h3>
                      <p className="text-gray-600">
                        <a href="https://wa.me/59895741610" className="hover:text-primary transition-colors text-lg">095 741 610</a>
                      </p>
                      <p className="text-gray-500 text-sm mt-1">Lunes a Viernes de 8:00 a 18:00</p>
                    </div>
                  </div>

                  <div className="flex items-start group">
                    <div className="flex-shrink-0">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Mail className="h-7 w-7 text-primary" />
                      </div>
                    </div>
                    <div className="ml-6">
                      <h3 className="text-xl font-semibold mb-1">Email</h3>
                      <p className="text-gray-600">
                        <a href="mailto:info@lerogo.com" className="hover:text-primary transition-colors text-lg">info@lerogo.com</a>
                      </p>
                      <p className="text-gray-500 text-sm mt-1">Respondemos en menos de 24 horas</p>
                    </div>
                  </div>

                  <div className="flex items-start group">
                    <div className="flex-shrink-0">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <MapPin className="h-7 w-7 text-primary" />
                      </div>
                    </div>
                    <div className="ml-6">
                      <h3 className="text-xl font-semibold mb-1">Dirección</h3>
                      <p className="text-gray-600 text-lg">Vigía 5194, esquina Carlos A López</p>
                      <p className="text-gray-500 text-sm mt-1">Montevideo, Uruguay</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium">Horario de Atención</h3>
                      <p className="mt-1 text-gray-600">Lunes a Viernes: 8:00 - 18:00</p>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="mt-8 overflow-hidden rounded-lg">
                  <div className="aspect-w-16 aspect-h-9 h-64 w-full">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0168878895474!2d-58.38375908417541!3d-34.60373446500075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccac630121623%3A0x53386f2ac88991a9!2sAv.%209%20de%20Julio%20s%2Fn%2C%20C1043%20CABA!5e0!3m2!1ses-419!2sar!4v1637260965169!5m2!1ses-419!2sar"
                      width="600"
                      height="450"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      className="h-full w-full"
                      title="Ubicación de Lerogo"
                    ></iframe>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold">Envíanos un mensaje</h2>
                <p className="mt-4 text-lg text-gray-600">
                  Completa el formulario y nos pondremos en contacto contigo lo antes posible.
                </p>

                <div className="mt-8">
                  <ContactForm />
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
