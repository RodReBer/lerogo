/**
 * Update existing projects with serviceIds based on category
 * Run with: node scripts/update-project-services.js
 */

const { initializeApp } = require("firebase/app")
const { getFirestore, collection, getDocs, updateDoc, doc, Timestamp } = require("firebase/firestore")
const fs = require("fs")
require("dotenv").config({ path: ".env.local" })

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Mapping: Category name -> Service slugs
const CATEGORY_TO_SERVICES = {
    "BAÑOS": ["muebles", "carpinteria"],
    "COCINAS": ["muebles", "carpinteria"],
    "PLACARD": ["placares"],
    "PUERTAS Y VENTANAS": ["carpinteria"],
    "LOCALES COMERCIALES": ["locales-comerciales", "construccion"],
    "URUFARMA": ["locales-comerciales"],
}

const logs = []
function log(msg) {
    console.log(msg)
    logs.push(msg)
}

async function main() {
    log("=== Update Project Services ===")

    const app = initializeApp(firebaseConfig)
    const db = getFirestore(app)

    // Get all projects
    const projectsSnapshot = await getDocs(collection(db, "projects"))
    log(`Found ${projectsSnapshot.size} projects`)
    log("")

    let updated = 0
    for (const projectDoc of projectsSnapshot.docs) {
        const project = projectDoc.data()
        const categoryName = project.categoryName

        // Find matching services
        const services = CATEGORY_TO_SERVICES[categoryName] || []

        if (services.length > 0) {
            log(`Updating: ${project.name}`)
            log(`  Category: ${categoryName}`)
            log(`  Services: ${services.join(", ")}`)

            await updateDoc(doc(db, "projects", projectDoc.id), {
                serviceIds: services,
                updatedAt: Timestamp.now()
            })

            updated++
            log(`  ✅ Updated`)
        } else {
            log(`Skipping: ${project.name} (no matching services for ${categoryName})`)
        }
    }

    log("")
    log(`=== Done: Updated ${updated} projects ===`)

    fs.writeFileSync("update-services-log.txt", logs.join("\n"), "utf8")
    log("Log saved to update-services-log.txt")
}

main().catch(e => {
    log("Error: " + e.message)
    fs.writeFileSync("update-services-log.txt", logs.join("\n"), "utf8")
})
