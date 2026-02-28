"use client"

import Image from "next/image"
import Link from "next/link"
import { Calendar, MapPin, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useBudgetModal } from "@/contexts/budget-modal-context"

interface Project {
  id: string | number
  title: string
  description: string
  longDescription?: string
  image: string
  category: string
  date?: string
  year?: string
  location?: string
  address?: string
  client?: string
  duration?: string
  area?: string
  services?: string[]
  challenges?: string[]
  status?: "completed" | "in-progress" | "planned"
  featured?: boolean
  gallery?: string[]
  details?: {
    client?: string
    duration?: string
    area?: string
    budget?: string
  }
}

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const displayDate = project.date || project.year || "N/A"
  const displayStatus = project.status || "completed"

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <Badge variant={displayStatus === "completed" ? "default" : "secondary"}>
            {displayStatus === "completed"
              ? "Completado"
              : displayStatus === "in-progress"
                ? "En progreso"
                : "Planificado"}
          </Badge>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="mb-3">
          <Badge variant="outline">{project.category}</Badge>
        </div>
        <h3 className="mb-3 text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="mb-4 text-gray-600 line-clamp-2">{project.description}</p>
        <div className="mb-4 flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Calendar className="mr-1 h-4 w-4" />
            <span>{displayDate}</span>
          </div>
          {project.location && (
            <div className="flex items-center">
              <MapPin className="mr-1 h-4 w-4" />
              <span>{project.location}</span>
            </div>
          )}
        </div>
        <Link href={`/proyectos/${project.id}`}>
          <Button
            variant="outline"
            className="w-full group-hover:bg-primary group-hover:text-white transition-colors bg-transparent"
          >
            Ver proyecto
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}

export function ProjectCardWithButton({ project }: ProjectCardProps) {
  const { openBudgetModal } = useBudgetModal()
  const displayDate = project.date || project.year || "N/A"
  const displayStatus = project.status || "completed"

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <Badge variant={displayStatus === "completed" ? "default" : "secondary"}>
            {displayStatus === "completed"
              ? "Completado"
              : displayStatus === "in-progress"
                ? "En progreso"
                : "Planificado"}
          </Badge>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="mb-3">
          <Badge variant="outline">{project.category}</Badge>
        </div>
        <h3 className="mb-3 text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="mb-4 text-gray-600 line-clamp-2">{project.description}</p>
        <div className="mb-4 flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Calendar className="mr-1 h-4 w-4" />
            <span>{displayDate}</span>
          </div>
          {project.location && (
            <div className="flex items-center">
              <MapPin className="mr-1 h-4 w-4" />
              <span>{project.location}</span>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <Link href={`/proyectos/${project.id}`} className="flex-1">
            <Button variant="outline" className="w-full bg-transparent">
              Ver proyecto
            </Button>
          </Link>
          <Button onClick={openBudgetModal} className="flex-1 bg-primary hover:bg-primary/90 text-white">
            Presupuesto
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default ProjectCard
