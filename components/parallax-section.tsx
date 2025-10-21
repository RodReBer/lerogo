"use client"

import { useEffect, useState, useRef, type ReactNode } from "react"

interface ParallaxSectionProps {
  children: ReactNode
  backgroundImage: string
  overlayColor?: string
  speed?: number
}

export default function ParallaxSection({
  children,
  backgroundImage,
  overlayColor = "rgba(0, 0, 0, 0.5)",
  speed = 0.5,
}: ParallaxSectionProps) {
  const [scrollY, setScrollY] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setScrollY(window.scrollY)
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const yPos = scrollY * speed

  return (
    <section ref={sectionRef} className="relative py-20 overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          transform: `translateY(${yPos}px)`,
        }}
      />

      <div className="absolute inset-0 z-0" style={{ backgroundColor: overlayColor }} />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}
