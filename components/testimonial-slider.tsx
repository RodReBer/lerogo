"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    id: 1,
    content:
      "Trabajar con esta constructora fue una experiencia excepcional. Su atención al detalle y compromiso con la calidad superaron todas nuestras expectativas.",
    author: "Carlos Rodríguez",
    position: "Director de Desarrollo, Grupo Inmobiliario XYZ",
    avatar: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 2,
    content:
      "Entregaron nuestro proyecto comercial a tiempo y dentro del presupuesto. Su equipo profesional hizo que todo el proceso fuera fluido y sin complicaciones.",
    author: "María González",
    position: "CEO, Cadena de Tiendas Retail",
    avatar: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 3,
    content:
      "La calidad de construcción y atención al cliente son incomparables. Han sido nuestros socios de confianza en múltiples proyectos durante los últimos 5 años.",
    author: "Javier Méndez",
    position: "Gerente de Proyectos, Desarrolladora Urbana",
    avatar: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 4,
    content:
      "Su experiencia en la construcción de infraestructuras complejas fue fundamental para el éxito de nuestro proyecto. Recomendaría sus servicios sin dudarlo.",
    author: "Ana Martínez",
    position: "Directora de Operaciones, Grupo Hotelero",
    avatar: "/placeholder.svg?height=80&width=80",
  },
]

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(true)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    if (!autoplay) return

    const interval = setInterval(() => {
      nextTestimonial()
    }, 5000)

    return () => clearInterval(interval)
  }, [autoplay, currentIndex])

  return (
    <div className="relative">
      <Card className="bg-secondary-light border-secondary">
        <CardContent className="p-8">
          <div className="flex flex-col items-center text-center">
            <Quote className="h-12 w-12 text-primary-light mb-6" />
            <p className="text-xl md:text-2xl text-white mb-8">{testimonials[currentIndex].content}</p>
            <div className="flex flex-col items-center">
              <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-primary-light">
                <Image
                  src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                  alt={testimonials[currentIndex].author}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-4">
                <h4 className="font-bold text-white">{testimonials[currentIndex].author}</h4>
                <p className="text-secondary-light">{testimonials[currentIndex].position}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="absolute top-1/2 left-0 -translate-y-1/2 flex justify-between w-full px-4">
        <Button
          variant="outline"
          size="icon"
          onClick={prevTestimonial}
          className="h-10 w-10 rounded-full bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
          onMouseEnter={() => setAutoplay(false)}
          onMouseLeave={() => setAutoplay(true)}
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="sr-only">Anterior</span>
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={nextTestimonial}
          className="h-10 w-10 rounded-full bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
          onMouseEnter={() => setAutoplay(false)}
          onMouseLeave={() => setAutoplay(true)}
        >
          <ChevronRight className="h-5 w-5" />
          <span className="sr-only">Siguiente</span>
        </Button>
      </div>

      <div className="mt-6 flex justify-center space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`h-2 w-2 rounded-full ${index === currentIndex ? "bg-primary-light" : "bg-secondary-light"}`}
            onClick={() => {
              setCurrentIndex(index)
              setAutoplay(false)
              setTimeout(() => setAutoplay(true), 10000)
            }}
          >
            <span className="sr-only">Testimonio {index + 1}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
