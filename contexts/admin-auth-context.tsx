"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface AdminAuthContextType {
    isAuthenticated: boolean
    login: (password: string) => boolean
    logout: () => void
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined)

export function AdminAuthProvider({ children }: { children: ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    useEffect(() => {
        // Check if already authenticated
        const authStatus = sessionStorage.getItem("lerogo_admin_auth")
        if (authStatus === "true") {
            setIsAuthenticated(true)
        }
    }, [])

    const login = (password: string): boolean => {
        const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "lerogo2024admin"
        if (password === adminPassword) {
            setIsAuthenticated(true)
            sessionStorage.setItem("lerogo_admin_auth", "true")
            return true
        }
        return false
    }

    const logout = () => {
        setIsAuthenticated(false)
        sessionStorage.removeItem("lerogo_admin_auth")
    }

    return (
        <AdminAuthContext.Provider value={{ isAuthenticated, login, logout }}>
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
