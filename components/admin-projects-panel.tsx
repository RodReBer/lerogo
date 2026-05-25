"use client"

import { useState, useEffect, useCallback } from "react"
import { useAdminAuth } from "@/contexts/admin-auth-context"
import {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
    uploadProjectMedia,
    generateSlug,
    Project,
    ProjectMedia,
    ProjectCategory,
} from "@/lib/firebase-projects"
import { services } from "@/data/services"
import {
    Plus,
    Trash2,
    Edit,
    Upload,
    X,
    Image as ImageIcon,
    Video,
    Loader2,
    Save,
    LogOut,
    Check,
    FolderOpen,
} from "lucide-react"
import Image from "next/image"

type ProjectFormData = Pick<Project, "name" | "slug" | "categoryIds"> &
    Pick<Partial<Project>, "description" | "serviceIds">

// Login Component
function AdminLogin() {
    const { login } = useAdminAuth()
    const [email, setEmail] = useState(process.env.NEXT_PUBLIC_ADMIN_EMAIL || "")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setIsSubmitting(true)

        try {
            await login(email, password)
        } catch {
            setError("No se pudo iniciar sesión. Revisá el email y la contraseña.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900">
            <div className="bg-gray-800 p-8  shadow-2xl max-w-md w-full mx-4">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-primary/20  flex items-center justify-center mx-auto mb-4">
                        <FolderOpen className="w-8 h-8 text-primary" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">Panel de Proyectos</h1>
                    <p className="text-gray-400 mt-2">Ingresa la contraseña de administrador</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600  text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        required
                    />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Contraseña"
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600  text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        required
                    />
                    {error && <p className="text-red-400 text-sm">{error}</p>}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-primary hover:bg-primary/90 text-white font-medium  transition-colors disabled:opacity-60"
                    >
                        {isSubmitting ? "Ingresando..." : "Ingresar"}
                    </button>
                </form>
            </div>
        </div>
    )
}

// Main Admin Panel
export default function AdminProjectsPanel() {
    const { isAuthenticated, isLoading, logout } = useAdminAuth()
    const [projects, setProjects] = useState<Project[]>([])
    const [loading, setLoading] = useState(true)
    const [uploading, setUploading] = useState(false)

    // Modal states
    const [showProjectModal, setShowProjectModal] = useState(false)
    const [editingProject, setEditingProject] = useState<Project | null>(null)

    // Load data
    const loadProjects = useCallback(async () => {
        try {
            setLoading(true)
            const projs = await getProjects()
            setProjects(projs)
        } catch (error) {
            console.error("Error loading projects:", error)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        if (isAuthenticated) {
            loadProjects()
        }
    }, [isAuthenticated, loadProjects])

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-900">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        )
    }

    if (!isAuthenticated) {
        return <AdminLogin />
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Header */}
            <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-40">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <h1 className="text-xl font-bold">Proyectos</h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => {
                                setEditingProject(null)
                                setShowProjectModal(true)
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90  font-medium transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            Nuevo Proyecto
                        </button>
                        <button
                            onClick={() => {
                                void logout()
                            }}
                            className="p-2 hover:bg-gray-700  transition-colors text-gray-400 hover:text-white"
                            title="Cerrar sesión"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="container mx-auto px-4 py-8">
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                ) : (
                    <ProjectsGrid
                        projects={projects}
                        onEdit={(project) => {
                            setEditingProject(project)
                            setShowProjectModal(true)
                        }}
                        onDelete={async (projectId) => {
                            if (confirm("¿Eliminar este proyecto y todas sus imágenes?")) {
                                await deleteProject(projectId)
                                loadProjects()
                            }
                        }}
                    />
                )}
            </main>

            {/* Project Modal */}
            {showProjectModal && (
                <ProjectModal
                    project={editingProject}
                    onClose={() => {
                        setShowProjectModal(false)
                        setEditingProject(null)
                    }}
                    onSave={async (data, newMedia) => {
                        setUploading(true)
                        try {
                            let projectId = editingProject?.id

                            if (editingProject) {
                                await updateProject(editingProject.id, data)
                            } else {
                                projectId = await createProject({
                                    ...data,
                                    categoryIds: [],
                                    media: [],
                                    order: projects.length,
                                })
                            }

                            // Upload new media
                            if (projectId && newMedia.length > 0) {
                                const uploadedMedia: ProjectMedia[] = editingProject?.media || []
                                for (let i = 0; i < newMedia.length; i++) {
                                    const media = await uploadProjectMedia(
                                        projectId,
                                        newMedia[i],
                                        uploadedMedia.length + i
                                    )
                                    uploadedMedia.push(media)
                                }
                                await updateProject(projectId, { media: uploadedMedia })
                            }

                            loadProjects()
                            setShowProjectModal(false)
                            setEditingProject(null)
                        } catch (error) {
                            console.error("Error saving project:", error)
                            alert("Error al guardar el proyecto")
                        } finally {
                            setUploading(false)
                        }
                    }}
                    uploading={uploading}
                />
            )}
        </div>
    )
}

// Projects Grid
function ProjectsGrid({
    projects,
    onEdit,
    onDelete,
}: {
    projects: Project[]
    onEdit: (project: Project) => void
    onDelete: (id: string) => void
}) {
    if (projects.length === 0) {
        return (
            <div className="text-center py-20 text-gray-400">
                <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No hay proyectos creados</p>
                <p className="text-sm">Crea un nuevo proyecto para empezar</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.map((project) => (
                <div
                    key={project.id}
                    className="group bg-gray-800  overflow-hidden hover:ring-2 hover:ring-primary transition-all"
                >
                    {/* Cover Image */}
                    <div className="aspect-video bg-gray-700 relative">
                        {project.media.length > 0 ? (
                            project.media[0].type === "video" ? (
                                <video
                                    src={project.media[0].url}
                                    className="w-full h-full object-cover"
                                    muted
                                />
                            ) : (
                                <Image
                                    src={project.media[0].url}
                                    alt={project.name}
                                    fill
                                    className="object-cover"
                                />
                            )
                        ) : (
                            <div className="flex items-center justify-center h-full">
                                <ImageIcon className="w-12 h-12 text-gray-500" />
                            </div>
                        )}

                        {/* Media Count */}
                        <div className="absolute bottom-2 left-2 px-2 py-1 bg-gray-900/80  text-xs">
                            {project.media.length} archivos
                        </div>

                        {/* Actions */}
                        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => onEdit(project)}
                                className="p-2 bg-gray-900/80 hover:bg-gray-900  transition-colors"
                            >
                                <Edit className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => onDelete(project.id)}
                                className="p-2 bg-red-600/80 hover:bg-red-600  transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                        <h3 className="font-bold text-lg mb-2">{project.name}</h3>

                        {/* Services */}
                        {project.serviceIds && project.serviceIds.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                                {project.serviceIds.map(slug => (
                                    <span key={slug} className="px-2 py-0.5 bg-primary/20 text-primary text-xs ">
                                        {services.find(s => s.slug === slug)?.title || slug}
                                    </span>
                                ))}
                            </div>
                        )}

                        {project.description && (
                            <p className="text-gray-400 text-sm mt-2 line-clamp-2">{project.description}</p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

// Categories Grid (igual que antes, simplificado)
function CategoriesGrid({
    categories,
    onEdit,
    onDelete,
}: {
    categories: ProjectCategory[]
    onEdit: (cat: ProjectCategory) => void
    onDelete: (id: string) => void
}) {
    if (categories.length === 0) {
        return (
            <div className="text-center py-20 text-gray-400">
                <FolderOpen className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No hay categorías creadas</p>
                <p className="text-sm">Crea una nueva categoría para empezar</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category) => (
                <div
                    key={category.id}
                    className="group bg-gray-800  overflow-hidden hover:ring-2 hover:ring-primary transition-all"
                >
                    <div className="aspect-video bg-gray-700 relative flex items-center justify-center">
                        <FolderOpen className="w-12 h-12 text-gray-500" />

                        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => onEdit(category)}
                                className="p-2 bg-gray-900/80 hover:bg-gray-900  transition-colors"
                            >
                                <Edit className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => onDelete(category.id)}
                                className="p-2 bg-red-600/80 hover:bg-red-600  transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="p-4">
                        <h3 className="font-bold text-lg">{category.name}</h3>
                        {category.description && (
                            <p className="text-gray-400 text-sm mt-1 line-clamp-2">{category.description}</p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

// Category Modal (igual que antes)
function CategoryModal({
    category,
    onClose,
    onSave,
}: {
    category: ProjectCategory | null
    onClose: () => void
    onSave: (data: Partial<ProjectCategory>) => Promise<void>
}) {
    const [name, setName] = useState(category?.name || "")
    const [description, setDescription] = useState(category?.description || "")
    const [saving, setSaving] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!name.trim()) return

        setSaving(true)
        try {
            await onSave({
                name: name.trim(),
                slug: generateSlug(name.trim()),
                description: description.trim() || undefined,
            })
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800  max-w-md w-full p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">
                        {category ? "Editar Categoría" : "Nueva Categoría"}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-700 ">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Nombre *
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej: Cocinas"
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600  text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Descripción
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Descripción opcional..."
                            rows={3}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600  text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 bg-gray-700 hover:bg-gray-600  font-medium transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={saving || !name.trim()}
                            className="flex-1 py-3 bg-primary hover:bg-primary/90  font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {saving ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <Save className="w-4 h-4" />
                            )}
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

// Project Modal
function ProjectModal({
    project,
    onClose,
    onSave,
    uploading,
}: {
    project: Project | null
    onClose: () => void
    onSave: (data: ProjectFormData, newMedia: File[]) => Promise<void>
    uploading: boolean
}) {
    const [name, setName] = useState(project?.name || "")
    const [description, setDescription] = useState(project?.description || "")
    const [selectedServices, setSelectedServices] = useState<string[]>(project?.serviceIds || [])
    const [newFiles, setNewFiles] = useState<File[]>([])
    const [previewUrls, setPreviewUrls] = useState<string[]>([])

    const toggleService = (slug: string) => {
        setSelectedServices(prev =>
            prev.includes(slug)
                ? prev.filter(s => s !== slug)
                : [...prev, slug]
        )
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || [])
        setNewFiles((prev) => [...prev, ...files])

        const urls = files.map((file) => URL.createObjectURL(file))
        setPreviewUrls((prev) => [...prev, ...urls])
    }

    const removeNewFile = (index: number) => {
        setNewFiles((prev) => prev.filter((_, i) => i !== index))
        URL.revokeObjectURL(previewUrls[index])
        setPreviewUrls((prev) => prev.filter((_, i) => i !== index))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!name.trim()) return

        await onSave(
            {
                name: name.trim(),
                slug: generateSlug(name.trim()),
                description: description.trim() || undefined,
                categoryIds: [],
                serviceIds: selectedServices,
            },
            newFiles
        )
    }

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-gray-800  max-w-2xl w-full p-6 my-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">
                        {project ? "Editar Proyecto" : "Nuevo Proyecto"}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-700 ">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Nombre *
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej: Proyecto Casa García"
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600  text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Descripción
                        </label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Descripción opcional..."
                            rows={3}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600  text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        />
                    </div>

                    {/* Existing Media */}
                    {project && project.media.length > 0 && (
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Archivos actuales
                            </label>
                            <div className="grid grid-cols-4 gap-2">
                                {project.media.map((media, index) => (
                                    <div key={media.id} className="relative aspect-square bg-gray-700  overflow-hidden">
                                        {media.type === "video" ? (
                                            <video src={media.url} className="w-full h-full object-cover" muted />
                                        ) : (
                                            <Image src={media.url} alt="" fill className="object-cover" />
                                        )}
                                        <div className="absolute top-1 right-1">
                                            {media.type === "video" ? (
                                                <Video className="w-4 h-4 text-white drop-shadow" />
                                            ) : (
                                                <ImageIcon className="w-4 h-4 text-white drop-shadow" />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Service Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Vincular a servicios
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {services.map((service) => (
                                <button
                                    key={service.slug}
                                    type="button"
                                    onClick={() => toggleService(service.slug)}
                                    className={`
                                        flex items-center gap-2 px-3 py-2  text-sm font-medium transition-all
                                        ${selectedServices.includes(service.slug)
                                            ? "bg-primary text-white"
                                            : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                                        }
                                    `}
                                >
                                    <div className={`
                                        w-4 h-4  border flex items-center justify-center
                                        ${selectedServices.includes(service.slug)
                                            ? "bg-white border-white"
                                            : "border-gray-500"
                                        }
                                    `}>
                                        {selectedServices.includes(service.slug) && (
                                            <Check className="w-3 h-3 text-primary" />
                                        )}
                                    </div>
                                    <span className="truncate">{service.title}</span>
                                </button>
                            ))}
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            El proyecto aparecerá en las páginas de los servicios seleccionados
                        </p>
                    </div>

                    {/* New Files Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                            Agregar archivos
                        </label>

                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-600  cursor-pointer hover:border-primary transition-colors">
                            <Upload className="w-8 h-8 text-gray-400 mb-2" />
                            <span className="text-gray-400 text-sm">Click para subir imágenes o videos</span>
                            <input
                                type="file"
                                multiple
                                accept="image/*,video/*"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </label>

                        {/* Preview */}
                        {previewUrls.length > 0 && (
                            <div className="grid grid-cols-4 gap-2 mt-4">
                                {previewUrls.map((url, index) => (
                                    <div key={url} className="relative aspect-square bg-gray-700  overflow-hidden">
                                        {newFiles[index]?.type.startsWith("video/") ? (
                                            <video src={url} className="w-full h-full object-cover" muted />
                                        ) : (
                                            <Image src={url} alt="" fill className="object-cover" />
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => removeNewFile(index)}
                                            className="absolute top-1 right-1 p-1 bg-red-600 "
                                        >
                                            <X className="w-3 h-3" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={uploading}
                            className="flex-1 py-3 bg-gray-700 hover:bg-gray-600  font-medium transition-colors disabled:opacity-50"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={uploading || !name.trim()}
                            className="flex-1 py-3 bg-primary hover:bg-primary/90  font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {uploading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Subiendo...
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    Guardar
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
