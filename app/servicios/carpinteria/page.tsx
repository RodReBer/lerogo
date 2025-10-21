"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ServiceContent from "@/components/service-content"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { getServiceBySlug } from "@/data/services"

export default function CarpinteriaPage() {
  const service = getServiceBySlug("carpinteria")

  if (!service) {
    return <div>Servicio no encontrado</div>
  }

  return (
    <div className="flex min-h-screen flex-col">
      <ServiceContent service={service} />
    </div>
  )
}
