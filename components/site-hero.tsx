"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useBudgetModal } from "@/contexts/budget-modal-context"

interface SiteHeroProps {
    title?: string
    subtitle?: string
    description?: string
    primaryButtonText?: string
    primaryButtonLink?: string
    secondaryButtonText?: string
    backgroundImage?: string
    showScrollIndicator?: boolean
}

export function SiteHero({
    title = "Lerogo",
    subtitle = "Carpintería y Construcción",
    description = "Más de 30 años resolviendo obra, carpintería y muebles a medida con criterio técnico, oficio y atención directa.",
    primaryButtonText = "Ver proyectos",
    primaryButtonLink = "/proyectos",
    secondaryButtonText = "Solicitar presupuesto",
    backgroundImage = "/hero.avif",
    showScrollIndicator = true,
}: SiteHeroProps) {
    const { openBudgetModal } = useBudgetModal()

    const scrollToContent = () => {
        window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
    }

    return (
        <section className="relative min-h-screen overflow-hidden bg-secondary text-white">
            <Image
                src={backgroundImage}
                alt="Trabajo realizado por Lerogo"
                fill
                className="object-cover"
                priority
            />
            <div className="absolute inset-0 bg-secondary/78" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(50,50,50,0.95),rgba(50,50,50,0.68),rgba(50,50,50,0.25))]" />

            <div className="container relative z-10 mx-auto flex min-h-screen items-end px-4 pb-24 pt-36 md:items-center md:pb-0">
                <div className="max-w-4xl">
                    <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/50">
                        <span className="h-px w-10 bg-primary-light" />
                        Desde 1994 en Montevideo
                    </p>

                    <h1 className="text-balance text-5xl font-semibold leading-[0.98] md:text-7xl lg:text-8xl">
                        {title}
                        <span className="mt-3 block text-3xl text-primary-light md:text-5xl lg:text-6xl">
                            {subtitle}
                        </span>
                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
                        {description}
                    </p>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                        <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90">
                            <Link href={primaryButtonLink}>
                                {primaryButtonText}
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            onClick={openBudgetModal}
                            className="border-white/30 bg-transparent text-white hover:bg-white hover:text-secondary"
                        >
                            {secondaryButtonText}
                        </Button>
                    </div>

                    <div className="mt-14 grid max-w-3xl grid-cols-3 border-y border-white/12">
                        {[
                            ["30+", "años de oficio"],
                            ["9", "servicios"],
                            ["UY", "trabajo local"],
                        ].map(([value, label]) => (
                            <div key={label} className="py-5 pr-5">
                                <p className="text-3xl font-semibold">{value}</p>
                                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/45">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {showScrollIndicator && (
                <button
                    type="button"
                    onClick={scrollToContent}
                    className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 text-white/55 transition hover:text-white md:flex md:flex-col md:items-center md:gap-2"
                    aria-label="Bajar al contenido"
                >
                    <span className="text-xs uppercase tracking-[0.2em]">Ver más</span>
                    <ChevronDown className="h-5 w-5" />
                </button>
            )}
        </section>
    )
}

export default SiteHero
