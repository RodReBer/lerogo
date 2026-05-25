"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useBudgetModal } from "@/contexts/budget-modal-context"
import { services } from "@/data/services"

const navigation = [
  { name: "Inicio", href: "/" },
  { name: "Proyectos", href: "/proyectos" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Trabajá con nosotros", href: "/trabaja-con-nosotros" },
  { name: "Contacto", href: "/contacto" },
]

export default function Navbar() {
  const pathname = usePathname()
  const { openBudgetModal } = useBudgetModal()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const isHome = pathname === "/"

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [pathname])

  return (
    <header className={`${isHome ? "absolute" : "sticky bg-secondary"} inset-x-0 top-0 z-50 border-b border-white/10`}>
      <nav className="container mx-auto flex h-20 items-center justify-between px-4" aria-label="Principal">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.avif"
            alt="Lerogo SRL"
            width={48}
            height={48}
            className="h-11 w-11 object-contain brightness-0 invert"
            priority
          />
          <div className="hidden leading-tight text-white sm:block">
            <span className="block text-sm font-semibold tracking-[0.18em]">LEROGO SRL</span>
            <span className="block text-xs text-white/55">Carpintería y construcción</span>
          </div>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 text-sm font-medium text-white/75 transition hover:text-white ${
                pathname === item.href ? "text-white" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}

          <div className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen(open => !open)}
              className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-white/75 transition hover:text-white"
            >
              Servicios
              <ChevronDown className={`h-4 w-4 transition ${servicesOpen ? "rotate-180" : ""}`} />
            </button>

            {servicesOpen && (
              <div className="absolute right-0 mt-4 w-[520px] border border-black/10 bg-white p-5 shadow-xl">
                <div className="grid grid-cols-2 gap-2">
                  {services.map(service => (
                    <Link
                      key={service.slug}
                      href={`/servicios/${service.slug}`}
                      className="group block border border-transparent p-4 transition hover:border-primary/20 hover:bg-[#f6f4ef]"
                    >
                      <span className="block text-sm font-semibold text-secondary group-hover:text-primary">
                        {service.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-gray-500">
                        {service.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="hidden lg:block">
          <Button className="bg-primary text-white hover:bg-primary/90" onClick={openBudgetModal}>
            Solicitar presupuesto
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center text-white lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú"
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-secondary text-white lg:hidden">
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo.avif" alt="Lerogo SRL" width={44} height={44} className="h-10 w-10 brightness-0 invert" />
              <span className="text-sm font-semibold tracking-[0.18em]">LEROGO SRL</span>
            </Link>
            <button type="button" onClick={() => setMobileOpen(false)} aria-label="Cerrar menú">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="h-[calc(100vh-5rem)] overflow-y-auto px-5 py-6">
            <div className="space-y-1">
              {navigation.map(item => (
                <Link key={item.href} href={item.href} className="block border-b border-white/10 py-4 text-lg">
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Servicios</p>
              <div className="grid gap-2">
                {services.map(service => (
                  <Link
                    key={service.slug}
                    href={`/servicios/${service.slug}`}
                    className="block bg-white/5 px-4 py-3 text-sm text-white/80"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            <Button className="mt-8 w-full bg-primary py-6 text-white hover:bg-primary/90" onClick={openBudgetModal}>
              Solicitar presupuesto
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
