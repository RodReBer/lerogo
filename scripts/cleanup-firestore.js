/**
 * Cleanup Firestore - Delete all project categories and projects
 * Run with: node scripts/cleanup-firestore.js
 */

const { initializeApp } = require("firebase/app")
const { getFirestore, collection, getDocs, deleteDoc, doc } = require("firebase/firestore")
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

const results = []
function log(msg) {
    console.log(msg)
    results.push(msg)
}

async function deleteCollection(db, collectionName) {
    log(`Deleting collection: ${collectionName}`)
    const snapshot = await getDocs(collection(db, collectionName))
    log(`  Found ${snapshot.size} documents`)

    let deleted = 0
    for (const docSnapshot of snapshot.docs) {
        await deleteDoc(doc(db, collectionName, docSnapshot.id))
        deleted++
    }
    log(`  Deleted ${deleted} documents`)
    return deleted
}

async function main() {
    log("=== Cleanup Firestore ===")
    log("Project: " + firebaseConfig.projectId)
    log("")

    const app = initializeApp(firebaseConfig)
    const db = getFirestore(app)

    try {
        // Delete projects first (they reference categories)
        await deleteCollection(db, "projects")
        log("")

        // Delete categories
        await deleteCollection(db, "projectCategories")
        log("")

        // Delete test collection
        await deleteCollection(db, "test")

        log("")
        log("=== Cleanup Complete ===")
    } catch (error) {
        log("ERROR: " + (error.code || error.message))
    }

    fs.writeFileSync("cleanup-results.txt", results.join("\n"), "utf8")
    log("Results saved to cleanup-results.txt")
}

main().catch(e => {
    log("Fatal: " + e.message)
    fs.writeFileSync("cleanup-results.txt", results.join("\n"), "utf8")
})
