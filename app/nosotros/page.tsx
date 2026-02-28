"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Users, Target, ArrowRight, Handshake, Award, Shield, Sparkles } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { useBudgetModal } from "@/contexts/budget-modal-context"

gsap.registerPlugin(ScrollTrigger)

export default function AboutPage() {
  const { openBudgetModal } = useBudgetModal()
  const timelineRef = useRef<HTMLDivElement>(null)
  const missionRef = useRef<HTMLDivElement>(null)
  const visionRef = useRef<HTMLDivElement>(null)
  const valuesRef = useRef<HTMLDivElement>(null)
  const circlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline cards - Aparecen escalonadas con efecto
      if (timelineRef.current) {
        const cards = timelineRef.current.querySelectorAll('.timeline-card')
        cards.forEach((card, index) => {
          gsap.from(card, {
            opacity: 0,
            y: 100,
            rotation: index % 2 === 0 ? -5 : 5,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 50%",
              scrub: 1,
            }
          })
        })
      }

      // Círculos de fondo - Rotación continua
      if (circlesRef.current) {
        const circles = circlesRef.current.querySelectorAll('.circle-bg')
        circles.forEach((circle, index) => {
          gsap.to(circle, {
            rotation: 360,
            duration: 20 + (index * 10),
            repeat: -1,
            ease: "none",
          })
        })
      }

      // Misión - Scale y fade
      if (missionRef.current) {
        gsap.from(missionRef.current, {
          scale: 0.9,
          opacity: 0,
          scrollTrigger: {
            trigger: missionRef.current,
            start: "top 80%",
            end: "top 40%",
            scrub: 1,
          }
        })
      }

      // Visión - Scale y fade
      if (visionRef.current) {
        gsap.from(visionRef.current, {
          scale: 0.9,
          opacity: 0,
          scrollTrigger: {
            trigger: visionRef.current,
            start: "top 80%",
            end: "top 40%",
            scrub: 1,
          }
        })
      }

      // Valores - Los items se elevan al hacer scroll
      if (valuesRef.current) {
        const items = valuesRef.current.querySelectorAll('.value-card')
        items.forEach((item) => {
          gsap.from(item, {
            y: 80,
            opacity: 0,
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              end: "top 60%",
              scrub: 1,
            }
          })
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">

        {/* Hero Asimétrico */}
        <section className="relative bg-gradient-to-br from-white via-primary/5 to-white overflow-hidden">
          <div className="container mx-auto px-4 py-20 md:py-32">
            <div className="grid lg:grid-cols-12 gap-12 items-center">

              {/* Texto - 7 columnas */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 mb-6">
                  <div className="w-12 h-px bg-primary"></div>
                  <span className="text-primary font-medium">Desde 1994</span>
                </div>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-secondary mb-6 leading-[1.1]">
                  Construimos
                  <br />
                  con <span className="text-primary italic">pasión</span>
                </h1>

                <p className="text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
                  Lo que empezó como un pequeño taller de carpintería
                  se transformó en algo mucho más grande: una forma de vida.
                </p>

                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    className="bg-secondary hover:bg-secondary/90 text-white px-8 py-6 text-base"
                    onClick={openBudgetModal}
                  >
                    Hablemos de tu proyecto
                  </Button>
                  <Link href="/proyectos">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-white px-8 py-6 text-base"
                    >
                      Ver nuestro trabajo
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Elemento gráfico tipográfico - 5 columnas */}
              <div className="lg:col-span-5 h-full min-h-[500px]">
                <div className="relative h-full w-full bg-secondary rounded-3xl p-10 md:p-14 overflow-hidden shadow-2xl flex flex-col justify-center items-center text-center group transition-all duration-500 hover:shadow-primary/20 hover:scale-[1.02]">
                  {/* Patrón de fondo */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                      backgroundSize: '30px 30px'
                    }}
                  ></div>

                  {/* Círculos decorativos estáticos */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] border border-white/10 rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] border border-white/5 rounded-full"></div>

                  <div className="relative z-10 flex flex-col items-center">
                    <span className="inline-block text-white font-bold tracking-[0.2em] uppercase text-sm mb-4">
                      Trayectoria
                    </span>

                    <div className="relative mb-2">
                      <h2 className="text-[120px] md:text-[150px] font-bold text-white leading-none tracking-tighter">
                        30
                      </h2>
                      <span className="absolute -right-6 top-8 text-4xl md:text-5xl text-primary font-bold">+</span>
                    </div>

                    <div className="text-2xl md:text-3xl font-light text-white/90 mb-8 border-t border-white/20 pt-6 mt-2 w-full max-w-[240px]">
                      Años de <span className="font-semibold text-primary">Excelencia</span>
                    </div>

                    <div className="grid grid-cols-2 gap-12 w-full border-t border-white/10 pt-8">
                      <div>
                        <div className="text-4xl font-bold text-white mb-1">100%</div>
                        <div className="text-xs uppercase tracking-wider text-white/60">Calidad</div>
                      </div>
                      <div>
                        <div className="text-4xl font-bold text-white mb-1">100%</div>
                        <div className="text-xs uppercase tracking-wider text-white/60">Compromiso</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Timeline Diagonal Visual */}
        <section ref={timelineRef} className="py-20 md:py-32 bg-secondary relative overflow-hidden">
          {/* Línea diagonal de fondo */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="0" y1="0" x2="100" y2="100" stroke="white" strokeWidth="0.5" />
              <line x1="20" y1="0" x2="100" y2="80" stroke="white" strokeWidth="0.5" />
            </svg>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                La historia detrás
              </h2>
              <p className="text-xl text-white/70">
                Cada proyecto que hacemos tiene algo de todos estos años
              </p>
            </div>

            {/* Timeline items - layout creativo */}
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
              {[
                { year: "1994", title: "El comienzo", desc: "Un garage, herramientas básicas y muchas ganas de hacer muebles" },
                { year: "2000", title: "Creciendo", desc: "Los clientes empezaron a pedir más: ampliaciones, reformas completas" },
                { year: "2010", title: "Profesionalizándonos", desc: "Invertimos en maquinaria y capacitación. Queremos hacer las cosas mejor" },
                { year: "2024", title: "Hoy", desc: "Seguimos siendo los mismos, pero con más experiencia y mejores herramientas" },
              ].map((item, index) => (
                <div
                  key={item.year}
                  className={`timeline-card ${index % 2 === 1 ? "md:mt-16" : ""}`}
                >
                  <div className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-primary">
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center font-bold shadow-lg">
                      {index + 1}
                    </div>
                    <div className="text-sm text-primary font-bold mb-2">{item.year}</div>
                    <h3 className="text-2xl font-bold text-secondary mb-3">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Misión y Visión - Layout circular */}
        <section className="py-20 md:py-32 bg-white relative">
          <div ref={circlesRef} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-0">
            {/* Círculos decorativos de fondo */}
            <div className="circle-bg absolute w-[800px] h-[800px] border border-primary/10 rounded-full" style={{ left: '-400px', top: '-400px' }} />
            <div className="circle-bg absolute w-[600px] h-[600px] border border-primary/5 rounded-full" style={{ left: '-300px', top: '-300px' }} />
          </div>

          <div className="container mx-auto px-4">
            <div className="relative z-10 max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
                  Qué nos mueve
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                {/* Misión */}
                <div ref={missionRef}>
                  <div className="relative">
                    <div className="absolute -top-4 -left-4 w-16 h-16 bg-secondary/10 rounded-full -z-10" />
                    <div className="bg-gradient-to-br from-secondary to-secondary/90 rounded-3xl p-10 shadow-xl relative overflow-hidden">
                      {/* Patrón decorativo */}
                      <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                        <Target className="w-full h-full text-white" />
                      </div>

                      <div className="relative z-10">
                        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-6">
                          <Target className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Misión</h3>
                        <p className="text-white/90 text-lg leading-relaxed">
                          Crear espacios únicos que cuenten la historia de quien los habita.
                          No hacemos proyectos genéricos, hacemos tu proyecto.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visión */}
                <div ref={visionRef}>
                  <div className="relative">
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-primary/10 rounded-full -z-10" />
                    <div className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-10 shadow-xl relative overflow-hidden">
                      {/* Patrón decorativo */}
                      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-10">
                        <Users className="w-full h-full text-white" />
                      </div>

                      <div className="relative z-10">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Visión</h3>
                        <p className="text-white/90 text-lg leading-relaxed">
                          Queremos ser parte de la construcción del futuro: sustentable,
                          consciente y hermosa. Sin perder el oficio artesanal.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Valores - Grid moderno */}
        <section ref={valuesRef} className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-white to-primary/10">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
                Nuestros principios
              </h2>
              <p className="text-gray-600 text-lg">
                Lo que nunca cambia, sin importar cuánto crezcamos
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {[
                { title: "Palabra", icon: Handshake, desc: "Si decimos algo, lo cumplimos", color: "from-primary to-primary/60" },
                { title: "Calidad", icon: Award, desc: "No hay atajos en lo importante", color: "from-primary to-primary/60" },
                { title: "Honestidad", icon: Shield, desc: "Te decimos las cosas como son", color: "from-primary to-primary/60" },
                { title: "Pasión", icon: Sparkles, desc: "Amamos lo que hacemos", color: "from-primary to-primary/60" },
              ].map((item, index) => (
                <div key={item.title} className="value-card">
                  <div className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden h-full border-2 border-transparent hover:border-primary/20">
                    {/* Borde colorido superior */}
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`} />

                    <div className="relative z-10 text-center">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                        <item.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-secondary mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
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
