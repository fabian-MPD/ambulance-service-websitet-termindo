"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/hooks/use-toast"
import { ClipboardCheck, Loader2, CheckCircle2, X } from "lucide-react"

export function SurveySection() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    fecha: "",
    servicio: "",
    calidadServicio: "",
    servicioAmable: "",
    experienciaGlobal: "",
    recomendaria: "",
    profesionalIdentificacion: "",
    profesionalExplicaciones: "",
    atencionHumanizada: "",
    privacidad: "",
    comentarios: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setShowSuccess(true)
        setFormData({
          nombre: "",
          email: "",
          telefono: "",
          fecha: "",
          servicio: "",
          calidadServicio: "",
          servicioAmable: "",
          experienciaGlobal: "",
          recomendaria: "",
          profesionalIdentificacion: "",
          profesionalExplicaciones: "",
          atencionHumanizada: "",
          privacidad: "",
          comentarios: "",
        })
      } else {
        throw new Error("Error al enviar")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo enviar la encuesta. Por favor intenta de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="encuesta" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <ClipboardCheck className="h-16 w-16 text-primary mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Encuesta de Satisfacción</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tu opinión es muy importante para nosotros. Ayúdanos a mejorar nuestros servicios
          </p>
        </div>

        <Card className="max-w-3xl mx-auto p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Datos personales */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-secondary">Información Personal</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre completo *</Label>
                  <Input
                    id="nombre"
                    required
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Correo electrónico *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="telefono">Teléfono</Label>
                  <Input
                    id="telefono"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fecha">Fecha del servicio</Label>
                  <Input
                    id="fecha"
                    type="date"
                    value={formData.fecha}
                    onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="servicio">Tipo de servicio recibido</Label>
                <Input
                  id="servicio"
                  placeholder="Ej: Ambulancia básica, traslado, emergencia..."
                  value={formData.servicio}
                  onChange={(e) => setFormData({ ...formData, servicio: e.target.value })}
                />
              </div>
            </div>

            {/* Preguntas de calificación */}
            <div className="space-y-6 pt-6 border-t">
              <h3 className="text-xl font-semibold text-secondary">Calificación del Servicio</h3>

              {/* Pregunta 1 */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  1) Por favor, califique la calidad del servicio prestado en el transporte de ambulancia *
                </Label>
                <RadioGroup
                  value={formData.calidadServicio}
                  onValueChange={(val) => setFormData({ ...formData, calidadServicio: val })}
                  className="flex flex-col gap-2"
                  required
                >
                  {["Excelente", "Buena", "Regular", "Mala", "No Responde"].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`calidad-${option}`} />
                      <Label htmlFor={`calidad-${option}`} className="cursor-pointer font-normal">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Pregunta 2 */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  2) ¿Considera que el servicio recibido fue amable y respetuoso? *
                </Label>
                <RadioGroup
                  value={formData.servicioAmable}
                  onValueChange={(val) => setFormData({ ...formData, servicioAmable: val })}
                  className="flex flex-col gap-2"
                  required
                >
                  {["Si", "No", "No responde"].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`amable-${option}`} />
                      <Label htmlFor={`amable-${option}`} className="cursor-pointer font-normal">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Pregunta 3 */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  3) ¿Cómo calificaría su experiencia global respecto a nuestro servicio de transporte en ambulancia? *
                </Label>
                <RadioGroup
                  value={formData.experienciaGlobal}
                  onValueChange={(val) => setFormData({ ...formData, experienciaGlobal: val })}
                  className="flex flex-col gap-2"
                  required
                >
                  {["Muy buena", "Buena", "Regular", "Mala", "Muy Mala", "No responde"].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`experiencia-${option}`} />
                      <Label htmlFor={`experiencia-${option}`} className="cursor-pointer font-normal">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Pregunta 4 */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  4) ¿Recomendaría a sus familiares y amigos el servicio de transporte en ambulancia Más Vida? *
                </Label>
                <RadioGroup
                  value={formData.recomendaria}
                  onValueChange={(val) => setFormData({ ...formData, recomendaria: val })}
                  className="flex flex-col gap-2"
                  required
                >
                  {[
                    "Definitivamente Si",
                    "Probablemente si",
                    "Probablemente no",
                    "Definitivamente no",
                    "No responde",
                  ].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`recomendar-${option}`} />
                      <Label htmlFor={`recomendar-${option}`} className="cursor-pointer font-normal">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Pregunta 5 */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  5) ¿El profesional de salud que lo atendió, se le presentó o portaba alguna identificación que
                  permitiera conocer el nombre? *
                </Label>
                <RadioGroup
                  value={formData.profesionalIdentificacion}
                  onValueChange={(val) => setFormData({ ...formData, profesionalIdentificacion: val })}
                  className="flex flex-col gap-2"
                  required
                >
                  {["SI", "NO", "No lo recuerdo"].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`identificacion-${option}`} />
                      <Label htmlFor={`identificacion-${option}`} className="cursor-pointer font-normal">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Pregunta 6 */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  6) ¿El profesional le dio las explicaciones pertinentes con respecto a la atención? *
                </Label>
                <RadioGroup
                  value={formData.profesionalExplicaciones}
                  onValueChange={(val) => setFormData({ ...formData, profesionalExplicaciones: val })}
                  className="flex flex-col gap-2"
                  required
                >
                  {["SI", "NO"].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`explicaciones-${option}`} />
                      <Label htmlFor={`explicaciones-${option}`} className="cursor-pointer font-normal">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Pregunta 7 */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  7) ¿Considera buena y humanizada la atención del profesional que lo atendió? *
                </Label>
                <RadioGroup
                  value={formData.atencionHumanizada}
                  onValueChange={(val) => setFormData({ ...formData, atencionHumanizada: val })}
                  className="flex flex-col gap-2"
                  required
                >
                  {["SI", "NO"].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`humanizada-${option}`} />
                      <Label htmlFor={`humanizada-${option}`} className="cursor-pointer font-normal">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Pregunta 8 */}
              <div className="space-y-3">
                <Label className="text-base font-medium">
                  8) ¿Considera que lo atendieron en condiciones de privacidad? *
                </Label>
                <RadioGroup
                  value={formData.privacidad}
                  onValueChange={(val) => setFormData({ ...formData, privacidad: val })}
                  className="flex flex-col gap-2"
                  required
                >
                  {["SI", "NO"].map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`privacidad-${option}`} />
                      <Label htmlFor={`privacidad-${option}`} className="cursor-pointer font-normal">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>

            {/* Pregunta 9 - Comentarios */}
            <div className="space-y-2 pt-6 border-t">
              <Label htmlFor="comentarios">
                9) ¿Tiene algún comentario o sugerencia para mejorar nuestro servicio? *
              </Label>
              <Textarea
                id="comentarios"
                rows={4}
                required
                placeholder="Comparte tus comentarios o sugerencias..."
                value={formData.comentarios}
                onChange={(e) => setFormData({ ...formData, comentarios: e.target.value })}
              />
            </div>

            <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Enviando...
                </>
              ) : (
                "Enviar Encuesta"
              )}
            </Button>
          </form>

          {showSuccess && (
            <div className="mt-6 animate-in slide-in-from-bottom-4 duration-500">
              <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 relative">
                <button
                  onClick={() => setShowSuccess(false)}
                  className="absolute top-4 right-4 text-green-700 hover:text-green-900 transition-colors"
                  aria-label="Cerrar mensaje"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="h-7 w-7 text-white" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-green-900 mb-2">¡Gracias por tu Participación!</h3>
                    <p className="text-green-800 mb-4">
                      Tu opinión ha sido recibida exitosamente. Valoramos mucho tu tiempo y tus comentarios nos ayudan a
                      mejorar continuamente nuestros servicios.
                    </p>
                    <div className="bg-white rounded-lg p-4 border border-green-200">
                      <p className="text-sm text-green-900 font-medium mb-2">Tu encuesta nos ayuda a:</p>
                      <ul className="text-sm text-green-800 space-y-1">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                          Mejorar la calidad de atención
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                          Optimizar nuestros servicios
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                          Brindar un mejor servicio a la comunidad
                        </li>
                      </ul>
                    </div>
                    <div className="mt-4">
                      <Button
                        onClick={() => setShowSuccess(false)}
                        variant="outline"
                        className="border-green-600 text-green-700 hover:bg-green-100"
                      >
                        Entendido
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </section>
  )
}
