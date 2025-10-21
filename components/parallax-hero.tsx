"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useBudgetModal } from "@/contexts/budget-modal-context"

interface ParallaxHeroProps {
  title?: string
  subtitle?: string
  description?: string
  primaryButtonText?: string
  primaryButtonLink?: string
  secondaryButtonText?: string
  backgroundImage?: string
  secondaryButton?: React.ReactNode
}

export default function ParallaxHero({
  title = "Lerogo",
  subtitle = "Carpintería y Construcción",
  description = "Somos expertos en carpintería, construcción, muebles a medida, placares, cortes a medida y laminado con ABS. Realizamos locales a nuevo, trabajos en Yeso Steel framing con maquinaria de última generación. Calidad y excelencia en cada detalle.",
  primaryButtonText = "Nuestros Proyectos",
  primaryButtonLink = "/proyectos",
  secondaryButtonText = "Contáctanos",
  backgroundImage = "https://viviendasllaveenmano.com/wp-content/uploads/2023/11/ingeniero-civil-gerente-trabajadores-construccion-tableta-digital-planos-hablando-planeando-sobre-sitio-construccion-concepto-trabajo-equipo-cooperacion.jpg",
  secondaryButton,
}: ParallaxHeroProps) {
  const { openBudgetModal } = useBudgetModal()
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const toggleVisibility = () => {
      if (heroRef.current) {
        // Solo aplicar el efecto si el elemento está visible
        const rect = heroRef.current.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setScrollY(window.scrollY)
        }
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  // Calcular la posición de parallax solo para la imagen de fondo
  const backgroundPosition = `50% ${50 + scrollY * 0.1}%`

  return (
    <section ref={heroRef} className="relative overflow-hidden" style={{ height: "100vh" }}>
      {/* Imagen de fondo con efecto parallax */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundPosition,
          transform: `translateY(${scrollY * 0.05}px)`,
        }}
      />

      {/* Capa de overlay estática (sin transformación) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 to-black/30" />

      {/* Contenido */}
      <div
        className="container relative z-20 mx-auto px-4 py-32 sm:px-6 lg:flex lg:h-screen lg:items-center lg:px-8"
        style={{ transform: `translateY(${scrollY * 0.05}px)` }}
      >
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
            <span className="block">{title}</span>
            <span className="block text-primary-light">{subtitle}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-gray-300">{description}</p>
          <div className="mt-10 flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Link href={primaryButtonLink}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                {primaryButtonText}
              </Button>
            </Link>
            {secondaryButton || (
              <Button
                size="lg"
                variant="outline"
                className="bg-white text-secondary border-white hover:bg-white/90"
                onClick={openBudgetModal}
              >
                {secondaryButtonText}
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Elemento decorativo en la parte inferior (sin efecto parallax) */}
      <div className="absolute bottom-0 left-0 right-0 z-10 h-24 bg-gradient-to-t from-black to-transparent" />
    </section>
  )
}
