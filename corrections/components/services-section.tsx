"use client"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Ambulance, Heart, Calendar, Stethoscope } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      id: "1",
      icon: Heart,
      title: "Emergencias Médicas",
      description: "Respuesta inmediata a emergencias médicas 24/7",
      details: `Nuestro servicio de emergencias médicas garantiza respuesta inmediata ante cualquier situación crítica de salud.

      Protocolo de atención:
      • Tiempo de respuesta: menos de 15 minutos en área urbana
      • Evaluación in situ por personal especializado
      • Estabilización inicial del paciente
      • Coordinación con centros hospitalarios
      • Reanimación cardiopulmonar avanzada
      • Manejo de trauma y politraumatizados
      • Atención pre-hospitalaria según protocolos internacionales
      • Personal capacitado en soporte vital básico y conducción de vehículos de emergencias
      
      Línea de emergencias disponible 24/7. Atención inmediata y profesional cuando más lo necesitas.`,
    },
    {
      id: "2",
      icon: Ambulance,
      title: "Traslado Asistencial Básico",
      description: "Transporte médico seguro para pacientes estables",
      details: `Nuestro servicio de traslado asistencial básico está diseñado para el transporte seguro de pacientes que no requieren cuidados intensivos pero necesitan asistencia médica durante el traslado.

      Características del servicio:
      • Personal paramédico certificado
      • Monitoreo constante de signos vitales
      • Camilla hidráulica de última generación
      • Sistema de comunicación permanente con centro de comando
      • Atención personalizada y humana
      • Coordinación con entidades de salud
      • Traslados inter-institucionales programados
      
      Ideal para: Traslados programados, citas médicas, consultas especializadas, retorno a casa después de procedimientos menores, traslados inter-hospitalarios.`,
    },
    {
      id: "3",
      icon: Calendar,
      title: "Eventos Especiales",
      description: "Cobertura médica profesional para todo tipo de eventos",
      details: `Brindamos cobertura profesional para garantizar la seguridad y tranquilidad de los asistentes a tu evento.

      Servicios de cobertura:
      • Ambulancia en sitio durante el evento
      • Punto de atención médica (PAM)
      • Personal paramédico y médico según requerimientos
      • Equipo médico de emergencias completo
      • Protocolo de evacuación médica
      • Coordinación con centros hospitalarios cercanos
      • Registro y seguimiento de casos atendidos
      • Certificación del servicio prestado
      • Atención preventiva y reactiva
      
      Ideal para: Eventos deportivos, conciertos, ferias, eventos corporativos, jornadas de salud, competencias, festivales y cualquier concentración masiva de personas.`,
    },
    {
      id: "4",
      icon: Stethoscope,
      title: "Atención Prehospitalaria",
      description: "Atención médica avanzada antes de llegar al hospital",
      details: `Servicio especializado de atención profesional en el sitio del incidente, antes y durante el traslado a una institución hospitalaria.

      Atención incluida:
      • Evaluación primaria y secundaria del paciente
      • Soporte vital básico y avanzado
      • Manejo de vía aérea y oxigenación
      • Control de hemorragias e inmovilización
      • Administración de medicamentos de emergencia
      • Monitoreo continuo de signos vitales
      • RCP avanzada y uso de desfibrilador
      • Estabilización de pacientes críticos
      • Comunicación con centros médicos de referencia
      
      Personal altamente capacitado siguiendo protocolos nacionales e internacionales de atención prehospitalaria APH.`,
    },
  ]

  return (
    <section id="servicios" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Nuestros Servicios</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios médicos de urgencias adaptados a tus necesidades
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <AccordionItem
                  key={service.id}
                  value={service.id}
                  className="bg-card border-2 border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4 text-left">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-secondary mb-1">{service.title}</h3>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-2">
                    <div className="prose prose-sm max-w-none">
                      <p className="text-foreground whitespace-pre-line leading-relaxed text-justify">{service.details}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
