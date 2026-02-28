"use client"

import { use, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ProjectGallery from "@/components/project-gallery"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { projects } from "@/data/projects"

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params)
    const projectId = Number.parseInt(id)
    const project = projects.find((p) => p.id === projectId)

    // Estado para la galería
    const [selectedImage, setSelectedImage] = useState(project?.gallery?.[0] || project?.image || "/placeholder.svg")

    // Si no se encuentra el proyecto, mostrar mensaje
    if (!project) {
        return (
            <div className="flex min-h-screen flex-col">
                <Navbar />
                <main className="flex-1">
                    <div className="container mx-auto px-4 py-16 text-center">
                        <h1 className="text-3xl font-bold">Proyecto no encontrado</h1>
                        <p className="mt-4 text-gray-600">El proyecto que estás buscando no existe o ha sido eliminado.</p>
                        <Link href="/proyectos" className="mt-8 inline-block">
                            <Button className="bg-primary hover:bg-primary/90">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Volver a Proyectos
                            </Button>
                        </Link>
                    </div>
                </main>
                <Footer />
                <WhatsAppButton />
                <InstagramButton />
            </div>
        )
    }

    // Encontrar proyectos anterior y siguiente
    const currentIndex = projects.findIndex((p) => p.id === projectId)
    const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null
    const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={project.gallery?.[0] || project.image || "/placeholder.svg"}
                            alt={project.title}
                            fill
                            className="object-cover brightness-50"
                        />
                    </div>
                    <div className="container relative z-10 mx-auto px-4 py-32 sm:px-6 lg:flex lg:h-[500px] lg:items-center lg:px-8">
                        <div className="max-w-3xl">
                            <div className="mb-4 inline-block rounded-full bg-primary px-3 py-1 text-sm font-medium text-white">
                                {project.category}
                            </div>
                            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
                                {project.title}
                            </h1>
                            <p className="mt-6 text-xl text-gray-300">{project.description}</p>
                        </div>
                    </div>
                </section>

                {/* Breadcrumb */}
                <section className="bg-gray-100 py-4">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center text-sm">
                            <Link href="/" className="text-gray-600 hover:text-gray-900">
                                Inicio
                            </Link>
                            <span className="mx-2 text-gray-400">/</span>
                            <Link href="/proyectos" className="text-gray-600 hover:text-gray-900">
                                Proyectos
                            </Link>
                            <span className="mx-2 text-gray-400">/</span>
                            <span className="text-gray-900 font-medium">{project.title}</span>
                        </div>
                    </div>
                </section>

                {/* Project Details */}
                <section className="py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid gap-12 lg:grid-cols-3">
                            {/* Main Content */}
                            <div className="lg:col-span-2">
                                <h2 className="text-3xl font-bold">Detalles del Proyecto</h2>
                                <div className="mt-6 prose prose-lg max-w-none">
                                    <p className="whitespace-pre-line">{project.longDescription || project.description}</p>
                                </div>

                                {/* Gallery */}
                                {project.gallery && project.gallery.length > 0 && (
                                    <div className="mt-8">
                                        <h3 className="text-2xl font-bold mb-4">Galería</h3>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                            {project.gallery.map((img, index) => (
                                                <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
                                                    <Image
                                                        src={img}
                                                        alt={`${project.title} - Imagen ${index + 1}`}
                                                        fill
                                                        className="object-cover hover:scale-110 transition-transform duration-300 cursor-pointer"
                                                        onClick={() => setSelectedImage(img)}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Services */}
                                {project.services && project.services.length > 0 && (
                                    <div className="mt-8">
                                        <h3 className="text-2xl font-bold mb-4">Servicios Realizados</h3>
                                        <ul className="grid gap-3 sm:grid-cols-2">
                                            {project.services.map((service, index) => (
                                                <li key={index} className="flex items-start">
                                                    <svg
                                                        className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    <span>{service}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Challenges */}
                                {project.challenges && project.challenges.length > 0 && (
                                    <div className="mt-8">
                                        <h3 className="text-2xl font-bold mb-4">Desafíos del Proyecto</h3>
                                        <ul className="grid gap-3 sm:grid-cols-2">
                                            {project.challenges.map((challenge, index) => (
                                                <li key={index} className="flex items-start">
                                                    <svg
                                                        className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    <span>{challenge}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>

                            {/* Sidebar */}
                            <div>
                                <div className="rounded-lg bg-gray-50 p-6 shadow-md">
                                    <h3 className="text-xl font-bold">Información del Proyecto</h3>
                                    <ul className="mt-4 space-y-3">
                                        <li className="flex justify-between">
                                            <span className="font-medium">Cliente:</span>
                                            <span className="text-gray-600">{project.client || "Cliente Privado"}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="font-medium">Categoría:</span>
                                            <span className="text-gray-600">{project.category}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="font-medium">Ubicación:</span>
                                            <span className="text-gray-600">{project.location || "Buenos Aires, Argentina"}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="font-medium">Fecha:</span>
                                            <span className="text-gray-600">{project.year}</span>
                                        </li>
                                        {project.area && (
                                            <li className="flex justify-between">
                                                <span className="font-medium">Área:</span>
                                                <span className="text-gray-600">{project.area} m²</span>
                                            </li>
                                        )}
                                        {project.duration && (
                                            <li className="flex justify-between">
                                                <span className="font-medium">Duración:</span>
                                                <span className="text-gray-600">{project.duration}</span>
                                            </li>
                                        )}
                                    </ul>
                                </div>

                                <div className="mt-6 rounded-lg bg-primary p-6 text-white shadow-md">
                                    <h3 className="text-xl font-bold">¿Te interesa un proyecto similar?</h3>
                                    <p className="mt-2">
                                        Contáctanos hoy mismo para discutir tu proyecto y obtener un presupuesto personalizado.
                                    </p>
                                    <div className="mt-4">
                                        <Link href="/contacto">
                                            <Button className="w-full bg-white text-primary hover:bg-gray-100">Solicitar presupuesto</Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Navigation between projects */}
                <section className="border-t border-gray-200 py-8">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col items-center justify-between space-y-4 sm:flex-row sm:space-y-0">
                            <div>
                                {prevProject && (
                                    <Link href={`/proyectos/${prevProject.id}`} className="group flex items-center text-gray-600">
                                        <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
                                        <span className="group-hover:text-primary">Proyecto anterior</span>
                                    </Link>
                                )}
                            </div>

                            <Link href="/proyectos">
                                <Button variant="outline" className="border-gray-300">
                                    Ver todos los proyectos
                                </Button>
                            </Link>

                            <div>
                                {nextProject && (
                                    <Link href={`/proyectos/${nextProject.id}`} className="group flex items-center text-gray-600">
                                        <span className="group-hover:text-primary">Proyecto siguiente</span>
                                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <WhatsAppButton />
            <InstagramButton />
        </div>
    )
}
