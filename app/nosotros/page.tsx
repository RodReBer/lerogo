"use client"

import Image from "next/image"
import Link from "next/link"
import { Users, Award, Clock, PenToolIcon as Tool } from "lucide-react"

import { Button } from "@/components/ui/button"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import TestimonialSlider from "@/components/testimonial-slider"
import WhatsAppButton from "@/components/whatsapp-button"
import InstagramButton from "@/components/instagram-button"
import { PageHero } from "@/components/page-hero"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <PageHero 
          title="Sobre Nosotros"
          subtitle="Más de 30 años construyendo espacios únicos con calidad, innovación y compromiso"
          image="/placeholder.svg?height=800&width=1920"
        />

        {/* About Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid gap-16 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Sobre nosotros</h2>
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                  <p>
                    Con más de tres décadas de experiencia, seguimos creciendo, innovando y construyendo el futuro. Creamos espacios y muebles personalizados, diseñados para reflejar la identidad de cada cliente, con tecnología, calidad y compromiso sustentable. En Lerogo, lo que imaginás, lo hacemos realidad.
                  </p>
                </div>
              </div>
              <div className="relative h-[400px] lg:h-[500px] overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/placeholder.svg?height=600&width=800"
                  alt="Equipo de Lerogo"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-20">
              <h2 className="text-4xl font-bold mb-8">Nuestra Historia</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed max-w-5xl">
                <p className="font-semibold text-2xl text-gray-900">Tres décadas construyendo sueños, con las manos y el corazón.</p>
                <p>
                  Hace treinta años, Leonardo regresó de un viaje con una idea que lo marcaría para siempre: crear espacios que unieran diseño, funcionalidad y calidez humana. Aquel impulso lo llevó a fundar su propio taller de carpintería, donde comenzó a dar forma a los primeros proyectos de lo que hoy conocemos como Lerogo.
                </p>
                <p>
                  Con esfuerzo, dedicación y una mirada siempre innovadora, Leonardo convirtió ese sueño personal en una empresa familiar que creció junto a él y su entorno, incorporando nuevas áreas como la construcción, la remodelación y el diseño de interiores. Su visión se expandió, pero el espíritu artesanal y el compromiso con la calidad se mantuvieron intactos.
                </p>
                <p>
                  En Lerogo trabajamos con maquinaria de primer nivel, materiales cuidadosamente seleccionados y un equipo profesional que comparte la misma pasión: dar vida a las ideas de nuestros clientes. Ya sea un mueble, una habitación o una casa entera, cada proyecto es la oportunidad de cumplir un sueño y hacerlo perdurar en el tiempo.
                </p>
                <p>
                  A lo largo de estas décadas, grandes marcas y familias de todo el país nos han elegido para construir, diseñar y transformar sus espacios. Hemos trabajado en todos los departamentos del Uruguay, porque creemos en un país que se construye desde la confianza, la dedicación y el amor por lo bien hecho.
                </p>
                <p>
                  Hoy, Lerogo sigue creciendo, fiel a su origen y su propósito: transformar la inspiración en realidad, construyendo calidad, diseño y futuro, desde Uruguay hacia todo el país.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission and Vision Section */}
        <section className="bg-gray-50 py-20">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2">
              <div className="rounded-2xl bg-white p-10 shadow-xl hover:shadow-2xl transition-shadow">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-4xl font-bold mb-6">Misión</h2>
                <p className="text-xl font-semibold text-gray-900 mb-6">
                  Diseñar, construir y crear espacios que reflejen a cada persona.
                </p>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    En Lerogo, creemos que cada proyecto cuenta una historia. Nuestra misión es hacer realidad lo que nuestros clientes imaginan, a través de soluciones 100 % personalizadas, que combinan diseño, tecnología y respeto por el entorno.
                  </p>
                  <p>
                    Nos dedicamos a crear muebles, espacios y construcciones sostenibles, utilizando materiales de calidad y sistemas constructivos eficientes y responsables con el medioambiente. Desde el primer boceto hasta el último detalle, trabajamos con precisión, compromiso y pasión, integrando la mirada del cliente en cada decisión.
                  </p>
                  <p>
                    Más que fabricar o construir, en Lerogo ayudamos a las personas a habitar lo que sueñan, uniendo funcionalidad, estética y conciencia ambiental en cada proyecto.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-10 shadow-xl hover:shadow-2xl transition-shadow">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-4xl font-bold mb-6">Visión</h2>
                <p className="text-xl font-semibold text-gray-900 mb-6">
                  Ser referentes en construcción y diseño sustentable, con tecnología y alcance nacional.
                </p>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    En Lerogo soñamos con un futuro donde la construcción y el diseño sean más humanos, eficientes y sostenibles. Queremos seguir liderando la evolución hacia espacios inteligentes y ecológicos, impulsando la tecnología, el diseño a medida y la calidad artesanal como pilares de una nueva forma de construir.
                  </p>
                  <p>
                    Buscamos inspirar a nuestros clientes y al sector, demostrando que es posible crear con responsabilidad y emoción, con procesos que cuiden tanto a las personas como al planeta.
                  </p>
                  <p>
                    Nuestra visión es clara: seguir construyendo futuro, sin perder nuestras raíces.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Lo que dicen nuestros clientes</h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                La satisfacción de nuestros clientes es nuestro mejor aval
              </p>
            </div>

            <div className="mt-12">
              <TestimonialSlider />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              ¿Listo para comenzar tu proyecto?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Contáctanos hoy mismo para una consulta gratuita y presupuesto personalizado
            </p>
            <div className="mt-8">
              <Link href="/contacto">
                <Button className="bg-white text-primary hover:bg-gray-100">Contactar ahora</Button>
              </Link>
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
