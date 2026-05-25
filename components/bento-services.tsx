"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Building2, DoorClosed, Hammer, Home, Layers, Scissors, Sofa, Store } from "lucide-react"

import { AnimateOnScroll } from "@/components/animate-on-scroll"
import type { Service } from "@/data/services"

const iconMap = {
    Hammer,
    Building2,
    Sofa,
    DoorClosed,
    Scissors,
    Layers,
    Home,
    Store,
}

interface BentoServicesProps {
    services: Service[]
    title?: string
    subtitle?: string
}

export function BentoServices({
    services,
    title = "Servicios",
    subtitle = "Soluciones de obra y carpintería con una misma lógica: medir bien, fabricar bien e instalar mejor.",
}: BentoServicesProps) {
    return (
        <section className="bg-[#f6f4ef] py-20 md:py-24">
            <div className="container mx-auto px-4">
                <AnimateOnScroll className="mb-12 grid gap-6 lg:grid-cols-[0.75fr_1fr] lg:items-end">
                    <div>
                        <p className="section-kicker">Lo que hacemos</p>
                        <h2 className="section-title mt-4">{title}</h2>
                    </div>
                    <p className="max-w-2xl text-lg leading-relaxed text-gray-600">{subtitle}</p>
                </AnimateOnScroll>

                <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => {
                        const Icon = iconMap[service.icon || "Hammer"]

                        return (
                            <AnimateOnScroll key={service.slug} animation="fade-in-up" delay={index * 60}>
                                <Link
                                    href={`/servicios/${service.slug}`}
                                    className="group grid min-h-[310px] bg-white transition hover:bg-[#fbfaf6]"
                                >
                                    <div className="relative h-40 overflow-hidden">
                                        <Image
                                            src={service.image}
                                            alt={service.title}
                                            fill
                                            className="object-cover transition duration-500 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                        <div className="absolute inset-0 bg-secondary/20" />
                                    </div>

                                    <div className="flex flex-1 flex-col p-6">
                                        <div className="mb-5 flex items-center justify-between">
                                            <Icon className="h-6 w-6 text-primary" />
                                            <span className="text-xs font-semibold text-gray-400">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-semibold text-secondary">{service.title}</h3>
                                        <p className="mt-3 line-clamp-3 leading-relaxed text-gray-600">
                                            {service.description}
                                        </p>
                                        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-primary">
                                            Ver servicio
                                            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                                        </span>
                                    </div>
                                </Link>
                            </AnimateOnScroll>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default BentoServices
