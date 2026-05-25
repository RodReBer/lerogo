"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import {
  FolderOpen,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Loader2,
} from "lucide-react"
import {
  getProjects,
  Project,
} from "@/lib/firebase-projects"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  // Gallery state
  const [showGallery, setShowGallery] = useState(false)
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0)
  const [allMedia, setAllMedia] = useState<{ url: string; type: "image" | "video"; projectName: string }[]>([])
  const [isPlaying, setIsPlaying] = useState(false)

  // Load all projects
  useEffect(() => {
    async function load() {
      try {
        const projs = await getProjects()
        setProjects(projs)
      } catch (error) {
        console.error("Error loading projects:", error)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  // Open project gallery
  const openProject = useCallback((project: Project) => {
    try {
      // Flatten all media from this project
      const media: { url: string; type: "image" | "video"; projectName: string }[] = []
      project.media.forEach((m) => {
        media.push({
          url: m.url,
          type: m.type,
          projectName: project.name,
        })
      })

      setAllMedia(media)
      if (media.length > 0) {
        setCurrentMediaIndex(0)
        setShowGallery(true)
      }
    } catch (error) {
      console.error("Error loading project:", error)
    }
  }, [])

  const closeGallery = () => {
    setShowGallery(false)
    setAllMedia([])
    setIsPlaying(false)
  }

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % allMedia.length)
  }

  const prevMedia = () => {
    setCurrentMediaIndex((prev) => (prev - 1 + allMedia.length) % allMedia.length)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!showGallery) return
      if (e.key === "ArrowRight") nextMedia()
      if (e.key === "ArrowLeft") prevMedia()
      if (e.key === "Escape") closeGallery()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [showGallery, allMedia.length])

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f4ef]">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative h-[55vh] min-h-[380px] overflow-hidden">
          {/* Background image */}
          <Image
            src="/hero.avif"
            alt="Proyectos Lerogo"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-secondary/78" />

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-end pb-12 md:pb-16">
            <div className="container mx-auto px-4">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white text-xs font-semibold uppercase tracking-[0.2em] mb-4"
              >
                Proyectos reales
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
              >
                Galería<br />Lerogo
              </motion.h1>
              {!loading && projects.length > 0 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="text-white/40 text-sm mt-4"
                >
                  {projects.length} {projects.length === 1 ? "proyecto" : "proyectos"}
                </motion.p>
              )}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-10 md:py-16">
          <div className="container mx-auto px-4">
            {loading ? (
              <div className="flex items-center justify-center py-24">
                <Loader2 className="w-7 h-7 animate-spin text-primary/50" />
              </div>
            ) : projects.length === 0 ? (
              <div className="mx-auto max-w-xl bg-white px-6 py-16 text-center shadow-sm">
                <FolderOpen className="mx-auto mb-5 h-12 w-12 text-primary/45" />
                <h2 className="text-2xl font-semibold text-secondary">Todavía no hay proyectos publicados</h2>
                <p className="mt-3 leading-relaxed text-gray-600">
                  Cuando el equipo cargue nuevos trabajos, van a aparecer acá con fotos reales
                  del proceso y las terminaciones.
                </p>
                <a
                  href="/contacto"
                  className="mt-7 inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary/90"
                >
                  Consultar por un proyecto
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
                {projects.map((project, index) => (
                  <motion.button
                    key={project.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.04, 0.35) }}
                    onClick={() => openProject(project)}
                    className="group text-left focus:outline-none"
                  >
                    <div className="relative overflow-hidden  aspect-square bg-gray-100">
                      {project.media.length > 0 && project.media[0].type === "image" ? (
                        <Image
                          src={project.media[0].url}
                          alt={project.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 50vw, 25vw"
                        />
                      ) : (
                        <div className="w-full h-full bg-secondary/80 flex items-center justify-center">
                          <FolderOpen className="w-8 h-8 text-primary/30" />
                        </div>
                      )}

                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                      {/* Info */}
                      <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                        <h3 className="font-medium text-white text-xs md:text-sm leading-snug line-clamp-2">
                          {project.name}
                        </h3>
                        {project.media.length > 1 && (
                          <p className="text-white/35 text-[10px] mt-0.5">
                            {project.media.length} fotos
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden">
          <Image
            src="/contacto.jpeg"
            alt="Contacto"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-secondary/85" />
          <div className="relative z-10 py-20 md:py-28">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl">
                <p className="text-white/40 text-xs font-semibold uppercase tracking-[0.2em] mb-5">
                  Trabajemos juntos
                </p>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 leading-tight">
                  ¿Tenés un proyecto<br className="hidden md:block" /> en mente?
                </h2>
                <p className="text-white/55 text-lg mb-8 max-w-lg">
                  Contanos tu idea y te damos un presupuesto sin compromiso.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="/contacto"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white font-medium  transition-colors text-sm"
                  >
                    Contactar
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
      <InstagramButton />

      {/* Gallery Modal */}
      <AnimatePresence>
        {showGallery && allMedia.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 text-white">
              <div>
                <h3 className="font-semibold text-base">{allMedia[currentMediaIndex]?.projectName}</h3>
                <p className="text-white/35 text-xs mt-0.5">
                  {currentMediaIndex + 1} / {allMedia.length}
                </p>
              </div>
              <button
                onClick={closeGallery}
                className="text-white/50 hover:text-white transition-colors"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Media Display */}
            <div className="flex-1 relative flex items-center justify-center px-4 pb-4">
              {/* Navigation Buttons */}
              <button
                onClick={prevMedia}
                className="absolute left-4 z-10 text-white/50 hover:text-white transition-colors"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>

              <button
                onClick={nextMedia}
                className="absolute right-4 z-10 text-white/50 hover:text-white transition-colors"
                aria-label="Siguiente"
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              {/* Media Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMediaIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="relative w-full max-w-5xl aspect-video"
                >
                  {allMedia[currentMediaIndex]?.type === "video" ? (
                    <video
                      src={allMedia[currentMediaIndex].url}
                      controls
                      autoPlay={isPlaying}
                      className="w-full h-full object-contain "
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Loader2 className="w-12 h-12 text-white/50 animate-spin" />
                      </div>
                      <Image
                        src={allMedia[currentMediaIndex]?.url || ""}
                        alt=""
                        fill
                        className="object-contain "
                        priority
                        onLoadingComplete={(img) => {
                          // Hide loader cuando la imagen termine de cargar
                          img.parentElement?.querySelector('.absolute')?.classList.add('hidden')
                        }}
                      />
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Thumbnails */}
            <div className="p-4 overflow-x-auto">
              <div className="flex gap-2 justify-center min-w-max">
                {allMedia.map((media, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentMediaIndex(index)}
                    className={`
                      relative w-16 h-16 md:w-20 md:h-20  overflow-hidden flex-shrink-0
                      transition-all duration-200
                      ${index === currentMediaIndex ? "ring-2 ring-primary scale-105" : "opacity-50 hover:opacity-80"}
                    `}
                  >
                    {media.type === "video" ? (
                      <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                    ) : (
                      <Image
                        src={media.url}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div >
  )
}
