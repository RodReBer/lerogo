"use client"

import { useState } from "react"
import { Send, Users, Target, Award, Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { PageHero } from "@/components/page-hero"

export default function CareerPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    message: "",
    cv: null as File | null,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("¡Gracias por tu interés! Nos pondremos en contacto pronto.")
  }

  const benefits = [
    {
      icon: Users,
      title: "Equipo Profesional",
      description: "Trabajá con un equipo apasionado y experimentado en el rubro",
    },
    {
      icon: Target,
      title: "Proyectos Desafiantes",
      description: "Participá en obras únicas y proyectos de alto nivel",
    },
    {
      icon: Award,
      title: "Crecimiento Continuo",
      description: "Oportunidades de capacitación y desarrollo profesional",
    },
    {
      icon: Heart,
      title: "Buen Ambiente",
      description: "Cultura de trabajo colaborativa y respetuosa",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <PageHero 
          title="Trabajá con Nosotros"
          subtitle="Buscamos personas comprometidas, creativas y apasionadas por su trabajo. Formá parte de un equipo que construye con calidad y dedicación."
          image="/placeholder.svg?height=800&width=1920"
        />

        {/* Benefits Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">¿Por qué Lerogo?</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Más que un trabajo, ofrecemos un lugar donde desarrollarte profesionalmente
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 duration-300 bg-white">
                    <CardContent className="p-8 text-center">
                      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary mb-6">
                        <Icon className="h-10 w-10" />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold mb-4">Envianos tu Propuesta</h2>
                <p className="text-gray-600 text-lg">
                  Completá el formulario y contanos sobre vos. Buscamos arquitectos, carpinteros, ayudantes, albañiles y más.
                </p>
              </div>

              <Card className="shadow-2xl border-none">
                <CardContent className="p-10">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre Completo *</Label>
                        <Input
                          id="name"
                          placeholder="Tu nombre"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="border-gray-300"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="tu@email.com"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="border-gray-300"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Teléfono *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="095 XXX XXX"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="border-gray-300"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="role">Área de Interés *</Label>
                        <Select
                          value={formData.role}
                          onValueChange={(value) => setFormData({ ...formData, role: value })}
                          required
                        >
                          <SelectTrigger className="border-gray-300">
                            <SelectValue placeholder="Seleccioná un área" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="arquitecto">Arquitecto</SelectItem>
                            <SelectItem value="carpintero">Carpintero</SelectItem>
                            <SelectItem value="ayudante-carpintero">Ayudante de Carpintero</SelectItem>
                            <SelectItem value="albanil">Albañil</SelectItem>
                            <SelectItem value="oficial">Oficial</SelectItem>
                            <SelectItem value="peon">Peón de Obra</SelectItem>
                            <SelectItem value="administracion">Administración</SelectItem>
                            <SelectItem value="otro">Otro</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Contanos sobre vos *</Label>
                      <Textarea
                        id="message"
                        placeholder="Experiencia, habilidades, disponibilidad horaria, etc."
                        rows={6}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="border-gray-300 resize-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cv">CV (Opcional)</Label>
                      <Input
                        id="cv"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setFormData({ ...formData, cv: e.target.files?.[0] || null })}
                        className="border-gray-300"
                      />
                      <p className="text-sm text-gray-500">Formatos aceptados: PDF, DOC, DOCX</p>
                    </div>

                    <div className="pt-4">
                      <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white">
                        <Send className="mr-2 h-5 w-5" />
                        Enviar Postulación
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>

              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  ¿Preferís contactarnos directamente?{" "}
                  <a href="https://wa.me/59895741610" className="text-primary font-semibold hover:underline">
                    Escribinos por WhatsApp
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
      <InstagramButton />
    </div>
  )
}
