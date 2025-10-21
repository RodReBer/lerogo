"use client"

import { useState } from "react"
import Image from "next/image"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ProjectCard from "@/components/project-card"
import Pagination from "@/components/pagination"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { projects } from "@/data/projects"
import { PageHero } from "@/components/page-hero"

export default function ProjectsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const projectsPerPage = 6

  // Calcular el total de páginas
  const totalPages = Math.ceil(projects.length / projectsPerPage)

  // Obtener los proyectos para la página actual
  const indexOfLastProject = currentPage * projectsPerPage
  const indexOfFirstProject = indexOfLastProject - projectsPerPage
  const currentProjects = projects.slice(indexOfFirstProject, indexOfLastProject)

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <PageHero 
          title="Nuestros Proyectos"
          subtitle="Explora nuestra galería de proyectos completados y descubre la calidad de nuestro trabajo"
          image="/placeholder.svg?height=800&width=1920"
        />

        {/* Projects Grid */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {currentProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12">
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
      <InstagramButton />
    </div>
  )
}
