"use client"

import { AdminAuthProvider } from "@/contexts/admin-auth-context"
import AdminProjectsPanel from "@/components/admin-projects-panel"

export default function AdminProjectsPage() {
    return (
        <AdminAuthProvider>
            <AdminProjectsPanel />
        </AdminAuthProvider>
    )
}
