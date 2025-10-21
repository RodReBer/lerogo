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
  DialogFooter,
} from "@/components/ui/dialog"
import { Check, Loader2 } from "lucide-react"

interface BudgetRequestModalProps {
  isOpen: boolean
  onClose: () => void
}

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

    // Simulamos el envío del formulario
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Aquí iría la lógica real para enviar el formulario a un backend
    console.log("Formulario enviado:", formData)

    setIsSubmitting(false)
    setIsSuccess(true)

    // Resetear el formulario después de 3 segundos y cerrar el modal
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
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[550px] p-0 overflow-hidden bg-white rounded-xl">
        <div className="bg-primary py-6 px-6">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white">Solicitar Presupuesto</DialogTitle>
            <DialogDescription className="text-white/80 mt-2">
              Complete el formulario a continuación y nos pondremos en contacto con usted lo antes posible.
            </DialogDescription>
          </DialogHeader>
        </div>

        {isSuccess ? (
          <div className="py-10 px-6 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary-light/20">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <h3 className="mb-3 text-xl font-bold">¡Solicitud enviada!</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Gracias por contactarnos. Nos pondremos en contacto con usted lo antes posible para discutir su proyecto.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  Nombre completo
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border-gray-300 focus:border-primary focus:ring-primary transition-all"
                  placeholder="Ingrese su nombre"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Correo electrónico
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border-gray-300 focus:border-primary focus:ring-primary transition-all"
                  placeholder="ejemplo@correo.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium">
                  Teléfono
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="border-gray-300 focus:border-primary focus:ring-primary transition-all"
                  placeholder="+123 456 7890"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectType" className="text-sm font-medium">
                  Tipo de proyecto
                </Label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none focus:ring-primary transition-all"
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value="Carpintería">Carpintería</option>
                  <option value="Construcción">Construcción</option>
                  <option value="Muebles">Muebles</option>
                  <option value="Placares">Placares</option>
                  <option value="Cortes a Medida">Cortes a Medida</option>
                  <option value="Laminado con ABS">Laminado con ABS</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm font-medium">
                Detalles del proyecto
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                required
                className="border-gray-300 focus:border-primary focus:ring-primary transition-all resize-none"
                placeholder="Describa su proyecto, incluyendo dimensiones, materiales preferidos, plazos, etc."
              />
            </div>

            <DialogFooter className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isSubmitting}
                className="w-full sm:w-auto border-gray-300 hover:bg-gray-100 hover:text-gray-900 transition-all"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white transition-all"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Enviar Solicitud"
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
