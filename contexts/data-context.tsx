"use client"

import { createContext, useContext, useState, useEffect, type ReactNode, useMemo } from "react"
import { projects, type Project, getProjectById, getFeaturedProjects, projectCategories } from "@/data/projects"
import {
  blogPosts,
  type BlogPost,
  getPostBySlug,
  getFeaturedPosts,
  getCategories,
  getPostsByCategory,
  getRelatedPosts,
  getRecentPosts,
  searchPosts,
} from "@/data/blog-posts"
import { services, type Service, getServiceBySlug } from "@/data/services"

interface DataContextType {
  // Projects
  projects: Project[]
  projectCategories: string[]
  filteredProjects: Project[]
  selectedProjectCategory: string
  setSelectedProjectCategory: (category: string) => void
  getProjectById: (id: string | number) => Project | undefined
  getFeaturedProjects: () => Project[]
  getRelatedProjects: (project: Project, limit?: number) => Project[]

  // Blog Posts
  blogPosts: BlogPost[]
  filteredBlogPosts: BlogPost[]
  searchQuery: string
  setSearchQuery: (query: string) => void
  getPostBySlug: (slug: string) => BlogPost | undefined
  getFeaturedPosts: () => BlogPost[]
  getCategories: () => string[]
  getPostsByCategory: (category: string) => BlogPost[]
  getRelatedPosts: (post: BlogPost, limit?: number) => BlogPost[]
  getRecentPosts: (currentPostId: number, limit?: number) => BlogPost[]

  // Services
  services: Service[]
  getServiceBySlug: (slug: string) => Service | undefined

  // Loading states
  isLoading: boolean
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: ReactNode }) {
  // En un futuro, estos estados podrían llenarse con datos de una API
  const [isLoading, setIsLoading] = useState(true)
  const [selectedProjectCategory, setSelectedProjectCategory] = useState("Todos")
  const [searchQuery, setSearchQuery] = useState("")

  // Filtrar proyectos por categoría
  const filteredProjects = useMemo(() => {
    if (selectedProjectCategory === "Todos") {
      return projects
    }
    return projects.filter((project) => project.category === selectedProjectCategory)
  }, [selectedProjectCategory])

  // Posts filtrados basados en la búsqueda
  const filteredBlogPosts = searchQuery ? searchPosts(searchQuery) : blogPosts

  // Función para obtener proyectos relacionados
  const getRelatedProjectsLocal = (project: Project, limit = 3): Project[] => {
    return projects.filter((p) => p.category === project.category && p.id !== project.id).slice(0, limit)
  }

  // Simular carga de datos (en el futuro, esto sería una llamada a API real)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  const value = {
    // Projects
    projects,
    projectCategories,
    filteredProjects,
    selectedProjectCategory,
    setSelectedProjectCategory,
    getProjectById,
    getFeaturedProjects,
    getRelatedProjects: getRelatedProjectsLocal,

    // Blog Posts
    blogPosts,
    filteredBlogPosts,
    searchQuery,
    setSearchQuery,
    getPostBySlug,
    getFeaturedPosts,
    getCategories,
    getPostsByCategory,
    getRelatedPosts,
    getRecentPosts,

    // Services
    services,
    getServiceBySlug,

    // Loading states
    isLoading,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
