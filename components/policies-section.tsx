"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { FileText } from "lucide-react"

export function PoliciesSection() {
  const policies = [
    {
      id: "1",
      title: "Política de Seguridad del Paciente",
      content: `IPS SERVICIOS INTEGRALES EN SALUD MAS VIDA S.A.S Nos comprometemos a proporcionar seguridad al paciente como un componente esencial de la calidad en la prestación de servicios, fortaleciendo el cumplimiento de las buenas prácticas de seguridad del paciente que nuestra institución ha adoptado, este compromiso tiene como objetivo proteger a nuestros pacientes de riesgos evitables que puedan surgir durante la atención en salud brindada, garantizando así su bienestar y seguridad.`,
    },
    {
      id: "2",
      title: "Política de Humanización",
      content: `El programa de humanización se basa en valores esenciales como la dignidad, el respeto, la empatía, la comunicación transparente y la atención personalizada. Estos principios son la guía para todas las acciones, asegurando un estándar elevado en la prestación de los servicios de salud.`,
    },
    {
      id: "3",
      title: "Política Ambiental",
      content: `IPS Más Vida está comprometida con la protección del medio ambiente y el desarrollo sostenible en todas sus operaciones.

      Compromisos ambientales:
      • Manejo adecuado de residuos hospitalarios
      • Segregación en la fuente de desechos
      • Uso eficiente de recursos (agua, energía, papel)
      • Mantenimiento preventivo de vehículos para reducir emisiones
      • Compra responsable de insumos médicos
      • Capacitación ambiental al personal
      • Cumplimiento de normatividad ambiental
      • Programas de reciclaje y reutilización

      Trabajamos por un planeta más saludable para las generaciones futuras.`,
    },
  ]

  return (
    <section id="politicas" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <FileText className="h-16 w-16 text-primary mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Nuestras Políticas</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conoce nuestros compromisos y lineamientos institucionales
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {policies.map((policy) => (
              <AccordionItem
                key={policy.id}
                value={policy.id}
                className="bg-card border-2 border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4 text-left">
                    <h3 className="text-xl font-semibold text-secondary">{policy.title}</h3>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-2">
                  <div className="prose prose-sm max-w-none">
                    <p className="text-foreground whitespace-pre-line leading-relaxed text-justify">{policy.content}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
