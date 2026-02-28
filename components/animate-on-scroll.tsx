"use client"

import { type ReactNode, type CSSProperties } from "react"

type AnimationType =
  | "fade-in-up"
  | "fade-in"
  | "slide-in-left"
  | "slide-in-right"
  | "scale-in"

interface AnimateOnScrollProps {
  children: ReactNode
  animation?: AnimationType
  delay?: number
  duration?: number
  threshold?: number
  className?: string
  style?: CSSProperties
  once?: boolean
}

/**
 * Componente simplificado que renderiza los hijos directamente.
 * Se eliminó la lógica de IntersectionObserver para mejorar el rendimiento de carga
 * y evitar retrasos en la visualización, según lo solicitado.
 */
export function AnimateOnScroll({
  children,
  className = "",
  style = {},
}: AnimateOnScrollProps) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  )
}

interface StaggerContainerProps {
  children: ReactNode[]
  staggerDelay?: number
  animation?: AnimationType
  duration?: number
  className?: string
  itemClassName?: string
}

/**
 * Contenedor simplificado (sin animaciones stagger).
 */
export function StaggerContainer({
  children,
  className = "",
  itemClassName = "",
}: StaggerContainerProps) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <div key={index} className={itemClassName}>
          {child}
        </div>
      ))}
    </div>
  )
}

export default AnimateOnScroll
