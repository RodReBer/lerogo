import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    orderBy,
    where,
    Timestamp,
} from "firebase/firestore"
import {
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject,
    listAll,
} from "firebase/storage"
import { db, storage } from "./firebase"

// Types
export interface ProjectMedia {
    id: string
    url: string
    type: "image" | "video"
    name: string
    order: number
}

export interface ProjectCategory {
    id: string
    name: string
    slug: string
    description?: string
    coverImage?: string
    order: number
    createdAt: Timestamp
    updatedAt: Timestamp
}

export interface Project {
    id: string
    categoryIds?: string[] // Array of category IDs this project belongs to
    categoryId?: string // Legacy single-category field used by migrated projects
    categoryName?: string // Legacy category name used by migrated projects
    name: string
    slug: string
    description?: string
    media: ProjectMedia[]
    serviceIds?: string[] // Array of service slugs this project relates to
    order: number
    createdAt: Timestamp
    updatedAt: Timestamp
}

export interface ProjectImage {
    url: string
    projectName: string
    categoryName: string
}


// Collection references
const categoriesCollection = collection(db, "projectCategories")
const projectsCollection = collection(db, "projects")

function getProjectCategoryIds(project: Project): string[] {
    if (Array.isArray(project.categoryIds)) {
        return project.categoryIds
    }

    return project.categoryId ? [project.categoryId] : []
}

function getProjectCategoryName(
    project: Project,
    categoryById: Map<string, string>
): string {
    if (project.categoryName) {
        return project.categoryName
    }

    return (
        getProjectCategoryIds(project)
            .map(categoryId => categoryById.get(categoryId))
            .find(Boolean) || "Proyecto"
    )
}

// ============ CATEGORY FUNCTIONS ============

export async function getCategories(): Promise<ProjectCategory[]> {
    const q = query(categoriesCollection, orderBy("order", "asc"))
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as ProjectCategory[]
}

export async function getCategoryById(id: string): Promise<ProjectCategory | null> {
    const docRef = doc(categoriesCollection, id)
    const snapshot = await getDoc(docRef)
    if (!snapshot.exists()) return null
    return { id: snapshot.id, ...snapshot.data() } as ProjectCategory
}

export async function getCategoryBySlug(slug: string): Promise<ProjectCategory | null> {
    const q = query(categoriesCollection, where("slug", "==", slug))
    const snapshot = await getDocs(q)
    if (snapshot.empty) return null
    const docData = snapshot.docs[0]
    return { id: docData.id, ...docData.data() } as ProjectCategory
}

export async function createCategory(data: Omit<ProjectCategory, "id" | "createdAt" | "updatedAt">): Promise<string> {
    const now = Timestamp.now()
    const docRef = await addDoc(categoriesCollection, {
        ...data,
        createdAt: now,
        updatedAt: now,
    })
    return docRef.id
}

export async function updateCategory(id: string, data: Partial<ProjectCategory>): Promise<void> {
    const docRef = doc(categoriesCollection, id)
    await updateDoc(docRef, {
        ...data,
        updatedAt: Timestamp.now(),
    })
}

export async function deleteCategory(id: string): Promise<void> {
    // First delete all projects in this category
    const projects = await getProjectsByCategory(id)
    for (const project of projects) {
        await deleteProject(project.id)
    }

    // Then delete the category
    const docRef = doc(categoriesCollection, id)
    await deleteDoc(docRef)
}

// ============ PROJECT FUNCTIONS ============

export async function getProjects(): Promise<Project[]> {
    const q = query(projectsCollection, orderBy("order", "asc"))
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as Project[]
}

export async function getProjectsByCategory(categoryId: string): Promise<Project[]> {
    const categoryIdsQuery = query(
        projectsCollection,
        where("categoryIds", "array-contains", categoryId)
    )
    const legacyCategoryQuery = query(
        projectsCollection,
        where("categoryId", "==", categoryId)
    )

    const [categoryIdsSnapshot, legacyCategorySnapshot] = await Promise.all([
        getDocs(categoryIdsQuery),
        getDocs(legacyCategoryQuery),
    ])

    const projectsById = new Map<string, Project>()
    categoryIdsSnapshot.docs.forEach((doc) => {
        projectsById.set(doc.id, { id: doc.id, ...doc.data() } as Project)
    })
    legacyCategorySnapshot.docs.forEach((doc) => {
        projectsById.set(doc.id, { id: doc.id, ...doc.data() } as Project)
    })

    const projects = Array.from(projectsById.values())
    // Sort in memory instead
    return projects.sort((a, b) => a.order - b.order)
}


export async function getProjectById(id: string): Promise<Project | null> {
    const docRef = doc(projectsCollection, id)
    const snapshot = await getDoc(docRef)
    if (!snapshot.exists()) return null
    return { id: snapshot.id, ...snapshot.data() } as Project
}

export async function createProject(data: Omit<Project, "id" | "createdAt" | "updatedAt">): Promise<string> {
    const now = Timestamp.now()
    const docRef = await addDoc(projectsCollection, {
        ...data,
        createdAt: now,
        updatedAt: now,
    })
    return docRef.id
}

export async function updateProject(id: string, data: Partial<Project>): Promise<void> {
    const docRef = doc(projectsCollection, id)
    await updateDoc(docRef, {
        ...data,
        updatedAt: Timestamp.now(),
    })
}

export async function deleteProject(id: string): Promise<void> {
    // Get project to delete its media
    const project = await getProjectById(id)
    if (project) {
        // Delete all media files from storage
        for (const media of project.media) {
            try {
                // Changed to simpler structure without category subdirectory
                const mediaRef = ref(storage, `projects/${id}/${media.name}`)
                await deleteObject(mediaRef)
            } catch (error) {
                console.error(`Error deleting media: ${media.name}`, error)
            }
        }
    }

    // Delete the project document
    const docRef = doc(projectsCollection, id)
    await deleteDoc(docRef)
}

// ============ MEDIA FUNCTIONS ============

export async function uploadProjectMedia(
    projectId: string,
    file: File,
    order: number
): Promise<ProjectMedia> {
    const fileName = `${Date.now()}_${file.name}`
    const filePath = `projects/${projectId}/${fileName}`
    const storageRef = ref(storage, filePath)

    // Upload file
    await uploadBytes(storageRef, file)

    // Get download URL
    const url = await getDownloadURL(storageRef)

    // Determine type
    const type = file.type.startsWith("video/") ? "video" : "image"

    return {
        id: fileName,
        url,
        type,
        name: fileName,
        order,
    }
}

export async function deleteProjectMedia(
    projectId: string,
    mediaName: string
): Promise<void> {
    const filePath = `projects/${projectId}/${mediaName}`
    const storageRef = ref(storage, filePath)
    await deleteObject(storageRef)
}

export async function uploadCategoryCover(
    categoryId: string,
    file: File
): Promise<string> {
    const fileName = `cover_${Date.now()}_${file.name}`
    const filePath = `categories/${categoryId}/${fileName}`
    const storageRef = ref(storage, filePath)

    await uploadBytes(storageRef, file)
    return await getDownloadURL(storageRef)
}

// ============ UTILITY FUNCTIONS ============

export function generateSlug(name: string): string {
    return name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Remove accents
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
}

// ============ SERVICE-RELATED QUERIES ============

// Get projects that are linked to a specific service
export async function getProjectsByService(serviceSlug: string): Promise<Project[]> {
    const q = query(
        projectsCollection,
        where("serviceIds", "array-contains", serviceSlug)
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as Project[]
}

// Get a specified number of random projects (for homepage featured section)
export async function getRandomProjects(limit: number = 6): Promise<Project[]> {
    const allProjects = await getProjects()

    // Filter projects that have at least one image
    const projectsWithImages = allProjects.filter(p =>
        p.media.some(m => m.type === "image")
    )

    // Shuffle and return limited amount
    const shuffled = projectsWithImages.sort(() => Math.random() - 0.5)
    return shuffled.slice(0, limit)
}

// Get all unique images from all projects (for homepage gallery)
export async function getAllProjectImages(limit?: number): Promise<ProjectImage[]> {
    const allProjects = await getProjects()
    const allCategories = await getCategories()
    const categoryById = new Map(allCategories.map(category => [category.id, category.name]))

    const images: ProjectImage[] = []
    allProjects.forEach(project => {
        const categoryName = getProjectCategoryName(project, categoryById)

        project.media?.forEach(m => {
            if (m.type === "image") {
                images.push({
                    url: m.url,
                    projectName: project.name,
                    categoryName,
                })
            }
        })
    })

    // Shuffle
    const shuffled = images.sort(() => Math.random() - 0.5)
    return limit ? shuffled.slice(0, limit) : shuffled
}

