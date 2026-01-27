interface PQRSData {
  radicado: string
  tipo: string
  tipoUsuario?: string
  nombre: string
  identificacion: string
  email: string
  telefono: string
  fecha_servicio?: string
  asunto: string
  mensaje: string
  enlacesExternos?: string
  fechaRecepcion?: string
}

interface SurveyData {
  nombre: string
  email: string
  telefono: string
  fecha?: string
  servicio?: string
  calidadServicio: string
  servicioAmable: string
  experienciaGlobal: string
  recomendaria: string
  profesionalIdentificacion: string
  profesionalExplicaciones: string
  atencionHumanizada: string
  privacidad: string
  comentarios?: string
  fechaRecepcion?: string
}

// Escape CSV field to handle commas, quotes, and newlines
function escapeCSVField(field: string | undefined | null): string {
  if (!field) return ""
  const stringField = String(field)
  if (stringField.includes(",") || stringField.includes('"') || stringField.includes("\n")) {
    return `"${stringField.replace(/"/g, '""')}"`
  }
  return stringField
}

export function generatePQRSCSV(data: PQRSData): string {
  const headers = [
    "Número de Radicado",
    "Fecha y Hora de Recepción",
    "Tipo de Solicitud",
    "Tipo de Usuario",
    "Nombre Completo",
    "Identificación",
    "Correo Electrónico",
    "Teléfono",
    "Fecha del Servicio",
    "Asunto",
    "Descripción",
    "Enlaces Externos",
  ]

  const fechaRecepcion = data.fechaRecepcion || new Date().toLocaleString("es-CO")

  const row = [
    escapeCSVField(data.radicado),
    escapeCSVField(fechaRecepcion),
    escapeCSVField(data.tipo),
    escapeCSVField(data.tipoUsuario?.replace(/_/g, " ") || "No especificado"),
    escapeCSVField(data.nombre),
    escapeCSVField(data.identificacion),
    escapeCSVField(data.email),
    escapeCSVField(data.telefono),
    escapeCSVField(data.fecha_servicio || "No aplica"),
    escapeCSVField(data.asunto),
    escapeCSVField(data.mensaje),
    escapeCSVField(data.enlacesExternos || "Ninguno"),
  ]

  return headers.join(",") + "\n" + row.join(",")
}

export function generateSurveyCSV(data: SurveyData): string {
  const headers = [
    "Fecha y Hora de Recepción",
    "Nombre",
    "Correo Electrónico",
    "Teléfono",
    "Fecha del Servicio",
    "Tipo de Servicio",
    "P1: Calidad del Servicio",
    "P2: Servicio Amable y Respetuoso",
    "P3: Experiencia Global",
    "P4: Recomendaría el Servicio",
    "P5: Profesional Portaba Identificación",
    "P6: Profesional Dio Explicaciones",
    "P7: Atención Buena y Humanizada",
    "P8: Atendieron en Condiciones de Privacidad",
    "Comentarios y Sugerencias",
  ]

  const fechaRecepcion = data.fechaRecepcion || new Date().toLocaleString("es-CO")

  const row = [
    escapeCSVField(fechaRecepcion),
    escapeCSVField(data.nombre),
    escapeCSVField(data.email),
    escapeCSVField(data.telefono),
    escapeCSVField(data.fecha || "No especificada"),
    escapeCSVField(data.servicio || "No especificado"),
    escapeCSVField(data.calidadServicio),
    escapeCSVField(data.servicioAmable),
    escapeCSVField(data.experienciaGlobal),
    escapeCSVField(data.recomendaria),
    escapeCSVField(data.profesionalIdentificacion),
    escapeCSVField(data.profesionalExplicaciones),
    escapeCSVField(data.atencionHumanizada),
    escapeCSVField(data.privacidad),
    escapeCSVField(data.comentarios || "Sin comentarios"),
  ]

  return headers.join(",") + "\n" + row.join(",")
}
