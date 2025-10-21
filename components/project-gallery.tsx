"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { projects, getFeaturedProjects } from "@/data/projects"

interface ProjectGalleryProps {
  showFeatured?: boolean
  limit?: number
  category?: string
}

export function ProjectGallery({ showFeatured = false, limit, category }: ProjectGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  let displayProjects = showFeatured ? getFeaturedProjects() : projects

  if (category) {
    displayProjects = displayProjects.filter((project) =>
      project.category.toLowerCase().includes(category.toLowerCase()),
    )
  }

  if (limit) {
    displayProjects = displayProjects.slice(0, limit)
  }

  const openLightbox = (image: string, index: number) => {
    setSelectedImage(image)
    setCurrentImageIndex(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    setCurrentImageIndex(0)
  }

  const nextImage = () => {
    const currentProject = displayProjects.find(
      (p) => p.image === selectedImage || p.gallery?.includes(selectedImage || ""),
    )
    if (currentProject?.gallery) {
      const nextIndex = (currentImageIndex + 1) % currentProject.gallery.length
      setCurrentImageIndex(nextIndex)
      setSelectedImage(currentProject.gallery[nextIndex])
    }
  }

  const prevImage = () => {
    const currentProject = displayProjects.find(
      (p) => p.image === selectedImage || p.gallery?.includes(selectedImage || ""),
    )
    if (currentProject?.gallery) {
      const prevIndex = currentImageIndex === 0 ? currentProject.gallery.length - 1 : currentImageIndex - 1
      setCurrentImageIndex(prevIndex)
      setSelectedImage(currentProject.gallery[prevIndex])
    }
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayProjects.map((project) => (
          <Card key={project.id} className="group overflow-hidden transition-all hover:shadow-lg">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                fill
                className="object-cover transition-transform group-hover:scale-105 cursor-pointer"
                onClick={() => openLightbox(project.image, 0)}
              />
              <div className="absolute top-4 left-4">
                <Badge variant={project.status === "completed" ? "default" : "secondary"}>
                  {project.status === "completed"
                    ? "Completado"
                    : project.status === "in-progress"
                      ? "En progreso"
                      : "Planificado"}
                </Badge>
              </div>
              {project.gallery && project.gallery.length > 1 && (
                <div className="absolute bottom-4 right-4">
                  <Badge variant="secondary" className="bg-black/50 text-white">
                    +{project.gallery.length - 1} fotos
                  </Badge>
                </div>
              )}
            </div>
            <CardContent className="p-6">
              <div className="mb-3">
                <Badge variant="outline">{project.category}</Badge>
              </div>
              <h3 className="mb-3 text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-600 line-clamp-2">{project.description}</p>
              {project.gallery && project.gallery.length > 1 && (
                <div className="mt-4 flex gap-2 overflow-x-auto">
                  {project.gallery.slice(0, 4).map((image, index) => (
                    <div
                      key={index}
                      className="relative h-16 w-16 flex-shrink-0 cursor-pointer overflow-hidden rounded"
                      onClick={() => openLightbox(image, index)}
                    >
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`${project.title} ${index + 1}`}
                        fill
                        className="object-cover transition-transform hover:scale-110"
                      />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
          <div className="relative max-h-[90vh] max-w-[90vw]">
            <Image
              src={selectedImage || "/placeholder.svg"}
              alt="Imagen ampliada"
              width={1200}
              height={800}
              className="max-h-[90vh] max-w-[90vw] object-contain"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-white hover:bg-white/20"
              onClick={closeLightbox}
            >
              <X className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
              onClick={prevImage}
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
              onClick={nextImage}
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

export default ProjectGallery
