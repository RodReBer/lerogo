"use client"

import Link from "next/link"
import { ArrowRight, BookOpen, MessageCircle } from "lucide-react"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { Button } from "@/components/ui/button"

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f4ef]">
      <Navbar />
      <main className="flex-1">
        <section className="bg-secondary pt-36 pb-20 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
                Recursos Lerogo
              </p>
              <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
                Contenido técnico en preparación
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
                Preferimos no publicar artículos genéricos. Esta sección queda reservada para guías,
                casos y notas propias del equipo de Lerogo.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div className="border-l-4 border-primary bg-white p-8 shadow-sm">
                <BookOpen className="mb-6 h-9 w-9 text-primary" />
                <h2 className="text-2xl font-semibold text-secondary">Sin contenido ficticio</h2>
                <p className="mt-4 leading-relaxed text-gray-600">
                  Los artículos anteriores eran contenido de maqueta. Quedaron fuera de producción
                  para que el sitio muestre solo información real, útil y verificable.
                </p>
              </div>

              <div className="bg-secondary p-8 text-white">
                <MessageCircle className="mb-6 h-9 w-9 text-primary-light" />
                <h2 className="text-2xl font-semibold">¿Tenés una consulta concreta?</h2>
                <p className="mt-4 leading-relaxed text-white/65">
                  El equipo puede asesorarte sobre obra, carpintería, muebles, placares, cortes,
                  laminado ABS y sistemas Steel/Wood Framing.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild className="bg-primary text-white hover:bg-primary/90">
                    <a href="https://wa.me/59895741610" target="_blank" rel="noopener noreferrer">
                      Escribir por WhatsApp
                    </a>
                  </Button>
                  <Link
                    href="/servicios"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white/80 hover:text-white"
                  >
                    Ver servicios
                    <ArrowRight className="h-4 w-4" />
                  </Link>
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
