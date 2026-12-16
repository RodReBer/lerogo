"use client"

import { MessageSquare } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button asChild size="icon" className="h-14 w-14  bg-green-500 shadow-lg hover:bg-green-600">
        <a
          href="https://wa.me/59895741610?text=Hola,%20me%20gustaría%20obtener%20más%20información%20sobre%20sus%20servicios."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contáctanos por WhatsApp"
        >
          <MessageSquare className="h-7 w-7 text-white" />
        </a>
      </Button>
    </div>
  )
}
