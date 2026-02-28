"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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

export function ProjectGallery({ limit = 9 }: ProjectGalleryProps) {
  const { data: images = [], isLoading, error } = useAllProjectImages(limit)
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

  if (error) {
    return (
      <div className="text-center py-16 text-gray-500">
        <p>Error al cargar proyectos</p>
      </div>
    )
  }

  if (images.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <p>No hay proyectos disponibles</p>
      </div>
    )
  }

  return (
    <>
      {/* Masonry-style Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {images.map((image, index) => (
          <div
            key={`${image.url}-${index}`}
            className="break-inside-avoid group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer hover:shadow-2xl transition-all duration-300"
            onClick={() => openLightbox(image, index)}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={image.url}
                alt={image.projectName}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Category badge */}
              <div className="absolute top-3 left-3">
                <Badge className="bg-primary/90 text-white text-xs">
                  {image.categoryName}
                </Badge>
              </div>

              {/* Info on hover */}
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white font-medium text-sm drop-shadow-lg">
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
          <div
            className="relative max-h-[90vh] max-w-[90vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage.url}
              alt={selectedImage.projectName}
              width={1400}
              height={900}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
            />

            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 text-white hover:bg-white/20"
              onClick={closeLightbox}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Navigation buttons */}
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

            {/* Info bar */}
            <div className="absolute -bottom-10 left-0 right-0 text-center">
              <p className="text-white/80 text-sm">
                <span className="text-white font-medium">{selectedImage.projectName}</span>
                <span className="mx-2">•</span>
                {selectedImage.categoryName}
                <span className="mx-2">•</span>
                {currentImageIndex + 1} / {images.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ProjectGallery
