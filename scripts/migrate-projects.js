/**
 * Script to migrate projects from local folder to Firebase
 * Run with: node scripts/migrate-projects.js
 */

const { initializeApp } = require("firebase/app")
const { getFirestore, collection, addDoc, Timestamp } = require("firebase/firestore")
const { getStorage, ref, uploadBytes, getDownloadURL } = require("firebase/storage")
const fs = require("fs")
const path = require("path")
require("dotenv").config({ path: ".env.local" })

// Firebase configuration from environment
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const storage = getStorage(app)

// Source folder with projects
const SOURCE_FOLDER = "C:\\Users\\Rodrigo\\Downloads\\PAGINA"

// Helper functions
function generateSlug(name) {
    return name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
}

function getMediaType(filename) {
    const ext = path.extname(filename).toLowerCase()
    const videoExts = [".mp4", ".mov", ".avi", ".webm", ".mkv"]
    return videoExts.includes(ext) ? "video" : "image"
}

function isMediaFile(filename) {
    const ext = path.extname(filename).toLowerCase()
    const mediaExts = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".mp4", ".mov", ".avi", ".webm"]
    return mediaExts.includes(ext)
}

async function uploadFile(filePath, storagePath) {
    const fileBuffer = fs.readFileSync(filePath)
    const storageRef = ref(storage, storagePath)

    // Determine content type
    const ext = path.extname(filePath).toLowerCase()
    const contentTypes = {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".gif": "image/gif",
        ".webp": "image/webp",
        ".mp4": "video/mp4",
        ".mov": "video/quicktime",
        ".avi": "video/x-msvideo",
        ".webm": "video/webm",
    }

    const metadata = {
        contentType: contentTypes[ext] || "application/octet-stream",
    }

    await uploadBytes(storageRef, fileBuffer, metadata)
    return await getDownloadURL(storageRef)
}

async function processCategory(categoryPath, categoryName, order) {
    console.log(`\n📁 Processing category: ${categoryName}`)

    // Create category in Firestore
    const now = Timestamp.now()
    const categoryRef = await addDoc(collection(db, "projectCategories"), {
        name: categoryName,
        slug: generateSlug(categoryName),
        description: "",
        coverImage: "",
        order: order,
        createdAt: now,
        updatedAt: now,
    })

    console.log(`  ✅ Created category: ${categoryName} (ID: ${categoryRef.id})`)

    // Get all items in category folder
    const items = fs.readdirSync(categoryPath)

    // Check if items are subdirectories (sub-projects) or direct files
    const subDirs = items.filter(item => {
        const itemPath = path.join(categoryPath, item)
        return fs.statSync(itemPath).isDirectory()
    })

    const directFiles = items.filter(item => {
        const itemPath = path.join(categoryPath, item)
        return fs.statSync(itemPath).isFile() && isMediaFile(item)
    })

    if (subDirs.length > 0) {
        // Process each subdirectory as a separate project
        for (let i = 0; i < subDirs.length; i++) {
            const subDir = subDirs[i]
            const subDirPath = path.join(categoryPath, subDir)
            await processProject(subDirPath, subDir, categoryRef.id, categoryName, i)
        }
    }

    if (directFiles.length > 0) {
        // Create a single project for direct files
        await processProject(categoryPath, categoryName, categoryRef.id, categoryName, 0, directFiles)
    }

    return categoryRef.id
}

async function processProject(projectPath, projectName, categoryId, categoryName, order, specificFiles = null) {
    console.log(`  📷 Processing project: ${projectName}`)

    // Get files to process
    let files
    if (specificFiles) {
        files = specificFiles
    } else {
        const allItems = fs.readdirSync(projectPath)
        files = allItems.filter(item => {
            const itemPath = path.join(projectPath, item)
            // Handle zip files - skip them for now
            if (item.endsWith(".zip")) {
                console.log(`    ⚠️  Skipping zip file: ${item}`)
                return false
            }
            return fs.statSync(itemPath).isFile() && isMediaFile(item)
        })
    }

    if (files.length === 0) {
        console.log(`    ⚠️  No media files found in ${projectName}`)
        return
    }

    // Create project in Firestore
    const now = Timestamp.now()
    const projectRef = await addDoc(collection(db, "projects"), {
        name: projectName,
        slug: generateSlug(projectName),
        description: "",
        categoryId: categoryId,
        categoryName: categoryName,
        media: [],
        order: order,
        createdAt: now,
        updatedAt: now,
    })

    console.log(`    ✅ Created project: ${projectName} (ID: ${projectRef.id})`)

    // Upload each file
    const media = []
    for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const filePath = path.join(projectPath, file)
        const fileName = `${Date.now()}_${i}_${file.replace(/\s+/g, "_")}`
        const storagePath = `projects/${categoryId}/${projectRef.id}/${fileName}`

        try {
            console.log(`    ⬆️  Uploading: ${file}`)
            const url = await uploadFile(filePath, storagePath)

            media.push({
                id: fileName,
                url: url,
                type: getMediaType(file),
                name: fileName,
                order: i,
            })

            console.log(`    ✅ Uploaded: ${file}`)
        } catch (error) {
            console.error(`    ❌ Error uploading ${file}:`, error.message)
        }
    }

    // Update project with media
    if (media.length > 0) {
        const { updateDoc, doc } = require("firebase/firestore")
        await updateDoc(doc(db, "projects", projectRef.id), {
            media: media,
            updatedAt: Timestamp.now(),
        })
        console.log(`    ✅ Updated project with ${media.length} media files`)
    }
}

async function main() {
    console.log("🚀 Starting migration from local folder to Firebase...")
    console.log(`📂 Source folder: ${SOURCE_FOLDER}`)
    console.log("")

    // Check if source folder exists
    if (!fs.existsSync(SOURCE_FOLDER)) {
        console.error(`❌ Source folder not found: ${SOURCE_FOLDER}`)
        process.exit(1)
    }

    // Get all categories (top-level folders)
    const categories = fs.readdirSync(SOURCE_FOLDER).filter(item => {
        const itemPath = path.join(SOURCE_FOLDER, item)
        return fs.statSync(itemPath).isDirectory()
    })

    console.log(`Found ${categories.length} categories: ${categories.join(", ")}`)

    // Process each category
    for (let i = 0; i < categories.length; i++) {
        const category = categories[i]
        const categoryPath = path.join(SOURCE_FOLDER, category)
        await processCategory(categoryPath, category, i)
    }

    console.log("\n\n✅ Migration completed!")
    console.log("🌐 You can now view your projects at /proyectos")
    console.log("⚙️  Manage them at /admin/proyectos")
}

main().catch(console.error)
