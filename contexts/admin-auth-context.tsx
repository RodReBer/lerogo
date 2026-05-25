"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    type User,
} from "firebase/auth"
import { auth } from "@/lib/firebase"

interface AdminAuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined)

export function AdminAuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser)
            setIsLoading(false)
        })

        return unsubscribe
    }, [])

    const value = useMemo<AdminAuthContextType>(() => ({
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        login: async (email: string, password: string) => {
            await signInWithEmailAndPassword(auth, email, password)
        },
        logout: async () => {
            await signOut(auth)
        },
    }), [isLoading, user])

    return (
        <AdminAuthContext.Provider value={value}>
            {children}
        </AdminAuthContext.Provider>
    )
}

export function useAdminAuth() {
    const context = useContext(AdminAuthContext)
    if (context === undefined) {
        throw new Error("useAdminAuth must be used within an AdminAuthProvider")
    }
    return context
}
