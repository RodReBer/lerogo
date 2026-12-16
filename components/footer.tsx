"use client"

import Image from "next/image"
import Link from "next/link"
import { Instagram, Mail, MapPin, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useBudgetModal } from "@/contexts/budget-modal-context"
import { services } from "@/data/services"

const companyLinks = [
  { name: "Proyectos", href: "/proyectos" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Trabajá con nosotros", href: "/trabaja-con-nosotros" },
  { name: "Contacto", href: "/contacto" },
]

export default function Footer() {
  const { openBudgetModal } = useBudgetModal()

  return (
    <footer className="bg-secondary text-white">
      <div className="border-b border-white/10">
        <div className="container mx-auto grid gap-8 px-4 py-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="section-kicker text-white">Cotización</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Hablemos de tu obra o mueble a medida</h2>
            <p className="mt-3 max-w-2xl text-white/60">
              Contanos medidas, zona, plazos y materiales. Te respondemos con una orientación clara para avanzar.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button className="bg-primary text-white hover:bg-primary/90" onClick={openBudgetModal}>
              Solicitar presupuesto
            </Button>
            <Button asChild variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white hover:text-secondary">
              <a href="https://wa.me/59895741610" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto grid gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/logo.avif" alt="Lerogo SRL" width={54} height={54} className="h-12 w-12 brightness-0 invert" />
            <div>
              <span className="block text-sm font-semibold tracking-[0.18em]">LEROGO SRL</span>
              <span className="text-xs text-white/45">Montevideo, Uruguay</span>
            </div>
          </Link>
          <p className="mt-6 max-w-sm leading-relaxed text-white/55">
            Más de 30 años combinando carpintería, obra y soluciones a medida para hogares, comercios y proyectos profesionales.
          </p>
          <a
            href="https://www.instagram.com/lerogosrl"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white/65 transition hover:border-primary hover:text-white"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-semibold">Servicios</h3>
          <ul className="mt-5 space-y-2">
            {services.slice(0, 7).map(service => (
              <li key={service.slug}>
                <Link href={`/servicios/${service.slug}`} className="text-sm text-white/55 transition hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="font-semibold">Empresa</h3>
          <ul className="mt-5 space-y-2">
            {companyLinks.map(item => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-white/55 transition hover:text-white">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-semibold">Contacto</h3>
          <ul className="mt-5 space-y-4 text-sm text-white/60">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 flex-none text-primary-light" />
              <span>Vigía 5194, esquina Carlos A. López, Montevideo</span>
            </li>
            <li>
              <a href="tel:+59895741610" className="flex gap-3 transition hover:text-white">
                <Phone className="h-4 w-4 flex-none text-primary-light" />
                <span>+598 95 741 610</span>
              </a>
            </li>
            <li>
              <a href="mailto:administracion@lerogosrl.com" className="flex gap-3 transition hover:text-white">
                <Mail className="h-4 w-4 flex-none text-primary-light" />
                <span>administracion@lerogosrl.com</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-col gap-2 px-4 py-5 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Lerogo SRL. Todos los derechos reservados.</p>
          <p>
            Hecho en Uruguay por{" "}
            <a
              href="https://rodrigorey.info"
              target="_blank"
              rel="noopener"
              className="underline-offset-2 transition hover:text-white hover:underline"
            >
              Rodrigo Rey
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}
