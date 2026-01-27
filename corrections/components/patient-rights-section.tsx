"use client"

import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle2, AlertCircle } from "lucide-react"

export function PatientRightsSection() {
  const rights = [
    "Recibir atención médica oportuna, de calidad y con calidez humana",
    "Ser tratado con dignidad, respeto y consideración",
    "Recibir información clara y comprensible sobre su estado de salud",
    "Participar en las decisiones sobre su tratamiento médico",
    "Confidencialidad y privacidad de su información médica",
    "Conocer la identidad del personal que lo atiende",
    "Recibir información sobre costos y cobertura del servicio",
    "Presentar quejas, reclamos y sugerencias",
    "Aceptar o rechazar tratamientos médicos de forma informada",
    "Recibir atención sin discriminación de ningún tipo",
    "Contar con acompañamiento familiar cuando sea posible",
    "Ser informado sobre sus derechos y deberes",
  ]

  const duties = [
    "Proporcionar información veraz y completa sobre su estado de salud",
    "Seguir las indicaciones médicas y tratamientos prescritos",
    "Tratar con respeto al personal médico y administrativo",
    "Cuidar las instalaciones, equipos y ambulancias",
    "Informar sobre cambios en su condición de salud",
    "Cumplir con los compromisos de pago adquiridos",
    "Respetar los horarios y citas programadas",
    "Informar sobre alergias, medicamentos y antecedentes médicos",
    "Colaborar durante la atención médica y traslado",
    "No agredir verbal o físicamente al personal",
    "Reportar eventos adversos o situaciones inseguras",
    "Conocer y cumplir el reglamento de servicios",
  ]

  return (
    <section id="derechos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Derechos y Deberes del Paciente</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conoce tus derechos y responsabilidades como usuario de nuestros servicios
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="derechos" className="w-full">
            <TabsList className="grid w-full grid-cols-2 h-auto">
              <TabsTrigger value="derechos" className="text-base py-3">
                <CheckCircle2 className="h-5 w-5 mr-2" />
                Tus Derechos
              </TabsTrigger>
              <TabsTrigger value="deberes" className="text-base py-3">
                <AlertCircle className="h-5 w-5 mr-2" />
                Tus Deberes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="derechos" className="mt-8">
              <Card className="p-8">
                <h3 className="text-2xl font-semibold text-primary mb-6">Como paciente, tienes derecho a:</h3>
                <ul className="space-y-4">
                  {rights.map((right, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground leading-relaxed text-justify">{right}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </TabsContent>

            <TabsContent value="deberes" className="mt-8">
              <Card className="p-8">
                <h3 className="text-2xl font-semibold text-secondary mb-6">Como paciente, tienes el deber de:</h3>
                <ul className="space-y-4">
                  {duties.map((duty, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <AlertCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground leading-relaxed text-justify">{duty}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
