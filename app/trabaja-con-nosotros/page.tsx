"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Send, Users, Target, Award, Heart, Briefcase, CheckCircle2, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { AnimateOnScroll } from "@/components/animate-on-scroll"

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

const positions = [
  { value: "arquitecto", label: "Arquitecto" },
  { value: "carpintero", label: "Carpintero" },
  { value: "ayudante-carpintero", label: "Ayudante de Carpintero" },
  { value: "albanil", label: "Albañil" },
  { value: "oficial", label: "Oficial" },
  { value: "peon", label: "Peón de Obra" },
  { value: "administracion", label: "Administración" },
  { value: "otro", label: "Otro" },
]

export default function CareerPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    message: "",
    cv: null as File | null,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Preparar datos para enviar (sin el archivo CV por ahora)
      const submissionData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        message: formData.message,
      }

      const response = await fetch('/api/send-career.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      })

      if (!response.ok) {
        throw new Error('Error al enviar el formulario')
      }

      setIsSubmitting(false)
      setIsSuccess(true)

      setTimeout(() => {
        setIsSuccess(false)
        setFormData({ name: "", email: "", phone: "", role: "", message: "", cv: null })
      }, 3000)
    } catch (error) {
      console.error('Error:', error)
      setIsSubmitting(false)
      alert('Hubo un error al enviar la postulación. Por favor, intentá nuevamente.')
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">

        {/* Split Hero */}
        <section className="min-h-[80vh] grid lg:grid-cols-2">
          {/* Left - Content */}
          <div className="bg-secondary relative overflow-hidden flex items-center">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
            </div>

            <div className="relative z-10 px-8 lg:px-16 py-24 w-full">
              <AnimateOnScroll animation="fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-6">
                  <Briefcase className="h-4 w-4" />
                  Únete al equipo
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-in-up" delay={100}>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
                  Trabajá con <span className="text-primary">Nosotros</span>
                </h1>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-in-up" delay={200}>
                <p className="text-xl text-white/70 mb-8 max-w-lg leading-relaxed">
                  Buscamos personas comprometidas, creativas y apasionadas.
                  Formá parte de un equipo que construye con calidad y dedicación.
                </p>
              </AnimateOnScroll>

              {/* Stats */}
              <AnimateOnScroll animation="fade-in" delay={300}>
                <div className="flex gap-8 mb-8">
                  <div>
                    <div className="text-3xl font-bold text-white">30+</div>
                    <div className="text-white/60 text-sm">Años</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">100%</div>
                    <div className="text-white/60 text-sm">Seguridad</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">Constante</div>
                    <div className="text-white/60 text-sm">Crecimiento</div>
                  </div>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-in-up" delay={400}>
                <a
                  href="#postulacion"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold transition-all"
                >
                  Postularme ahora
                  <ArrowRight className="h-5 w-5" />
                </a>
              </AnimateOnScroll>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative hidden lg:block">
            <Image
              src="/contacto.jpeg"
              alt="Equipo de trabajo profesional"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-secondary/30" />
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <AnimateOnScroll animation="fade-in-up">
              <div className="text-center mb-16">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                  Beneficios
                </span>
                <h2 className="text-4xl font-bold text-secondary">¿Por qué Lerogo?</h2>
              </div>
            </AnimateOnScroll>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <AnimateOnScroll key={benefit.title} animation="fade-in-up" delay={index * 100}>
                  <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 group h-full min-h-[250px] flex flex-col">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:scale-110 transition-all">
                      <benefit.icon className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-secondary mb-3">{benefit.title}</h3>
                    <p className="text-gray-600 flex-1">{benefit.description}</p>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section id="postulacion" className="py-24 bg-white scroll-mt-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <AnimateOnScroll animation="fade-in-up">
                <div className="text-center mb-12">
                  <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
                    Postulación
                  </span>
                  <h2 className="text-4xl font-bold text-secondary mb-4">Envianos tu Propuesta</h2>
                  <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    Completá el formulario y contanos sobre vos. Estamos siempre buscando carpinteros, albañiles, arquitectos y más.
                  </p>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll animation="fade-in" delay={200}>
                {isSuccess ? (
                  <div className="bg-primary/10 rounded-3xl p-12 text-center">
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-secondary mb-3">¡Postulación enviada!</h3>
                    <p className="text-gray-600">
                      Gracias por tu interés. Nos pondremos en contacto pronto.
                    </p>
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-3xl p-8 lg:p-12">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="font-medium">Nombre Completo *</Label>
                          <Input
                            id="name"
                            placeholder="Tu nombre"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="bg-white border-gray-200 h-12"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email" className="font-medium">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="tu@email.com"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="bg-white border-gray-200 h-12"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="font-medium">Teléfono *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="095 XXX XXX"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="bg-white border-gray-200 h-12"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="role" className="font-medium">Área de Interés *</Label>
                          <Select
                            value={formData.role}
                            onValueChange={(value) => setFormData({ ...formData, role: value })}
                          >
                            <SelectTrigger className="bg-white border-gray-200 h-12">
                              <SelectValue placeholder="Seleccioná un área" />
                            </SelectTrigger>
                            <SelectContent>
                              {positions.map((pos) => (
                                <SelectItem key={pos.value} value={pos.value}>
                                  {pos.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="font-medium">Contanos sobre vos *</Label>
                        <Textarea
                          id="message"
                          placeholder="Experiencia, habilidades, disponibilidad horaria, etc."
                          rows={5}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="bg-white border-gray-200 resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="cv" className="font-medium">CV (Opcional)</Label>
                        <Input
                          id="cv"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => setFormData({ ...formData, cv: e.target.files?.[0] || null })}
                          className="bg-white border-gray-200"
                        />
                        <p className="text-sm text-gray-500">PDF, DOC o DOCX (máx. 5MB)</p>
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-primary hover:bg-primary/90 text-white h-14 text-lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>Enviando...</>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            Enviar Postulación
                          </>
                        )}
                      </Button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                      <p className="text-gray-600">
                        ¿Preferís contactarnos directamente?{" "}
                        <a
                          href="https://wa.me/59895741610"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary font-semibold hover:underline"
                        >
                          Escribinos por WhatsApp
                        </a>
                      </p>
                    </div>
                  </div>
                )}
              </AnimateOnScroll>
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
