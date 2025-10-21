import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/logo.png"
              alt="Logo Lerogo"
              width={120}
              height={50}
              className="h-12 w-auto brightness-0 invert"
            />
            <p className="mt-4 text-gray-400">
              Especialistas en carpintería, construcción, muebles a medida, placares, cortes a medida y laminado con
              ABS. Realizamos locales a nuevo y trabajos en Yeso Steel framing con maquinaria de última generación.
              Calidad y excelencia en cada detalle.
            </p>
            <div className="mt-6 flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </Link>
              <Link
                href="https://instagram.com/lerogo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white"
              >
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">LinkedIn</span>
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">YouTube</span>
                <Youtube className="h-6 w-6" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Servicios</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/servicios/carpinteria" className="text-gray-400 hover:text-white">
                  Carpintería
                </Link>
              </li>
              <li>
                <Link href="/servicios/construccion" className="text-gray-400 hover:text-white">
                  Construcción
                </Link>
              </li>
              <li>
                <Link href="/servicios/muebles" className="text-gray-400 hover:text-white">
                  Muebles
                </Link>
              </li>
              <li>
                <Link href="/servicios/placares" className="text-gray-400 hover:text-white">
                  Placares
                </Link>
              </li>
              <li>
                <Link href="/servicios/cortes-a-medida" className="text-gray-400 hover:text-white">
                  Cortes a Medida
                </Link>
              </li>
              <li>
                <Link href="/servicios/laminado-abs" className="text-gray-400 hover:text-white">
                  Laminado con ABS
                </Link>
              </li>
              <li>
                <Link href="/servicios/steel-framing" className="text-gray-400 hover:text-white">
                  Steel Framing
                </Link>
              </li>
              <li>
                <Link href="/servicios/locales-comerciales" className="text-gray-400 hover:text-white">
                  Locales Comerciales
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Empresa</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/nosotros" className="text-gray-400 hover:text-white">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="/proyectos" className="text-gray-400 hover:text-white">
                  Proyectos
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/testimonios" className="text-gray-400 hover:text-white">
                  Testimonios
                </Link>
              </li>
              <li>
                <Link href="/trabaja-con-nosotros" className="text-gray-400 hover:text-white">
                  Trabaja con Nosotros
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Contacto</h3>
            <ul className="mt-4 space-y-2">
              <li className="flex items-start">
                <span className="text-gray-400">Dirección:</span>
                <span className="ml-2 text-gray-400">Calle Principal 123, Ciudad, CP 12345</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400">Teléfono:</span>
                <span className="ml-2 text-gray-400">+123 456 7890</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400">Email:</span>
                <span className="ml-2 text-gray-400">info@lerogo.com</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-400">Horario:</span>
                <span className="ml-2 text-gray-400">Lunes a Viernes: 8:00 - 13:00 y 14:00 - 18:00</span>
              </li>
              <li className="mt-4">
                <Link
                  href="https://instagram.com/lerogo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-gray-400 hover:text-white"
                >
                  <Instagram className="h-5 w-5 mr-2" />
                  Síguenos en Instagram
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Lerogo. Todos los derechos reservados.
            </p>
            <div className="mt-4 flex space-x-6 md:mt-0">
              <Link href="/terminos" className="text-sm text-gray-400 hover:text-white">
                Términos y Condiciones
              </Link>
              <Link href="/privacidad" className="text-sm text-gray-400 hover:text-white">
                Política de Privacidad
              </Link>
              <Link href="/cookies" className="text-sm text-gray-400 hover:text-white">
                Política de Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
