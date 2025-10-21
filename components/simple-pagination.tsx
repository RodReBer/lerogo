"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface SimplePaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
}

export function SimplePagination({ currentPage, totalPages, onPageChange, className = "" }: SimplePaginationProps) {
  // Siempre mostrar al menos 2 páginas para demostración
  const displayTotalPages = Math.max(totalPages, 2)

  // Generar array de números de página
  const pageNumbers = Array.from({ length: displayTotalPages }, (_, i) => i + 1)

  return (
    <div className={`flex justify-center items-center space-x-2 ${className}`}>
      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="h-8 w-8 rounded-full p-0"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="sr-only">Anterior</span>
      </Button>

      {pageNumbers.map((page) => (
        <Button
          key={`page-${page}`}
          variant={currentPage === page ? "default" : "outline"}
          size="icon"
          onClick={() => onPageChange(page)}
          className={`h-8 w-8 rounded-full p-0 ${
            currentPage === page ? "bg-primary hover:bg-primary/90 text-white" : ""
          }`}
        >
          <span>{page}</span>
        </Button>
      ))}

      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(Math.min(displayTotalPages, currentPage + 1))}
        disabled={currentPage === displayTotalPages}
        className="h-8 w-8 rounded-full p-0"
      >
        <ChevronRight className="h-4 w-4" />
        <span className="sr-only">Siguiente</span>
      </Button>
    </div>
  )
}
