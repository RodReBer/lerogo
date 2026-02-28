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
  Pause,
  Maximize2,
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
    <div className="flex min-h-screen flex-col bg-[#fafff8]">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 bg-gradient-to-b from-secondary to-secondary/80 overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>

          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-2 rounded-full bg-white/20 text-white font-medium text-sm mb-6"
            >
              Portfolio
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Nuestros <span className="bg-gradient-to-r from-primary to-green-400 bg-clip-text text-transparent">Proyectos</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto"
            >
              Explorá nuestras categorías de trabajo y descubrí la calidad que ponemos en cada proyecto.
            </motion.p>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : projects.length === 0 ? (
              <div className="text-center py-20 text-gray-500">
                <FolderOpen className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No hay proyectos disponibles aún</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                {projects.map((project, index) => (
                  <motion.button
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => openProject(project)}
                    className="group text-left focus:outline-none"
                  >
                    {/* Photo Card */}
                    <div className="relative overflow-hidden rounded-2xl aspect-[4/3] shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-2 bg-gray-200">
                      {project.media.length > 0 && project.media[0].type === "image" ? (
                        <Image
                          src={project.media[0].url}
                          alt={project.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center">
                          <FolderOpen className="w-12 h-12 md:w-16 md:h-16 text-primary/50" />
                        </div>
                      )}

                      {/* Dark overlay on hover */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />

                      {/* Project name overlay at bottom */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                        <h3 className="font-bold text-white text-sm md:text-lg drop-shadow-lg">
                          {project.name}
                        </h3>
                        {project.description && (
                          <p className="text-white/70 text-xs md:text-sm mt-1 line-clamp-1">
                            {project.description}
                          </p>
                        )}
                      </div>

                      {/* View indicator */}
                      <div className="absolute top-3 right-3 px-2 py-1 bg-primary text-white text-xs font-medium rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        Ver
                      </div>
                    </div>

                  </motion.button>

                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              ¿Querés ver tu proyecto acá?
            </h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">
              Contactanos y hagamos realidad tu próximo proyecto
            </p>
            <a
              href="/contacto"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-white font-medium rounded-full transition-colors"
            >
              Contactar
              <ChevronRight className="w-5 h-5" />
            </a>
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
            <div className="flex items-center justify-between p-4 text-white">
              <div>
                <h3 className="font-bold text-lg">{allMedia[currentMediaIndex]?.projectName}</h3>
                <p className="text-white/60 text-sm">
                  {currentMediaIndex + 1} / {allMedia.length}
                </p>
              </div>
              <button
                onClick={closeGallery}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Media Display */}
            <div className="flex-1 relative flex items-center justify-center px-4 pb-4">
              {/* Navigation Buttons */}
              <button
                onClick={prevMedia}
                className="absolute left-4 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              <button
                onClick={nextMedia}
                className="absolute right-4 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-white" />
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
                      className="w-full h-full object-contain rounded-lg"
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
                        className="object-contain rounded-lg"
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
                      relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden flex-shrink-0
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
