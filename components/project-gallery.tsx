"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { useAllProjectImages } from "@/hooks/use-projects"
import { GallerySkeleton } from "@/components/project-loading"

interface ProjectGalleryProps {
  limit?: number
}

interface ProjectImage {
  url: string
  projectName: string
  categoryName: string
}

const emptyProjectImages: ProjectImage[] = []

export function ProjectGallery({ limit = 9 }: ProjectGalleryProps) {
  const { data: images = emptyProjectImages, isLoading } = useAllProjectImages(limit)
  const [selectedImage, setSelectedImage] = useState<ProjectImage | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const openLightbox = (image: ProjectImage, index: number) => {
    setSelectedImage(image)
    setCurrentImageIndex(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    setCurrentImageIndex(0)
  }

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % images.length
    setCurrentImageIndex(nextIndex)
    setSelectedImage(images[nextIndex])
  }

  const prevImage = () => {
    const prevIndex = currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1
    setCurrentImageIndex(prevIndex)
    setSelectedImage(images[prevIndex])
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return
      if (e.key === "ArrowRight") nextImage()
      if (e.key === "ArrowLeft") prevImage()
      if (e.key === "Escape") closeLightbox()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedImage, currentImageIndex, images])

  if (isLoading) {
    return <GallerySkeleton count={limit} />
  }

  if (images.length === 0) {
    return null
  }

  // Aspect ratio pattern: varía para que el masonry se vea orgánico
  const aspectRatios = ["aspect-[4/3]", "aspect-[3/4]", "aspect-[4/3]", "aspect-[16/9]", "aspect-[4/3]", "aspect-[3/4]"]

  return (
    <>
      {/* Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {images.map((image, index) => (
          <div
            key={`${image.url}-${index}`}
            className="break-inside-avoid group relative overflow-hidden cursor-pointer bg-white"
            onClick={() => openLightbox(image, index)}
          >
            <div className={`relative ${aspectRatios[index % aspectRatios.length]}`}>
              <Image
                src={image.url}
                alt={image.projectName}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Overlay — siempre visible levemente, más oscuro en hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Info — sale desde abajo en hover */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                <p className="text-white/60 text-[11px] font-semibold uppercase tracking-[0.15em] mb-1">
                  {image.categoryName}
                </p>
                <p className="text-white font-semibold text-base leading-snug">
                  {image.projectName}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Nav prev */}
          <button
            className="absolute left-5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            aria-label="Anterior"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>

          {/* Image */}
          <div
            className="relative max-h-[88vh] max-w-[85vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage.url}
              alt={selectedImage.projectName}
              width={1400}
              height={900}
              className="max-h-[88vh] max-w-[85vw] object-contain"
            />
          </div>

          {/* Nav next */}
          <button
            className="absolute right-5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            aria-label="Siguiente"
          >
            <ChevronRight className="h-8 w-8" />
          </button>

          {/* Info bar */}
          <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
            <p className="text-white/40 text-[11px] uppercase tracking-widest mb-1">
              {selectedImage.categoryName}
            </p>
            <p className="text-white/80 text-sm font-medium">
              {selectedImage.projectName}
            </p>
            <p className="text-white/25 text-xs mt-2">
              {currentImageIndex + 1} / {images.length}
            </p>
          </div>
        </div>
      )}
    </>
  )
}

export default ProjectGallery
