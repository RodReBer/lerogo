/**
 * Test Firebase connection
 * Run with: node scripts/test-firebase.js
 */

const { initializeApp } = require("firebase/app")
const { getFirestore, collection, addDoc, getDocs, Timestamp } = require("firebase/firestore")
const { getStorage, ref, uploadString, getDownloadURL } = require("firebase/storage")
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

console.log("=== Firebase Configuration ===")
console.log("Project ID:", firebaseConfig.projectId)
console.log("Storage Bucket:", firebaseConfig.storageBucket)
console.log("")

async function testFirestore() {
    console.log("=== Testing Firestore ===")

    try {
        const app = initializeApp(firebaseConfig)
        const db = getFirestore(app)

        // Try to write a test document
        console.log("Writing test document...")
        const testRef = await addDoc(collection(db, "test"), {
            message: "Hello from migration script!",
            timestamp: Timestamp.now(),
        })
        console.log("✅ Firestore Write: SUCCESS (Doc ID: " + testRef.id + ")")

        // Try to read
        console.log("Reading documents...")
        const snapshot = await getDocs(collection(db, "test"))
        console.log("✅ Firestore Read: SUCCESS (" + snapshot.size + " docs)")

    } catch (error) {
        console.log("❌ Firestore Error:", error.code || error.message)
        console.log("")
        console.log("To fix this, go to Firebase Console > Firestore Database > Rules")
        console.log("And set the rules to:")
        console.log(`
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
`)
    }
}

async function testStorage() {
    console.log("\n=== Testing Storage ===")

    try {
        const app = initializeApp(firebaseConfig, "storage-test")
        const storage = getStorage(app)

        // Try to write a test file
        console.log("Uploading test file...")
        const testRef = ref(storage, "test/hello.txt")
        await uploadString(testRef, "Hello World!", "raw")
        console.log("✅ Storage Write: SUCCESS")

        // Try to get URL
        const url = await getDownloadURL(testRef)
        console.log("✅ Storage URL: SUCCESS")
        console.log("   URL:", url)

    } catch (error) {
        console.log("❌ Storage Error:", error.code || error.message)
        console.log("")
        console.log("To fix this, go to Firebase Console > Storage > Rules")
        console.log("And set the rules to:")
        console.log(`
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true;
    }
  }
}
`)
    }
}

async function main() {
    await testFirestore()
    await testStorage()

    console.log("\n=== Done ===")
    console.log("If you see errors above, please configure Firebase rules first.")
    console.log("Then run this script again to verify the fix.")
}

main().catch(console.error)
