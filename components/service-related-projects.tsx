"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Project } from "@/lib/firebase-projects"
import { ProjectLoading } from "@/components/project-loading"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

interface ServiceRelatedProjectsProps {
    serviceSlug: string
    serviceTitle: string
    limit?: number
}

export function ServiceRelatedProjects({
    serviceSlug,
    serviceTitle,
    limit = 6
}: ServiceRelatedProjectsProps) {
    const [projects, setProjects] = useState<Project[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [selectedImage, setSelectedImage] = useState<string | null>(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [hasFetched, setHasFetched] = useState(false)

    // Fetch projects once when component mounts
    useEffect(() => {
        if (hasFetched || !serviceSlug) return

        let isMounted = true

        async function fetchProjects() {
            try {
                const { getProjectsByService } = await import("@/lib/firebase-projects")
                const data = await getProjectsByService(serviceSlug)
                if (isMounted) {
                    setProjects(data)
                    setHasFetched(true)
                }
            } catch (error) {
                console.error("Error fetching projects:", error)
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        fetchProjects()

        return () => {
            isMounted = false
        }
    }, [serviceSlug, hasFetched])

    // Build all images for lightbox
    const allImages: { url: string, name: string }[] = []
    projects.forEach(p => {
        p.media.filter(m => m.type === "image").forEach(m => {
            allImages.push({ url: m.url, name: p.name })
        })
    })

    const openLightbox = useCallback((url: string) => {
        const idx = allImages.findIndex(img => img.url === url)
        setCurrentIndex(idx >= 0 ? idx : 0)
        setSelectedImage(url)
    }, [allImages])

    const closeLightbox = useCallback(() => setSelectedImage(null), [])

    const nextImage = useCallback(() => {
        if (allImages.length === 0) return
        const next = (currentIndex + 1) % allImages.length
        setCurrentIndex(next)
        setSelectedImage(allImages[next].url)
    }, [currentIndex, allImages])

    const prevImage = useCallback(() => {
        if (allImages.length === 0) return
        const prev = currentIndex === 0 ? allImages.length - 1 : currentIndex - 1
        setCurrentIndex(prev)
        setSelectedImage(allImages[prev].url)
    }, [currentIndex, allImages])

    if (isLoading) {
        return (
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="inline-block px-4 py-2  bg-primary/10 text-primary font-medium text-sm mb-4">
                            Portfolio
                        </span>
                        <h2 className="text-4xl font-bold text-secondary">
                            Proyectos de {serviceTitle}
                        </h2>
                    </div>
                    <ProjectLoading variant="construction" message="Cargando proyectos..." />
                </div>
            </section>
        )
    }

    if (projects.length === 0) {
        return null
    }

    // Get first image from each project for the grid
    const projectCards = projects.slice(0, limit).map(p => ({
        ...p,
        firstImage: p.media.find(m => m.type === "image")?.url
    })).filter(p => p.firstImage)

    if (projectCards.length === 0) return null

    return (
        <>
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <AnimateOnScroll animation="fade-in-up">
                        <div className="flex items-end justify-between mb-12">
                            <div>
                                <span className="inline-block px-4 py-2  bg-primary/10 text-primary font-medium text-sm mb-4">
                                    Portfolio
                                </span>
                                <h2 className="text-4xl font-bold text-secondary">
                                    Proyectos de {serviceTitle}
                                </h2>
                            </div>
                            <Link href="/proyectos">
                                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                                    Ver todos <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </AnimateOnScroll>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                        {projectCards.map((project, index) => (
                            <AnimateOnScroll key={project.id} animation="fade-in-up" delay={index * 100}>
                                <div
                                    className="group relative aspect-[4/3]  overflow-hidden shadow-lg cursor-pointer hover:shadow-2xl transition-all duration-300"
                                    onClick={() => project.firstImage && openLightbox(project.firstImage)}
                                >
                                    <Image
                                        src={project.firstImage!}
                                        alt={project.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        sizes="(max-width: 768px) 50vw, 33vw"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Badge */}
                                    <div className="absolute top-3 left-3">
                                        <Badge className="bg-primary/90 text-white text-xs">
                                            {serviceTitle}
                                        </Badge>
                                    </div>

                                    {/* Info on hover */}
                                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <h3 className="text-white font-medium text-sm drop-shadow-lg">
                                            {project.name}
                                        </h3>
                                        {project.media.length > 1 && (
                                            <p className="text-white/70 text-xs mt-1">
                                                +{project.media.length - 1} fotos más
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </AnimateOnScroll>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
                    onClick={closeLightbox}
                >
                    <div
                        className="relative max-h-[90vh] max-w-[90vw]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={selectedImage}
                            alt="Proyecto"
                            width={1400}
                            height={900}
                            className="max-h-[85vh] max-w-[90vw] object-contain "
                        />

                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute -top-12 right-0 text-white hover:bg-white/20"
                            onClick={closeLightbox}
                        >
                            <X className="h-6 w-6" />
                        </Button>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 h-12 w-12"
                            onClick={(e) => { e.stopPropagation(); prevImage(); }}
                        >
                            <ChevronLeft className="h-8 w-8" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 h-12 w-12"
                            onClick={(e) => { e.stopPropagation(); nextImage(); }}
                        >
                            <ChevronRight className="h-8 w-8" />
                        </Button>

                        <div className="absolute -bottom-10 left-0 right-0 text-center">
                            <p className="text-white/80 text-sm">
                                {currentIndex + 1} / {allImages.length}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default ServiceRelatedProjects
