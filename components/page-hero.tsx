"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

interface PageHeroProps {
  title: string
  subtitle?: string
  image?: string
}

export function PageHero({ title, subtitle, image = "/placeholder.svg?height=800&width=1920" }: PageHeroProps) {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.5}px)`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
      {/* Parallax Background Image */}
      <div ref={parallaxRef} className="absolute inset-0 w-full h-[120%]">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          priority
        />
        {/* Overlay oscuro para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 h-full flex items-center justify-center sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-4 drop-shadow-2xl">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto drop-shadow-lg">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Decorative bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
