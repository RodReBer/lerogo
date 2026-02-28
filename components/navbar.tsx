"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronDown, ChevronRight, ArrowRight } from "lucide-react"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import { useBudgetModal } from "@/contexts/budget-modal-context"
import { services } from "@/data/services"

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const [hoveredService, setHoveredService] = useState<number>(0)
  const pathname = usePathname()
  const isHomePage = pathname === "/"
  const { openBudgetModal } = useBudgetModal()
  const megaMenuRef = useRef<HTMLDivElement>(null)
  const megaMenuTriggerRef = useRef<HTMLButtonElement>(null)

  const navigation = [
    { name: "Inicio", href: "/" },
    { name: "Proyectos", href: "/proyectos" },
    { name: "Nosotros", href: "/nosotros" },
    { name: "Trabaja con Nosotros", href: "/trabaja-con-nosotros" },
    { name: "Contacto", href: "/contacto" },
  ]

  // Close mega menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        megaMenuRef.current &&
        !megaMenuRef.current.contains(event.target as Node) &&
        megaMenuTriggerRef.current &&
        !megaMenuTriggerRef.current.contains(event.target as Node)
      ) {
        setMegaMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Close mega menu on route change
  useEffect(() => {
    setMegaMenuOpen(false)
    setMobileMenuOpen(false)
  }, [pathname])

  return (
    <header className={`${isHomePage ? "absolute" : "sticky bg-secondary"} inset-x-0 top-0 z-50`}>
      <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5 group">
            <span className="sr-only">Lerogo</span>
            <div className="relative overflow-hidden">
              <Image
                src="/logo.avif"
                alt="Logo Lerogo"
                width={100}
                height={40}
                className="h-10 w-auto transition-transform duration-300 group-hover:scale-105 brightness-0 invert"
              />
            </div>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Abrir menú principal</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-x-1">
          {/* Home link */}
          <Link
            href="/"
            className={`
              px-4 py-2 rounded-lg text-sm font-semibold leading-6 text-white 
              hover:bg-white/10 transition-colors
              ${pathname === "/" ? "bg-white/10" : ""}
            `}
          >
            Inicio
          </Link>

          {/* Servicios Mega Menu Trigger */}
          <div className="relative">
            <button
              ref={megaMenuTriggerRef}
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className={`
                flex items-center gap-1 px-4 py-2 rounded-lg
                text-sm font-semibold leading-6 text-white 
                hover:bg-white/10 transition-all
                ${megaMenuOpen ? "bg-white/10" : ""}
              `}
            >
              Servicios
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${megaMenuOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Mega Menu */}
            <div
              ref={megaMenuRef}
              className={`
                absolute top-full left-1/2 -translate-x-1/2 mt-4
                w-[800px] max-w-[90vw]
                bg-white rounded-2xl shadow-2xl
                border border-gray-100
                transition-all duration-300 origin-top
                ${megaMenuOpen
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-0 scale-95 -translate-y-4 pointer-events-none"
                }
              `}
            >
              <div className="grid grid-cols-5 gap-0">
                {/* Services List */}
                <div className="col-span-2 p-6 border-r border-gray-100">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                    Nuestros Servicios
                  </div>
                  <div className="space-y-1">
                    {services.map((service, index) => (
                      <Link
                        key={service.slug}
                        href={`/servicios/${service.slug}`}
                        className={`
                          flex items-center justify-between p-3 rounded-xl
                          transition-all duration-200
                          ${hoveredService === index
                            ? "bg-primary/10 text-primary"
                            : "text-gray-700 hover:bg-gray-50"
                          }
                        `}
                        onMouseEnter={() => setHoveredService(index)}
                      >
                        <span className="font-medium">{service.title}</span>
                        <ChevronRight className={`
                          h-4 w-4 transition-all duration-200
                          ${hoveredService === index ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}
                        `} />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Preview Panel */}
                <div className="col-span-3 p-6 bg-gray-50/50 rounded-r-2xl">
                  <div className="h-full flex flex-col">
                    {/* Service Preview */}
                    <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-gray-200">
                      <Image
                        src={services[hoveredService]?.image || "/placeholder.svg?height=300&width=500"}
                        alt={services[hoveredService]?.title || "Servicio"}
                        fill
                        className="object-cover transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white text-xl font-bold">
                          {services[hoveredService]?.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed flex-1">
                      {services[hoveredService]?.description}
                    </p>

                    {/* CTA */}
                    <Link
                      href={`/servicios/${services[hoveredService]?.slug}`}
                      className="
                        inline-flex items-center gap-2 mt-4
                        text-primary font-semibold text-sm
                        hover:gap-3 transition-all
                      "
                    >
                      Ver detalles
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t border-gray-100 p-4 bg-gray-50/80 rounded-b-2xl">
                <div className="flex items-center justify-between">
                  <Link
                    href="/servicios"
                    className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
                  >
                    Ver todos los servicios →
                  </Link>
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-white"
                    onClick={() => {
                      setMegaMenuOpen(false)
                      openBudgetModal()
                    }}
                  >
                    Solicitar Presupuesto
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Other navigation items */}
          {navigation.slice(1).map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`
                px-4 py-2 rounded-lg text-sm font-semibold leading-6 text-white 
                hover:bg-white/10 transition-colors
                ${pathname === item.href ? "bg-white/10" : ""}
              `}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Button
            className="
              bg-primary hover:bg-primary/90 text-white 
              px-6 py-5 font-semibold
              transition-all duration-300
              hover:shadow-glow-primary
            "
            onClick={openBudgetModal}
          >
            Solicitar Presupuesto
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`
          fixed inset-0 z-50 
          transition-all duration-500
          ${mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
      >
        {/* Backdrop */}
        <div
          className={`
            absolute inset-0 bg-secondary/80 backdrop-blur-sm
            transition-opacity duration-500
            ${mobileMenuOpen ? "opacity-100" : "opacity-0"}
          `}
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Panel */}
        <div
          className={`
            fixed inset-y-0 right-0 w-full max-w-sm
            bg-white shadow-2xl
            transition-transform duration-500 ease-out
            ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                <Image src="/logo.avif" alt="Logo Lerogo" width={100} height={40} className="h-10 w-auto" />
              </Link>
              <button
                type="button"
                className="rounded-full p-2 text-gray-500 hover:bg-gray-100 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-6 px-6">
              <div className="space-y-1">
                <Link
                  href="/"
                  className={`
                    block px-4 py-3 rounded-xl font-semibold
                    transition-colors
                    ${pathname === "/" ? "bg-primary/10 text-primary" : "text-gray-900 hover:bg-gray-50"}
                  `}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Inicio
                </Link>

                {/* Mobile Servicios Accordion */}
                <div className="py-2">
                  <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Servicios
                  </div>
                  <div className="space-y-1 ml-2">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/servicios/${service.slug}`}
                        className="
                          block px-4 py-2.5 rounded-lg
                          text-gray-600 hover:bg-gray-50 hover:text-primary
                          transition-colors
                        "
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>

                {navigation.slice(1).map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                      block px-4 py-3 rounded-xl font-semibold
                      transition-colors
                      ${pathname === item.href ? "bg-primary/10 text-primary" : "text-gray-900 hover:bg-gray-50"}
                    `}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg font-semibold"
                onClick={() => {
                  setMobileMenuOpen(false)
                  openBudgetModal()
                }}
              >
                Solicitar Presupuesto
              </Button>
              <p className="text-center text-sm text-gray-500 mt-4">
                <a href="https://wa.me/59895741610" className="hover:text-primary transition-colors">
                  +598 95 741 610
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
