import Image from "next/image"
import Link from "next/link"
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo y descripción */}
          <div>
            <Image
              src="/logo.png"
              alt="IPS Más Vida"
              width={80}
              height={80}
              className="h-16 w-auto mb-4 brightness-0 invert"
            />
            <h3 className="text-xl font-bold mb-2">IPS Más Vida</h3>
            <p className="text-white/80 text-sm">
              Servicios de ambulancias y atención médica de urgencias 24/7. Tu vida es nuestra prioridad.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#servicios" className="text-white/80 hover:text-white transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="#nosotros" className="text-white/80 hover:text-white transition-colors">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="#politicas" className="text-white/80 hover:text-white transition-colors">
                  Políticas
                </Link>
              </li>
              <li>
                <Link href="#derechos" className="text-white/80 hover:text-white transition-colors">
                  Derechos y Deberes
                </Link>
              </li>
            </ul>
          </div>

          {/* Atención al usuario */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Atención al Usuario</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#pqrs" className="text-white/80 hover:text-white transition-colors">
                  PQRS
                </Link>
              </li>
              <li>
                <Link href="#encuesta" className="text-white/80 hover:text-white transition-colors">
                  Encuesta de Satisfacción
                </Link>
              </li>
              <li>
                <Link href="#financieros" className="text-white/80 hover:text-white transition-colors">
                  Estados Financieros
                </Link>
              </li>
              <li>
                <Link href="#contacto" className="text-white/80 hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto y redes */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Síguenos</h4>
            <div className="flex gap-3 mb-4">
              {process.env.NEXT_PUBLIC_FACEBOOK_URL && (
                <a
                  href={process.env.NEXT_PUBLIC_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              )}
              {process.env.NEXT_PUBLIC_INSTAGRAM_URL && (
                <a
                  href={process.env.NEXT_PUBLIC_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {process.env.NEXT_PUBLIC_TWITTER_URL && (
                <a
                  href={process.env.NEXT_PUBLIC_TWITTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
              )}
              {process.env.NEXT_PUBLIC_LINKEDIN_URL && (
                <a
                  href={process.env.NEXT_PUBLIC_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
            </div>
            <p className="text-sm text-white/80">
              Emergencias: <strong className="text-white">3217766985</strong>
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-6 text-center text-sm text-white/80">
          <p>© {currentYear} IPS Más Vida. Todos los derechos reservados.</p>
          <p className="mt-1">Desarrollado con ❤️ para salvar vidas</p>
        </div>
      </div>
    </footer>
  )
}
