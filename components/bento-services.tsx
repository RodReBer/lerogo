"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Hammer, Building2, Sofa, DoorClosed, Scissors, Layers, Home, Store } from "lucide-react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

// Mapa de iconos para los servicios
const iconMap: Record<string, any> = {
    Hammer,
    Building2,
    Sofa,
    DoorClosed,
    Scissors,
    Layers,
    Home,
    Store,
}

interface Service {
    title: string
    description: string
    icon?: string
    slug: string
    image?: string
}

interface BentoServicesProps {
    services: Service[]
    title?: string
    subtitle?: string
}

/**
 * Sección de servicios con diseño Bento Grid.
 * Cards de diferentes tamaños para crear un layout más interesante y dinámico.
 */
export function BentoServices({
    services,
    title = "Nuestros Servicios",
    subtitle = "Soluciones integrales en carpintería y construcción para todo tipo de proyectos",
}: BentoServicesProps) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

    // Definir el layout: algunos servicios ocupan más espacio
    const getGridClass = (index: number) => {
        // Primer y cuarto servicio son más grandes
        if (index === 0) return "md:col-span-2 md:row-span-2"
        if (index === 3) return "md:col-span-2"
        return ""
    }

    const getCardHeight = (index: number) => {
        if (index === 0) return "h-full" // Featured card takes full height of row-span-2
        if (index === 3) return "min-h-[200px] md:min-h-[280px]"
        if (index >= 4 && index <= 7) return "min-h-[280px] md:min-h-[320px]" // Última fila - altura uniforme más alta
        return "min-h-[200px] md:min-h-[250px]"
    }

    return (
        <section className="py-24 bg-primary/5">
            <div className="container mx-auto px-4">
                {/* Header */}
                <AnimateOnScroll animation="fade-in-up" className="text-center mb-16">
                    <span className="inline-block px-4 py-2 bg-primary/5 text-primary text-sm font-semibold rounded-full mb-4">
                        Lo que hacemos
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary mb-6">
                        {title}
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        {subtitle}
                    </p>
                </AnimateOnScroll>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {services.slice(0, 8).map((service, index) => {
                        const IconComponent = iconMap[service.icon || "Hammer"]
                        const isHovered = hoveredIndex === index
                        const isFeatured = index === 0

                        return (
                            <AnimateOnScroll
                                key={service.slug}
                                animation="fade-in-up"
                                delay={index * 100}
                                className={`${getGridClass(index)}`}
                            >
                                <Link href={`/servicios/${service.slug}`}>
                                    <div
                                        className={`
                      group relative overflow-hidden rounded-3xl
                      ${getCardHeight(index)}
                      bg-white border border-primary/40
                      transition-all duration-500 ease-out
                      hover:shadow-2xl hover:border-primary/20
                      cursor-pointer 
                    `}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                    >
                                        {/* Background Image - visible with low opacity, full on hover */}
                                        <div
                                            className={`
                        absolute inset-0 bg-cover bg-center
                        transition-all duration-700 ease-out
                        ${isHovered ? "opacity-100 scale-105" : "opacity-40 scale-100"}
                      `}
                                            style={{
                                                backgroundImage: `url(${service.image || "/placeholder.svg?height=400&width=600"})`,
                                            }}
                                        />

                                        {/* Gradient overlay - always visible, stronger on hover */}
                                        <div
                                            className={`
                        absolute inset-0 transition-all duration-500
                        ${isHovered
                                                    ? "bg-gradient-to-t from-secondary/95 via-secondary/80 to-secondary/40"
                                                    : "bg-gradient-to-t from-white/95 via-white/80 to-white/60"
                                                }
                      `}
                                        />

                                        {/* Content */}
                                        <div className="relative h-full p-6 md:p-8 flex flex-col">
                                            {/* Number */}
                                            <span
                                                className={`
                          absolute top-4 right-4 text-7xl md:text-8xl font-bold
                          transition-all duration-500
                          ${isHovered ? "text-white/10" : "text-gray-100"}
                        `}
                                            >
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            {/* Icon */}
                                            <div
                                                className={`
                          flex items-center justify-center
                          w-14 h-14 rounded-2xl mb-auto
                          transition-all duration-500
                          ${isHovered
                                                        ? "bg-white/20 backdrop-blur-sm"
                                                        : "bg-primary/10"
                                                    }
                        `}
                                            >
                                                {IconComponent && (
                                                    <IconComponent
                                                        className={`
                              w-7 h-7 transition-colors duration-500
                              ${isHovered ? "text-white" : "text-primary"}
                            `}
                                                    />
                                                )}
                                            </div>

                                            {/* Text */}
                                            <div className="mt-auto">
                                                <h3
                                                    className={`
                            text-xl md:text-2xl font-bold mb-2
                            transition-colors duration-500
                            ${isHovered ? "text-white" : "text-secondary"}
                          `}
                                                >
                                                    {service.title}
                                                </h3>

                                                {/* Description - only on larger cards or hover */}
                                                <p
                                                    className={`
                            text-sm md:text-base leading-relaxed
                            transition-all duration-500
                            ${isFeatured ? "block" : "hidden md:block"}
                            ${isHovered ? "text-white/80" : "text-gray-600"}
                          `}
                                                >
                                                    {service.description}
                                                </p>

                                                {/* Arrow Link */}
                                                <div
                                                    className={`
                            flex items-center gap-2 mt-4
                            text-sm font-semibold
                            transition-all duration-500
                            ${isHovered
                                                            ? "text-white translate-x-0 opacity-100"
                                                            : "text-primary -translate-x-2 opacity-0 md:translate-x-0 md:opacity-100"
                                                        }
                          `}
                                                >
                                                    Ver más
                                                    <ArrowRight
                                                        className={`
                              w-4 h-4 transition-transform duration-300
                              ${isHovered ? "translate-x-1" : "translate-x-0"}
                            `}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Decorative corner */}
                                        <div
                                            className={`
                        absolute bottom-0 right-0 w-24 h-24
                        transition-all duration-500
                        ${isHovered ? "opacity-100" : "opacity-0"}
                      `}
                                        >
                                            <svg
                                                viewBox="0 0 100 100"
                                                className="w-full h-full text-white/10"
                                                fill="currentColor"
                                            >
                                                <polygon points="100,100 100,0 0,100" />
                                            </svg>
                                        </div>
                                    </div>
                                </Link>
                            </AnimateOnScroll>
                        )
                    })}
                </div>

                {/* Ver todos link */}
                <AnimateOnScroll animation="fade-in-up" delay={800} className="text-center mt-12">
                    <Link
                        href="/servicios"
                        className="
              inline-flex items-center gap-3 
              px-8 py-4 rounded-full
              bg-secondary text-white
              font-semibold text-lg
              transition-all duration-300
              hover:bg-primary hover:shadow-glow-primary
              group
            "
                    >
                        Ver todos los servicios
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </AnimateOnScroll>
            </div>
        </section>
    )
}

export default BentoServices
