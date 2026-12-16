"use client"

import { useQuery, useQueryClient } from "@tanstack/react-query"
import type { ProjectCategory, Project } from "@/lib/firebase-projects"

// Firebase se carga recién cuando se piden proyectos: así no pesa en la carga inicial de cada página.
const loadProjectsApi = () => import("@/lib/firebase-projects")

// Query keys for cache management
export const projectKeys = {
    all: ["projects"] as const,
    categories: () => [...projectKeys.all, "categories"] as const,
    projects: () => [...projectKeys.all, "list"] as const,
    projectsByCategory: (categoryId: string) => [...projectKeys.projects(), { categoryId }] as const,
    projectsByService: (serviceSlug: string) => [...projectKeys.projects(), { serviceSlug }] as const,
    allImages: (limit?: number) => [...projectKeys.all, "images", { limit }] as const,
    randomProjects: (limit: number) => [...projectKeys.all, "random", { limit }] as const,
}

// Hook to invalidate all project-related cache (for admin mutations)
export function useInvalidateProjects() {
    const queryClient = useQueryClient()

    return {
        invalidateAll: () => queryClient.invalidateQueries({ queryKey: projectKeys.all }),
        invalidateCategories: () => queryClient.invalidateQueries({ queryKey: projectKeys.categories() }),
        invalidateProjects: () => queryClient.invalidateQueries({ queryKey: projectKeys.projects() }),
    }
}

// Hook to get all categories
export function useCategories() {
    return useQuery({
        queryKey: projectKeys.categories(),
        queryFn: async () => (await loadProjectsApi()).getCategories(),
        staleTime: 10 * 60 * 1000, // 10 minutes - categories don't change often
    })
}

// Hook to get all projects
export function useProjects() {
    return useQuery({
        queryKey: projectKeys.projects(),
        queryFn: async () => (await loadProjectsApi()).getProjects(),
    })
}

// Hook to get projects by category
export function useProjectsByCategory(categoryId: string, enabled = true) {
    return useQuery({
        queryKey: projectKeys.projectsByCategory(categoryId),
        queryFn: async () => (await loadProjectsApi()).getProjectsByCategory(categoryId),
        enabled: enabled && !!categoryId,
    })
}

// Hook to get projects by service
export function useProjectsByService(serviceSlug: string, enabled = true) {
    return useQuery({
        queryKey: projectKeys.projectsByService(serviceSlug),
        queryFn: async () => (await loadProjectsApi()).getProjectsByService(serviceSlug),
        enabled: enabled && !!serviceSlug,
        staleTime: 5 * 60 * 1000, // 5 minutes
        structuralSharing: true, // Prevent unnecessary reference changes
    })
}

// Hook to get all project images (for homepage gallery)
export function useAllProjectImages(limit?: number) {
    return useQuery({
        queryKey: projectKeys.allImages(limit),
        queryFn: async () => (await loadProjectsApi()).getAllProjectImages(limit),
        staleTime: 5 * 60 * 1000, // 5 minutes
        structuralSharing: true,
    })
}

// Hook to get random projects
export function useRandomProjects(limit: number = 6) {
    return useQuery({
        queryKey: projectKeys.randomProjects(limit),
        queryFn: async () => (await loadProjectsApi()).getRandomProjects(limit),
        staleTime: 2 * 60 * 1000, // 2 minutes for random
    })
}
