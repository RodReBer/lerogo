"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram, MapPin, Phone, Mail, Clock, ArrowRight, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useBudgetModal } from "@/contexts/budget-modal-context"

const services = [
  { name: "Carpintería", href: "/servicios/carpinteria" },
  { name: "Construcción", href: "/servicios/construccion" },
  { name: "Muebles", href: "/servicios/muebles" },
  { name: "Placares", href: "/servicios/placares" },
  { name: "Cortes a Medida", href: "/servicios/cortes-a-medida" },
  { name: "Laminado ABS", href: "/servicios/laminado-abs" },
  { name: "Steel Framing", href: "/servicios/steel-framing" },
  { name: "Wood Framing", href: "/servicios/wood-framing" },
]

const company = [
  { name: "Sobre Nosotros", href: "/nosotros" },
  { name: "Proyectos", href: "/proyectos" },
  { name: "Trabaja con Nosotros", href: "/trabaja-con-nosotros" },
  { name: "Contacto", href: "/contacto" },
]

export default function Footer() {
  const { openBudgetModal } = useBudgetModal()

  return (
    <footer className="bg-secondary">
      {/* CTA Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary/80 p-8 lg:p-12">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  ¿Tenés un proyecto en mente?
                </h2>
                <p className="text-white/80 text-lg">
                  Contáctanos y hagamos realidad tu idea. Presupuestos sin compromiso.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-white hover:bg-white/90 text-primary font-semibold px-8"
                  onClick={openBudgetModal}
                >
                  Solicitar Presupuesto
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  className="bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold"
                  asChild
                >
                  <a href="https://wa.me/59895741610" target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.avif"
                alt="Logo Lerogo"
                width={140}
                height={56}
                className="h-14 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-6 text-gray-400 leading-relaxed">
              Más de 30 años construyendo espacios únicos. Carpintería, construcción
              y muebles a medida con tecnología de última generación.
            </p>

            {/* Social */}
            <div className="mt-8 flex gap-4">
              <a
                href="https://www.instagram.com/lerogosrl"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-white/5 hover:bg-primary flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 group"
              >
                <Instagram className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-lg mb-6">Servicios</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-primary transition-colors" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-lg mb-6">Empresa</h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-primary transition-colors" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-lg mb-6">Contacto</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Montevideo, Uruguay</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+59895741610"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>+598 95 741 610</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:administracion@lerogosrl.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>administracion@lerogosrl.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p>Lun - Vie: 8:00 - 18:00</p>
                  <p>Sábados: 9:00 - 13:00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm flex items-center gap-1">
              © {new Date().getFullYear()} Lerogo. Hecho por Rodrigo Rey en Uruguay
            </p>
            <div className="flex gap-6">
              <Link href="/terminos" className="text-gray-500 hover:text-white text-sm transition-colors">
                Términos
              </Link>
              <Link href="/privacidad" className="text-gray-500 hover:text-white text-sm transition-colors">
                Privacidad
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
