"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { MessageSquare, Loader2, CheckCircle2, X, Upload, FileText, LinkIcon, Trash2 } from "lucide-react"

async function compressImage(file: File): Promise<File> {
  // If file is not an image or is already small, return as is
  if (!file.type.startsWith("image/") || file.size < 500 * 1024) {
    return file
  }

  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement("canvas")
        let width = img.width
        let height = img.height

        // Resize if too large
        const maxDimension = 1920
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = (height / width) * maxDimension
            width = maxDimension
          } else {
            width = (width / height) * maxDimension
            height = maxDimension
          }
        }

        canvas.width = width
        canvas.height = height

        const ctx = canvas.getContext("2d")
        ctx?.drawImage(img, 0, 0, width, height)

        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File([blob], file.name, {
                type: "image/jpeg",
                lastModified: Date.now(),
              })
              resolve(compressedFile)
            } else {
              resolve(file)
            }
          },
          "image/jpeg",
          0.8, // Quality 80%
        )
      }
      img.src = e.target?.result as string
    }
    reader.readAsDataURL(file)
  })
}

export function PQRSSection() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [radicado, setRadicado] = useState("")
  const [files, setFiles] = useState<File[]>([])
  const [formData, setFormData] = useState({
    tipo: "",
    tipoUsuario: "",
    nombre: "",
    identificacion: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
    fecha_servicio: "",
    enlacesExternos: "",
  })

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files)

      // Limitar a 4 archivos
      if (selectedFiles.length + files.length > 4) {
        toast({
          title: "Límite de archivos excedido",
          description: "Puedes adjuntar máximo 4 archivos",
          variant: "destructive",
        })
        return
      }

      // Compress images before validation
      const compressedFiles = await Promise.all(selectedFiles.map((file) => compressImage(file)))

      const totalSize = [...files, ...compressedFiles].reduce((acc, file) => acc + file.size, 0)

      if (totalSize > 5 * 1024 * 1024) {
        toast({
          title: "Archivos muy grandes",
          description: "El tamaño total de los archivos no debe superar 5MB",
          variant: "destructive",
        })
        return
      }

      setFiles([...files, ...compressedFiles])

      // Show toast if images were compressed
      const imagesCompressed = compressedFiles.some((file, index) => file.size < selectedFiles[index].size)
      if (imagesCompressed) {
        toast({
          title: "Imágenes optimizadas",
          description: "Las imágenes se han comprimido automáticamente para envío más rápido",
        })
      }
    }
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const filesData = await Promise.all(
        files.map(async (file) => {
          const buffer = await file.arrayBuffer()
          const base64 = Buffer.from(buffer).toString("base64")
          return {
            filename: file.name,
            content: base64,
            contentType: file.type,
          }
        }),
      )

      const response = await fetch("/api/pqrs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          archivosAdjuntos: filesData,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setRadicado(data.radicado)
        setShowSuccess(true)
        toast({
          title: "¡PQRS enviada exitosamente!",
          description: `Tu radicado es: ${data.radicado}. Recibirás respuesta en máximo 15 días hábiles.`,
        })
        setFormData({
          tipo: "",
          tipoUsuario: "",
          nombre: "",
          identificacion: "",
          email: "",
          telefono: "",
          asunto: "",
          mensaje: "",
          fecha_servicio: "",
          enlacesExternos: "",
        })
        setFiles([])
      } else {
        throw new Error("Error al enviar")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo enviar tu PQRS. Por favor intenta de nuevo.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="pqrs" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <MessageSquare className="h-16 w-16 text-primary mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">PQRS</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Peticiones, Quejas, Reclamos y Sugerencias. Tu opinión nos ayuda a mejorar
          </p>
        </div>

        <Card className="max-w-3xl mx-auto p-8">
          <div className="mb-6 p-4 bg-primary/10 rounded-lg">
            <p className="text-sm text-foreground">
              <strong>Importante:</strong> Recibirás un número de radicado al enviar tu PQRS. Te responderemos en un
              plazo máximo de 15 días hábiles a través del correo electrónico proporcionado.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tipo de PQRS */}
            <div className="space-y-2">
              <Label htmlFor="tipo">Tipo de solicitud *</Label>
              <Select
                required
                value={formData.tipo}
                onValueChange={(value) => setFormData({ ...formData, tipo: value })}
              >
                <SelectTrigger id="tipo">
                  <SelectValue placeholder="Selecciona el tipo de solicitud" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="peticion">Petición</SelectItem>
                  <SelectItem value="queja">Queja</SelectItem>
                  <SelectItem value="reclamo">Reclamo</SelectItem>
                  <SelectItem value="sugerencia">Sugerencia</SelectItem>
                  <SelectItem value="felicitaciones">Felicitaciones</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tipoUsuario">Tipo de usuario *</Label>
              <Select
                required
                value={formData.tipoUsuario}
                onValueChange={(value) => setFormData({ ...formData, tipoUsuario: value })}
              >
                <SelectTrigger id="tipoUsuario">
                  <SelectValue placeholder="Selecciona el tipo de usuario" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="persona_natural">Persona Natural</SelectItem>
                  <SelectItem value="persona_juridica">Persona Jurídica</SelectItem>
                  <SelectItem value="entes_gubernamentales">Entes Gubernamentales o Administrativas</SelectItem>
                  <SelectItem value="empresa">Empresa</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Datos del solicitante */}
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
                <Label htmlFor="identificacion">Número de identificación *</Label>
                <Input
                  id="identificacion"
                  required
                  value={formData.identificacion}
                  onChange={(e) => setFormData({ ...formData, identificacion: e.target.value })}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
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
              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono de contacto *</Label>
                <Input
                  id="telefono"
                  required
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fecha_servicio">Fecha del servicio (si aplica)</Label>
              <Input
                id="fecha_servicio"
                type="date"
                value={formData.fecha_servicio}
                onChange={(e) => setFormData({ ...formData, fecha_servicio: e.target.value })}
              />
            </div>

            {/* Asunto y mensaje */}
            <div className="space-y-2">
              <Label htmlFor="asunto">Asunto *</Label>
              <Input
                id="asunto"
                required
                placeholder="Breve descripción del asunto"
                value={formData.asunto}
                onChange={(e) => setFormData({ ...formData, asunto: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mensaje">Descripción detallada *</Label>
              <Textarea
                id="mensaje"
                required
                rows={6}
                placeholder="Describe detalladamente tu petición, queja, reclamo o sugerencia..."
                value={formData.mensaje}
                onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="archivos">Adjuntar archivos (opcional)</Label>
              <p className="text-sm text-muted-foreground mb-2">
                Puedes adjuntar hasta 4 fotos o documentos (máximo 5MB total). Las imágenes se optimizan
                automáticamente.
              </p>
              <div className="flex items-center gap-2">
                <Input
                  id="archivos"
                  type="file"
                  multiple
                  accept="image/*,.pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="cursor-pointer"
                  disabled={files.length >= 4}
                />
                <Upload className="h-5 w-5 text-muted-foreground" />
              </div>

              {files.length > 0 && (
                <p className="text-sm font-medium text-primary">{files.length} de 4 archivos seleccionados</p>
              )}

              {/* Lista de archivos seleccionados */}
              {files.length > 0 && (
                <div className="mt-3 space-y-2">
                  {files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-lg">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-primary" />
                        <span className="text-sm">{file.name}</span>
                        <span className="text-xs text-muted-foreground">({(file.size / 1024).toFixed(2)} KB)</span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFile(index)}
                        className="h-8 w-8"
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="enlacesExternos">Enlaces externos (opcional)</Label>
              <p className="text-sm text-muted-foreground mb-2">
                Si tienes videos u otros archivos grandes, comparte aquí los enlaces de Google Drive, OneDrive, etc.
              </p>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Textarea
                  id="enlacesExternos"
                  rows={3}
                  placeholder="Ej: https://drive.google.com/... o https://onedrive.live.com/..."
                  className="pl-10"
                  value={formData.enlacesExternos}
                  onChange={(e) => setFormData({ ...formData, enlacesExternos: e.target.value })}
                />
              </div>
            </div>

            <div className="pt-4">
              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Enviar PQRS"
                )}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              Al enviar este formulario aceptas que tus datos sean utilizados para dar respuesta a tu solicitud, de
              acuerdo con nuestra política de privacidad.
            </p>

            {showSuccess && (
              <div className="mt-8 p-8 border-2 border-green-500 bg-green-50 dark:bg-green-950 relative animate-in fade-in slide-in-from-bottom-4 duration-500 rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4"
                  onClick={() => setShowSuccess(false)}
                >
                  <X className="h-5 w-5" />
                </Button>

                <div className="text-center py-4">
                  <CheckCircle2 className="h-20 w-20 text-green-600 dark:text-green-400 mx-auto mb-4 animate-in zoom-in duration-300" />
                  <h3 className="text-3xl font-bold text-green-800 dark:text-green-200 mb-4">
                    ¡PQRS Enviada Exitosamente!
                  </h3>

                  <div className="bg-white dark:bg-gray-900 rounded-lg p-6 mb-4 border-2 border-green-300 dark:border-green-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Tu número de radicado es:</p>
                    <p className="text-4xl md:text-5xl font-bold text-primary mb-2 font-mono tracking-wider">
                      {radicado}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Guarda este número para hacer seguimiento
                    </p>
                  </div>

                  <div className="space-y-2 text-left bg-white dark:bg-gray-900 rounded-lg p-4">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong>Próximos pasos:</strong>
                    </p>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1 list-disc list-inside">
                      <li>Recibirás un correo de confirmación con tu número de radicado</li>
                      <li>Te responderemos en un plazo máximo de 15 días hábiles</li>
                      <li>La respuesta llegará al correo electrónico que proporcionaste</li>
                    </ul>
                  </div>

                  <Button onClick={() => setShowSuccess(false)} className="mt-6 bg-green-600 hover:bg-green-700">
                    Entendido
                  </Button>
                </div>
              </div>
            )}
          </form>
        </Card>
      </div>
    </section>
  )
}
