"use client"

import { useEffect, useRef, useState } from "react"

interface AnimatedCounterProps {
    end: number
    duration?: number
    prefix?: string
    suffix?: string
    className?: string
    decimals?: number
}

/**
 * Contador animado que incrementa desde 0 hasta el valor final.
 * Se activa cuando entra en el viewport.
 */
export function AnimatedCounter({
    end,
    duration = 2000,
    prefix = "",
    suffix = "",
    className = "",
    decimals = 0,
}: AnimatedCounterProps) {
    const [count, setCount] = useState(0)
    const [hasAnimated, setHasAnimated] = useState(false)
    const ref = useRef<HTMLSpanElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true)
                    animateCount()
                }
            },
            { threshold: 0.3 }
        )

        if (ref.current) {
            observer.observe(ref.current)
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current)
            }
        }
    }, [hasAnimated])

    const animateCount = () => {
        const startTime = performance.now()
        const startValue = 0

        const updateCount = (currentTime: number) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)

            // Easing function: easeOutExpo para un final suave
            const easeOutExpo = 1 - Math.pow(2, -10 * progress)

            const currentValue = startValue + (end - startValue) * easeOutExpo
            setCount(currentValue)

            if (progress < 1) {
                requestAnimationFrame(updateCount)
            } else {
                setCount(end)
            }
        }

        requestAnimationFrame(updateCount)
    }

    const formattedCount = decimals > 0
        ? count.toFixed(decimals)
        : Math.round(count).toString()

    return (
        <span ref={ref} className={className}>
            {prefix}{formattedCount}{suffix}
        </span>
    )
}

interface StatCardProps {
    value: number
    label: string
    prefix?: string
    suffix?: string
    icon?: React.ReactNode
    delay?: number
}

/**
 * Card de estadística con contador animado y diseño premium.
 */
export function StatCard({
    value,
    label,
    prefix = "",
    suffix = "",
    icon,
    delay = 0,
}: StatCardProps) {
    return (
        <div
            className="text-center p-8 rounded-2xl transition-all duration-700 ease-out"
        >
            {icon && (
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-white">
                    {icon}
                </div>
            )}
            <div className="text-5xl md:text-6xl font-bold text-white mb-3 tracking-tight">
                <AnimatedCounter
                    end={value}
                    prefix={prefix}
                    suffix={suffix}
                    duration={2500}
                />
            </div>
            <div className="text-lg text-white/80 font-medium">{label}</div>
        </div>
    )
}

export default AnimatedCounter
