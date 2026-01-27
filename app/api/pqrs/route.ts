import { NextResponse } from "next/server"
import { sendEmail } from "@/lib/email"
import { getPQRSEmailHTML } from "@/lib/email-templates"
import { generatePQRSCSV } from "@/lib/csv-generator"

interface FileAttachment {
  filename: string
  content: string
  contentType: string
}

export async function POST(request: Request) {
  try {
    const data = await request.json()

    if (!process.env.RESEND_API_KEY) {
      console.error("[v0] RESEND_API_KEY is not configured")
      return NextResponse.json(
        { error: "Configuración de email incompleta. Contacte al administrador." },
        { status: 500 },
      )
    }

    const companyEmail = process.env.COMPANY_EMAIL || "pruebasips2@gmail.com"
    console.log("[v0] Company email configured as:", companyEmail)

    // Generate a unique tracking number
    const radicado = `PQRS-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    console.log("[v0] Generated radicado:", radicado)

    const archivosHTML =
      data.archivosAdjuntos && data.archivosAdjuntos.length > 0
        ? `
        <div style="margin-top: 20px; padding: 15px; background-color: #f8f9fa; border-radius: 8px;">
          <h3 style="color: #C62828; margin-bottom: 10px;">📎 Archivos Adjuntos:</h3>
          ${data.archivosAdjuntos
            .map(
              (file: FileAttachment, index: number) => `
            <div style="margin: 5px 0;">
              <span style="color: #1976d2;">📄 Archivo ${index + 1}: ${file.filename}</span>
            </div>
          `,
            )
            .join("")}
          <p style="margin-top: 10px; font-size: 12px; color: #666;">Los archivos están adjuntos a este correo.</p>
        </div>
      `
        : ""

    const enlacesHTML = data.enlacesExternos
      ? `
        <div style="margin-top: 20px; padding: 15px; background-color: #f8f9fa; border-radius: 8px;">
          <h3 style="color: #C62828; margin-bottom: 10px;">🔗 Enlaces Externos:</h3>
          <div style="white-space: pre-wrap; font-family: monospace; font-size: 14px;">
            ${data.enlacesExternos}
          </div>
        </div>
      `
      : ""

    const emailText = `
===============================================
NUEVA PQRS RECIBIDA - IPS MÁS VIDA
===============================================

NÚMERO DE RADICADO: ${radicado}
FECHA Y HORA: ${new Date().toLocaleString("es-CO")}

TIPO DE SOLICITUD: ${data.tipo.toUpperCase()}
TIPO DE USUARIO: ${data.tipoUsuario ? data.tipoUsuario.replace(/_/g, " ").toUpperCase() : "NO ESPECIFICADO"}

-----------------------------------------------
DATOS DEL SOLICITANTE
-----------------------------------------------
Nombre completo: ${data.nombre}
Identificación: ${data.identificacion}
Correo electrónico: ${data.email}
Teléfono: ${data.telefono}
Fecha del servicio: ${data.fecha_servicio || "No aplica"}

-----------------------------------------------
DETALLES DE LA SOLICITUD
-----------------------------------------------
Asunto: ${data.asunto}

Descripción:
${data.mensaje}

${
  data.archivosAdjuntos && data.archivosAdjuntos.length > 0
    ? `
-----------------------------------------------
ARCHIVOS ADJUNTOS
-----------------------------------------------
${data.archivosAdjuntos.map((file: FileAttachment, i: number) => `${i + 1}. ${file.filename}`).join("\n")}
`
    : ""
}

${
  data.enlacesExternos
    ? `
-----------------------------------------------
ENLACES EXTERNOS
-----------------------------------------------
${data.enlacesExternos}
`
    : ""
}

===============================================
INSTRUCCIONES:
Dar respuesta en máximo 15 días hábiles al correo: ${data.email}
Incluir en la respuesta el número de radicado: ${radicado}
===============================================
    `

    console.log("[v0] Sending email to company:", companyEmail)

    const csvContent = generatePQRSCSV({
      radicado,
      fechaRecepcion: new Date().toLocaleString("es-CO"),
      ...data,
    })
    const csvBase64 = Buffer.from(csvContent, "utf-8").toString("base64")

    const allAttachments = [
      ...(data.archivosAdjuntos || []),
      {
        filename: `PQRS_${radicado}.csv`,
        content: csvBase64,
        contentType: "text/csv",
      },
    ]

    const emailResult = await sendEmail({
      to: companyEmail,
      subject: `Nueva ${data.tipo} - ${radicado}`,
      html: getPQRSEmailHTML({ ...data, radicado, archivosHTML, enlacesHTML }),
      text: emailText,
      attachments: allAttachments,
    })

    if (!emailResult.success) {
      console.error("[v0] Failed to send email to company:", emailResult.error)
      return NextResponse.json(
        {
          error: "Error al enviar el correo. Por favor intente nuevamente.",
          details: emailResult.error?.message || "Error desconocido",
        },
        { status: 500 },
      )
    }

    console.log("[v0] Company email sent successfully with ID:", emailResult.data?.id)

    return NextResponse.json({
      success: true,
      radicado,
      message: "PQRS recibida exitosamente",
    })
  } catch (error) {
    console.error("[v0] Error processing PQRS:", error)
    return NextResponse.json({ error: "Error al procesar la PQRS" }, { status: 500 })
  }
}
