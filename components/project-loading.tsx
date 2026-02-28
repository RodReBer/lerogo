"use client"

import { Loader2, Hammer } from "lucide-react"

interface ProjectLoadingProps {
    message?: string
    variant?: "default" | "compact" | "construction"
}

export function ProjectLoading({
    message = "Cargando proyectos...",
    variant = "default"
}: ProjectLoadingProps) {
    if (variant === "compact") {
        return (
            <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
        )
    }

    if (variant === "construction") {
        return (
            <div className="flex flex-col items-center justify-center py-16">
                <div className="relative">
                    {/* Hammer animation */}
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                        <Hammer className="w-8 h-8 text-primary animate-bounce" style={{ animationDuration: "1s" }} />
                    </div>

                    {/* Dots animation */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                        <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                </div>
                <p className="mt-6 text-gray-500 text-sm">{message}</p>
            </div>
        )
    }

    // Default variant
    return (
        <div className="flex flex-col items-center justify-center py-16">
            <div className="relative">
                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
            <p className="mt-4 text-gray-500 text-sm">{message}</p>
        </div>
    )
}

export function ImageSkeleton({ className = "" }: { className?: string }) {
    return (
        <div className={`bg-gray-200 animate-pulse rounded-2xl ${className}`}>
            <div className="aspect-[4/3] flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-gray-300/50 flex items-center justify-center">
                    <Hammer className="w-6 h-6 text-gray-400" />
                </div>
            </div>
        </div>
    )
}

export function GallerySkeleton({ count = 6 }: { count?: number }) {
    return (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="break-inside-avoid bg-gray-200 animate-pulse rounded-2xl overflow-hidden"
                    style={{ animationDelay: `${i * 100}ms` }}
                >
                    <div
                        className="aspect-[4/3] flex items-center justify-center"
                        style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 2 === 0 ? "4/3" : "1/1" }}
                    >
                        <div className="w-10 h-10 rounded-full bg-gray-300/50 flex items-center justify-center">
                            <Hammer className="w-5 h-5 text-gray-400" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
