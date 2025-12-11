"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Phone, Clock, Shield, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"

const carouselImages = [
  {
    src: "/images/modern-ambulance-in-action-emergency-medical-servi.jpg",
    alt: "Ambulancias IPS Más Vida frente a urgencias",
  },
  {
    src: "/images/paramedics-inside-ambulance-with-medical-equipment.jpg",
    alt: "Ambulancias IPS Más Vida en servicio",
  },
  {
    src: "/images/ambulance-medical-team-attending-patient.jpg",
    alt: "Ambulancia IPS Más Vida en ruta de emergencia",
  },
  {
    src: "/images/modern-ambulance-fleet-hospital-emergency.jpg",
    alt: "Ambulancia IPS Más Vida frente a clínica de urgencias nocturna",
  },
  {
    src: "/images/ambulance-fleet-hospital-parking.jpg",
    alt: "Flota de ambulancias IPS Más Vida en zona de urgencias",
  },
  {
    src: "/images/ambulances-rural-service-sunset.jpg",
    alt: "Ambulancias IPS Más Vida en servicio rural",
  },
]

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-transparent z-10" />
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all"
        aria-label="Imagen anterior"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all"
        aria-label="Siguiente imagen"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-white w-8" : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Ir a imagen ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-20 relative">
        <div className="max-w-2xl">
          <div className="mb-6 animate-float">
            <Image
              src="/logo-hero.png"
              alt="IPS Más Vida"
              width={180}
              height={180}
              className="h-36 w-auto drop-shadow-2xl"
            />
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance">
            Tu Vida es Nuestra Prioridad
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 text-pretty">
            Servicio de ambulancias y atención médica de urgencias disponible 24/7. Personal altamente capacitado y
            equipos de última tecnología.
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Phone className="h-8 w-8 text-accent mb-2" />
              <p className="text-white font-semibold">Línea 24/7</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Clock className="h-8 w-8 text-accent mb-2" />
              <p className="text-white font-semibold">Respuesta Rápida</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <Shield className="h-8 w-8 text-accent mb-2" />
              <p className="text-white font-semibold">Personal Certificado</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-white text-lg">
              <Link href="#contacto">Solicitar Servicio</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20"
            >
              <Link href="#servicios">Ver Servicios</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
