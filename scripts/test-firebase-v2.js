/**
 * Test Firebase connection - writes results to file
 * Run with: node scripts/test-firebase-v2.js
 */

const { initializeApp } = require("firebase/app")
const { getFirestore, collection, addDoc, getDocs, Timestamp } = require("firebase/firestore")
const { getStorage, ref, uploadString, getDownloadURL } = require("firebase/storage")
const fs = require("fs")
require("dotenv").config({ path: ".env.local" })

const results = []
function log(msg) {
    console.log(msg)
    results.push(msg)
}

// Firebase configuration from environment
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

async function run() {
    log("=== Firebase Test ===")
    log("Project: " + firebaseConfig.projectId)
    log("Bucket: " + firebaseConfig.storageBucket)
    log("")

    const app = initializeApp(firebaseConfig)

    // Test Firestore
    log("Testing Firestore...")
    try {
        const db = getFirestore(app)
        const testRef = await addDoc(collection(db, "test"), {
            message: "Test " + Date.now(),
            timestamp: Timestamp.now(),
        })
        log("Firestore: OK (ID: " + testRef.id + ")")
    } catch (e) {
        log("Firestore ERROR: " + (e.code || e.message))
    }

    // Test Storage
    log("")
    log("Testing Storage...")
    try {
        const storage = getStorage(app)
        const testRef = ref(storage, "test/hello-" + Date.now() + ".txt")
        await uploadString(testRef, "Hello!", "raw")
        const url = await getDownloadURL(testRef)
        log("Storage: OK")
        log("URL: " + url.substring(0, 80) + "...")
    } catch (e) {
        log("Storage ERROR: " + (e.code || e.message))
    }

    log("")
    log("=== Done ===")

    // Write results to file
    fs.writeFileSync("firebase-test-results.txt", results.join("\n"), "utf8")
    log("Results saved to firebase-test-results.txt")
}

run().catch(e => {
    log("Fatal error: " + e.message)
    fs.writeFileSync("firebase-test-results.txt", results.join("\n"), "utf8")
})
