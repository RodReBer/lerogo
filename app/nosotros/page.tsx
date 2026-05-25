"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"

import Footer from "@/components/footer"
import InstagramButton from "@/components/instagram-button"
import Navbar from "@/components/navbar"
import WhatsAppButton from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { useBudgetModal } from "@/contexts/budget-modal-context"

const timeline = [
  ["1994", "Primeros trabajos", "Carpintería de oficio, herramientas propias y trato directo con cada cliente."],
  ["2000", "Más rubros", "El taller empezó a acompañar reformas, ampliaciones y terminaciones completas."],
  ["2010", "Maquinaria y método", "Más precisión en corte, fabricación e instalación sin perder la lógica artesanal."],
  ["Hoy", "Equipo consolidado", "Carpintería, construcción, Steel/Wood Framing y soluciones comerciales a medida."],
]

const values = [
  "Presupuestos claros y conversaciones honestas",
  "Materiales elegidos según uso real del espacio",
  "Coordinación entre taller, obra e instalación",
  "Entrega cuidada y seguimiento posterior",
]

export default function AboutPage() {
  const { openBudgetModal } = useBudgetModal()

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f4ef]">
      <Navbar />
      <main className="flex-1">
        <section className="relative min-h-[82vh] overflow-hidden bg-secondary text-white">
          <Image src="/contacto.jpeg" alt="Equipo de Lerogo" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-secondary/78" />
          <div className="relative z-10 flex min-h-[82vh] items-end">
            <div className="container mx-auto px-4 pb-16 md:pb-24">
              <p className="section-kicker text-primary-light">1994 - Montevideo, Uruguay</p>
              <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl lg:text-7xl">
                Un taller que creció hacia la obra
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
                Lerogo combina carpintería, construcción y fabricación a medida. La diferencia está en mirar cada proyecto
                desde el uso real, el material correcto y una ejecución bien coordinada.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.9fr_1fr]">
            <div>
              <p className="section-kicker">Historia</p>
              <h2 className="section-title mt-4">Treinta años de oficio aplicado</h2>
              <p className="mt-6 text-lg leading-relaxed text-gray-600">
                La empresa mantiene una forma simple de trabajar: escuchar, medir, proponer y ejecutar. Esa base sirve tanto
                para un mueble puntual como para una reforma o un local comercial.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button className="bg-primary text-white hover:bg-primary/90" onClick={openBudgetModal}>
                  Hablemos de tu proyecto
                </Button>
                <Button asChild variant="outline">
                  <Link href="/proyectos">
                    Ver trabajos
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="border-t border-border">
              {timeline.map(([year, title, description]) => (
                <div key={year} className="grid grid-cols-[88px_1fr] gap-6 border-b border-border py-6">
                  <span className="text-sm font-semibold text-primary">{year}</span>
                  <div>
                    <h3 className="font-semibold text-secondary">{title}</h3>
                    <p className="mt-2 leading-relaxed text-gray-600">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px]">
            <Image src="/services/carpinteria.avif" alt="Carpintería Lerogo" fill className="object-cover" />
          </div>
          <div className="bg-secondary px-6 py-16 text-white md:px-12 lg:px-16">
            <p className="section-kicker text-primary-light">Criterio</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">No todo se resuelve igual</h2>
            <p className="mt-6 max-w-xl leading-relaxed text-white/60">
              Una cocina, un placard, un local o una estructura liviana tienen exigencias distintas. Por eso el equipo define
              materiales, herrajes, terminaciones y tiempos según el proyecto, no según una receta.
            </p>
            <div className="mt-10 space-y-4">
              {values.map(value => (
                <div key={value} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-primary-light" />
                  <span className="text-white/75">{value}</span>
                </div>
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
