"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Check, Loader2, Send, Hammer, Phone } from "lucide-react"

interface BudgetRequestModalProps {
  isOpen: boolean
  onClose: () => void
}

const projectTypes = [
  { value: "carpinteria", label: "Carpintería" },
  { value: "construccion", label: "Construcción" },
  { value: "muebles", label: "Muebles a Medida" },
  { value: "placares", label: "Placares" },
  { value: "cortes", label: "Cortes a Medida" },
  { value: "laminado", label: "Laminado con ABS" },
  { value: "steel-framing", label: "Steel Framing" },
  { value: "wood-framing", label: "Wood Framing" },
  { value: "locales", label: "Locales Comerciales" },
  { value: "otro", label: "Otro" },
]

export default function BudgetRequestModal({ isOpen, onClose }: BudgetRequestModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/send-budget.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Error al enviar el formulario')
      }

      setIsSubmitting(false)
      setIsSuccess(true)

      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          projectType: "",
          message: "",
        })
        setIsSuccess(false)
        onClose()
      }, 3000)
    } catch (error) {
      console.error('Error:', error)
      setIsSubmitting(false)
      alert('Hubo un error al enviar la solicitud. Por favor, intentá nuevamente.')
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden bg-white rounded-2xl gap-0">
        {/* Header */}
        <div className="bg-secondary p-8 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>
          <DialogHeader className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Hammer className="h-6 w-6 text-primary" />
              </div>
              <DialogTitle className="text-2xl font-bold text-white">
                Solicitar Presupuesto
              </DialogTitle>
            </div>
            <DialogDescription className="text-white/70">
              Contanos sobre tu proyecto y te contactaremos en menos de 24 horas.
            </DialogDescription>
          </DialogHeader>
        </div>

        {isSuccess ? (
          <div className="p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Check className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-3">¡Solicitud enviada!</h3>
            <p className="text-gray-600 max-w-sm mx-auto">
              Gracias por contactarnos. Nos pondremos en contacto pronto para discutir tu proyecto.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  Nombre *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-11 border-gray-200"
                  placeholder="Tu nombre"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium">
                  Teléfono *
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="h-11 border-gray-200"
                  placeholder="095 XXX XXX"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="h-11 border-gray-200"
                  placeholder="tu@email.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectType" className="text-sm font-medium">
                  Tipo de proyecto *
                </Label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full h-11 rounded-md border border-gray-200 px-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  required
                >
                  <option value="">Seleccionar...</option>
                  {projectTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm font-medium">
                Detalles del proyecto *
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                required
                className="border-gray-200 resize-none"
                placeholder="Describí tu proyecto: dimensiones, materiales, plazos..."
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isSubmitting}
                className="flex-1 h-12 border-gray-200"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="flex-1 h-12 bg-primary hover:bg-primary/90 text-white"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Enviar Solicitud
                  </>
                )}
              </Button>
            </div>

            {/* WhatsApp Alternative */}
            <div className="pt-4 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500 mb-3">¿Preferís respuesta inmediata?</p>
              <a
                href="https://wa.me/59895741610"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                <Phone className="h-4 w-4" />
                Escribinos por WhatsApp
              </a>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
