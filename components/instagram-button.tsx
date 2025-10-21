"use client"

import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function InstagramButton() {
  return (
    <div className="fixed bottom-24 right-6 z-50">
      <a
        href="https://www.instagram.com/lerogo.srl/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Síguenos en Instagram"
      >
        <Button
          size="icon"
          className="h-14 w-14 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400 shadow-lg hover:from-purple-700 hover:via-pink-600 hover:to-orange-500"
        >
          <Instagram className="h-7 w-7 text-white" />
        </Button>
      </a>
    </div>
  )
}
