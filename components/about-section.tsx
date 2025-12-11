import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Shield, Award, Users, Heart, Target, Eye } from "lucide-react"

export function AboutSection() {
  const values = [
    {
      icon: Shield,
      title: "Confianza",
      description: "Más de 10 años brindando servicios de calidad",
    },
    {
      icon: Award,
      title: "Excelencia",
      description: "Personal certificado y en constante capacitación",
    },
    {
      icon: Users,
      title: "Compromiso",
      description: "Dedicados al bienestar de nuestros pacientes",
    },
    {
      icon: Heart,
      title: "Humanización",
      description: "Tratamos cada paciente con calidez y respeto",
    },
  ]

  return (
    <section id="nosotros" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">Sobre Nosotros</h2>
            <div className="space-y-4 text-foreground leading-relaxed">
              <p>
                <strong className="text-primary">IPS Más Vida</strong> es una institución prestadora de servicios de
                salud especializada en atención pre-hospitalaria y traslado de pacientes. Nacimos con la misión de
                brindar servicios médicos de urgencias con los más altos estándares de calidad.
              </p>
              <p>
                Contamos con un equipo humano altamente calificado, conformado por médicos, enfermeras y paramédicos
                certificados que trabajan incansablemente para salvar vidas. Nuestras ambulancias están equipadas con
                tecnología de punta que nos permite brindar atención médica avanzada durante el traslado.
              </p>
              <p>
                Nuestra filosofía se basa en tres pilares fundamentales: <strong>calidad en la atención</strong>,
                <strong> respuesta oportuna</strong> y <strong>trato humanizado</strong>. Cada paciente es único y
                merece recibir el mejor cuidado posible en los momentos más críticos.
              </p>
              <p>
                Trabajamos en alianza con las principales EPS, ARL y compañías de seguros del país, garantizando
                cobertura y accesibilidad para todos nuestros usuarios.
              </p>
            </div>

            <div className="space-y-6 mt-8">
              <Card className="p-6 border-l-4 border-l-primary">
                <div className="flex items-start gap-3">
                  <Target className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-secondary mb-3">Nuestra Misión</h3>
                    <p className="text-foreground leading-relaxed">
                      Nuestra misión es prestar servicios de salud con los más altos estándares de calidad, enfocados en
                      la seguridad del paciente y la humanización de la atención. Nos comprometemos a ser líderes en la
                      excelencia de los servicios de salud, brindando un entorno de atención confiable. Buscamos
                      constantemente la mejora y la innovación para ser competitivos y satisfacer las necesidades de
                      nuestros pacientes, contribuyendo al bienestar de la comunidad que servimos.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-l-primary">
                <div className="flex items-start gap-3">
                  <Eye className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-bold text-secondary mb-3">Nuestra Visión</h3>
                    <p className="text-foreground leading-relaxed">
                      Nuestra visión en IPS Servicios Integrales en Salud Más Vida es ser líderes reconocidos por
                      proporcionar servicios de salud de manera profesional y ética. Nos esforzamos por promover,
                      mantener y mejorar la salud de nuestros pacientes a través de un compromiso inquebrantable con los
                      valores de respeto, honestidad y servicio. Buscamos ser un referente en la atención en salud,
                      donde la excelencia clínica y el trato humano se fusionen, brindando una atención de calidad que
                      impacte positivamente en la vida de quienes confían en nosotros.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <Card key={value.title} className="p-4 hover:shadow-lg transition-shadow">
                    <Icon className="h-8 w-8 text-primary mb-2" />
                    <h3 className="font-semibold text-secondary mb-1">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </Card>
                )
              })}
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image src="/logo.png" alt="Logo IPS Más Vida" fill className="object-contain p-12 bg-white" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-lg shadow-xl max-w-xs">
              <p className="text-4xl font-bold mb-1">24/7</p>
              <p className="text-sm">Atención continua todos los días del año</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
