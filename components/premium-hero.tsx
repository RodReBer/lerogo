"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useBudgetModal } from "@/contexts/budget-modal-context"
import { ArrowRight, ChevronDown } from "lucide-react"

interface PremiumHeroProps {
    title?: string
    subtitle?: string
    description?: string
    primaryButtonText?: string
    primaryButtonLink?: string
    secondaryButtonText?: string
    backgroundImage?: string
    showScrollIndicator?: boolean
}

/**
 * Hero Section Premium con animaciones de entrada escalonadas,
 * parallax multicapa y efectos visuales únicos.
 */
export function PremiumHero({
    title = "Lerogo",
    subtitle = "Carpintería y Construcción",
    description = "Somos expertos en carpintería, construcción, muebles a medida, placares, cortes a medida y laminado con ABS. Realizamos locales a nuevo, trabajos en Yeso Steel framing con maquinaria de última generación.",
    primaryButtonText = "Nuestros Proyectos",
    primaryButtonLink = "/proyectos",
    secondaryButtonText = "Solicitar Presupuesto",
    backgroundImage = "/hero.avif",
    showScrollIndicator = true,
}: PremiumHeroProps) {
    const { openBudgetModal } = useBudgetModal()
    const [scrollY, setScrollY] = useState(0)
    const [smoothScrollY, setSmoothScrollY] = useState(0)
    const heroRef = useRef<HTMLDivElement>(null)
    const animationFrameRef = useRef<number | undefined>(undefined)

    useEffect(() => {
        const handleScroll = () => {
            if (heroRef.current) {
                const rect = heroRef.current.getBoundingClientRect()
                if (rect.bottom > 0) {
                    setScrollY(window.scrollY)
                }
            }
        }

        // Smooth interpolation for parallax
        const smoothScroll = () => {
            setSmoothScrollY(prev => {
                const diff = scrollY - prev
                const newValue = prev + diff * 0.08 // Lerp factor - lower = smoother
                return Math.abs(diff) < 0.1 ? scrollY : newValue
            })
            animationFrameRef.current = requestAnimationFrame(smoothScroll)
        }

        window.addEventListener("scroll", handleScroll, { passive: true })
        animationFrameRef.current = requestAnimationFrame(smoothScroll)

        return () => {
            window.removeEventListener("scroll", handleScroll)
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
        }
    }, [scrollY])

    const scrollToContent = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
        })
    }

    return (
        <section
            ref={heroRef}
            className="relative min-h-screen overflow-hidden bg-secondary"
        >
            {/* Background Image with Parallax */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    transform: `translate3d(0, ${smoothScrollY * 0.2}px, 0)`,
                    willChange: 'transform',
                }}
            >
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${backgroundImage})` }}
                />
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/70 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-secondary/30" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden">
                {/* Floating shapes */}
                <div
                    className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-float"
                    style={{ animationDelay: "0s" }}
                />
                <div
                    className="absolute bottom-1/3 right-1/3 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-float"
                    style={{ animationDelay: "1.5s" }}
                />

                {/* Diagonal lines */}
                <svg
                    className="absolute top-0 right-0 w-1/2 h-full opacity-5"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                >
                    <line x1="0" y1="100" x2="100" y2="0" stroke="white" strokeWidth="0.2" />
                    <line x1="20" y1="100" x2="100" y2="20" stroke="white" strokeWidth="0.2" />
                    <line x1="40" y1="100" x2="100" y2="40" stroke="white" strokeWidth="0.2" />
                </svg>
            </div>

            {/* Content */}
            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
                <div className="max-w-4xl py-32">
                    {/* Badge/Label */}
                    <div
                        className={`
              inline-flex items-center gap-2 px-4 py-2 rounded-full 
              bg-primary/10 backdrop-blur-sm border border-white/20
              text-primary-light text-sm font-medium mb-8
              opacity-100 translate-y-0
            `}
                    >
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        Más de 30 años de experiencia
                    </div>

                    {/* Title with staggered animation */}
                    <h1 className="mb-6">
                        <span
                            className={`
                block text-5xl sm:text-6xl md:text-7xl lg:text-8xl 
                font-bold tracking-tight text-white
                opacity-100 translate-y-0
              `}
                        >
                            {title}
                        </span>
                        <span
                            className={`
                block text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
                font-bold tracking-tight mt-2
                text-gradient-primary bg-clip-text
                opacity-100 translate-y-0
              `}
                            style={{
                                background: "linear-gradient(135deg, #6C897C, #05503C)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            {subtitle}
                        </span>
                    </h1>

                    {/* Description */}
                    <p
                        className={`
              text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed mb-10
              opacity-100 translate-y-0
            `}
                    >
                        {description}
                    </p>

                    {/* Buttons */}
                    <div
                        className={`
              flex flex-col sm:flex-row gap-4
              opacity-100 translate-y-0
            `}
                    >
                        <Link href={primaryButtonLink}>
                            <Button
                                size="lg"
                                className="
                  group relative overflow-hidden
                  bg-primary hover:bg-primary text-white
                  px-8 py-6 text-lg font-semibold
                  transition-all duration-300
                  hover:shadow-glow-primary
                "
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {primaryButtonText}
                                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Button>
                        </Link>

                        <Button
                            size="lg"
                            variant="outline"
                            onClick={openBudgetModal}
                            className="
                group relative overflow-hidden
                bg-transparent border-2 border-white/30 text-white
                hover:bg-white hover:text-secondary
                px-8 py-6 text-lg font-semibold
                transition-all duration-300
              "
                        >
                            {secondaryButtonText}
                        </Button>
                    </div>

                    {/* Quick Stats */}
                    <div
                        className={`
              flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/10
              opacity-100 translate-y-0
            `}
                    >
                        {[
                            { value: "500+", label: "Proyectos" },
                            { value: "30+", label: "Años" },
                            { value: "98%", label: "Satisfacción" },
                        ].map((stat, index) => (
                            <div key={index} className="text-center sm:text-left">
                                <div className="text-3xl sm:text-4xl font-bold text-white">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-gray-400 uppercase tracking-wider mt-1">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            {showScrollIndicator && (
                <button
                    onClick={scrollToContent}
                    className={`
            absolute bottom-8 left-1/2 -translate-x-1/2 z-20
            flex flex-col items-center gap-2 text-white/60
            hover:text-white transition-colors cursor-pointer
            opacity-100
          `}
                    aria-label="Scroll down"
                >
                    <span className="text-xs uppercase tracking-widest">Descubrir</span>
                    <ChevronDown className="w-6 h-6 animate-bounce" />
                </button>
            )}

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary/10 via-primary/20 to-transparent z-10" />
        </section>
    )
}

export default PremiumHero
