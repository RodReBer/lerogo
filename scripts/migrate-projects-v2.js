/**
 * Migrate projects from local folder to Firebase (v2 - improved)
 * Run with: node scripts/migrate-projects-v2.js
 */

const { initializeApp } = require("firebase/app")
const { getFirestore, collection, addDoc, updateDoc, doc, Timestamp } = require("firebase/firestore")
const { getStorage, ref, uploadBytes, getDownloadURL } = require("firebase/storage")
const fs = require("fs")
const path = require("path")
require("dotenv").config({ path: ".env.local" })

// Firebase config
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Source folder
const SOURCE_FOLDER = "C:\\Users\\Rodrigo\\Downloads\\PAGINA"

// Logging
const logs = []
function log(msg) {
    const timestamp = new Date().toISOString().substring(11, 19)
    const line = `[${timestamp}] ${msg}`
    console.log(line)
    logs.push(line)
}

function saveLog() {
    fs.writeFileSync("migration-log.txt", logs.join("\n"), "utf8")
}

// Helpers
function generateSlug(name) {
    return name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
}

function getMediaType(filename) {
    const ext = path.extname(filename).toLowerCase()
    return [".mp4", ".mov", ".avi", ".webm", ".mkv"].includes(ext) ? "video" : "image"
}

function isMediaFile(filename) {
    const ext = path.extname(filename).toLowerCase()
    return [".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".mp4", ".mov", ".avi", ".webm"].includes(ext)
}

async function uploadFile(storage, filePath, storagePath) {
    const fileBuffer = fs.readFileSync(filePath)
    const storageRef = ref(storage, storagePath)

    const ext = path.extname(filePath).toLowerCase()
    const contentTypes = {
        ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
        ".gif": "image/gif", ".webp": "image/webp", ".avif": "image/avif",
        ".mp4": "video/mp4", ".mov": "video/quicktime", ".webm": "video/webm",
    }

    await uploadBytes(storageRef, fileBuffer, { contentType: contentTypes[ext] || "application/octet-stream" })
    return await getDownloadURL(storageRef)
}

async function main() {
    log("=== Migration v2 Start ===")
    log("Source: " + SOURCE_FOLDER)
    log("Project: " + firebaseConfig.projectId)
    log("Bucket: " + firebaseConfig.storageBucket)
    log("")

    if (!fs.existsSync(SOURCE_FOLDER)) {
        log("ERROR: Source folder not found!")
        saveLog()
        return
    }

    const app = initializeApp(firebaseConfig)
    const db = getFirestore(app)
    const storage = getStorage(app)

    // Get categories (top-level folders)
    const categories = fs.readdirSync(SOURCE_FOLDER).filter(item => {
        return fs.statSync(path.join(SOURCE_FOLDER, item)).isDirectory()
    })

    log(`Found ${categories.length} categories: ${categories.join(", ")}`)
    log("")

    for (let catIndex = 0; catIndex < categories.length; catIndex++) {
        const categoryName = categories[catIndex]
        const categoryPath = path.join(SOURCE_FOLDER, categoryName)

        log(`📁 [${catIndex + 1}/${categories.length}] Category: ${categoryName}`)

        try {
            // Create category
            const now = Timestamp.now()
            const catRef = await addDoc(collection(db, "projectCategories"), {
                name: categoryName,
                slug: generateSlug(categoryName),
                description: "",
                coverImage: "",
                order: catIndex,
                createdAt: now,
                updatedAt: now,
            })
            log(`   ✅ Created category ID: ${catRef.id}`)

            // Get items in category
            const items = fs.readdirSync(categoryPath)
            const subDirs = items.filter(item => fs.statSync(path.join(categoryPath, item)).isDirectory())
            const files = items.filter(item => {
                const itemPath = path.join(categoryPath, item)
                return fs.statSync(itemPath).isFile() && isMediaFile(item)
            })

            // If has subdirectories, each is a project
            if (subDirs.length > 0) {
                log(`   Found ${subDirs.length} sub-projects`)

                for (let projIndex = 0; projIndex < subDirs.length; projIndex++) {
                    const projName = subDirs[projIndex]
                    const projPath = path.join(categoryPath, projName)

                    await createProject(db, storage, catRef.id, categoryName, projName, projPath, projIndex)
                }
            }

            // If has direct files, create single project
            if (files.length > 0) {
                log(`   Found ${files.length} direct files`)
                await createProjectFromFiles(db, storage, catRef.id, categoryName, categoryName, categoryPath, files, 0)
            }

        } catch (error) {
            log(`   ❌ ERROR: ${error.code || error.message}`)
        }

        log("")
    }

    log("=== Migration Complete ===")
    saveLog()
    log("Log saved to migration-log.txt")
}

async function createProject(db, storage, categoryId, categoryName, projectName, projectPath, order) {
    log(`   📷 Project: ${projectName}`)

    // Get files (skip zips)
    const items = fs.readdirSync(projectPath)
    const files = items.filter(item => {
        if (item.endsWith(".zip")) {
            log(`      ⚠️  Skipping zip: ${item}`)
            return false
        }
        const itemPath = path.join(projectPath, item)
        return fs.statSync(itemPath).isFile() && isMediaFile(item)
    })

    if (files.length === 0) {
        log(`      ⚠️  No media files found, skipping`)
        return
    }

    await createProjectFromFiles(db, storage, categoryId, categoryName, projectName, projectPath, files, order)
}

async function createProjectFromFiles(db, storage, categoryId, categoryName, projectName, basePath, files, order) {
    const now = Timestamp.now()

    // Create project
    const projRef = await addDoc(collection(db, "projects"), {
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
    log(`      ✅ Created project ID: ${projRef.id}`)

    // Upload files
    const media = []
    for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const filePath = path.join(basePath, file)
        const cleanName = file.replace(/\s+/g, "_").replace(/[()]/g, "")
        const fileName = `${Date.now()}_${i}_${cleanName}`
        const storagePath = `projects/${categoryId}/${projRef.id}/${fileName}`

        try {
            log(`      ⬆️  [${i + 1}/${files.length}] Uploading: ${file}`)
            const url = await uploadFile(storage, filePath, storagePath)

            media.push({
                id: fileName,
                url: url,
                type: getMediaType(file),
                name: fileName,
                order: i,
            })
            log(`      ✅ Uploaded OK`)
        } catch (error) {
            log(`      ❌ Upload failed: ${error.code || error.message}`)
        }
    }

    // Update project with media
    if (media.length > 0) {
        await updateDoc(doc(db, "projects", projRef.id), {
            media: media,
            updatedAt: Timestamp.now(),
        })
        log(`      ✅ Project updated with ${media.length} files`)
    }
}

main().catch(e => {
    log("Fatal error: " + e.message)
    saveLog()
})
