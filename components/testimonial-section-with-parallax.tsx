"use client"

import ParallaxSection from "./parallax-section"
import TestimonialSlider from "./testimonial-slider"

export default function TestimonialSectionWithParallax() {
  return (
    <ParallaxSection
      backgroundImage="/placeholder.svg?height=800&width=1920"
      overlayColor="rgba(17, 24, 39, 0.85)" // bg-gray-900 con transparencia
    >
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Lo que dicen nuestros clientes</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
          La satisfacción de nuestros clientes es nuestro mayor logro
        </p>
      </div>

      <div className="mt-16">
        <TestimonialSlider />
      </div>
    </ParallaxSection>
  )
}
