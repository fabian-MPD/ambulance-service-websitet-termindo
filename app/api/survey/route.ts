import { NextResponse } from "next/server"
import { sendEmail } from "@/lib/email"
import { getSurveyEmailHTML } from "@/lib/email-templates"
import { generateSurveyCSV } from "@/lib/csv-generator"

export async function POST(request: Request) {
  try {
    const data = await request.json()

    const emailText = `
===============================================
NUEVA ENCUESTA DE SATISFACCIÓN - IPS MÁS VIDA
===============================================

FECHA Y HORA: ${new Date().toLocaleString("es-CO")}

-----------------------------------------------
DATOS DEL ENCUESTADO
-----------------------------------------------
Nombre: ${data.nombre}
Email: ${data.email}
Teléfono: ${data.telefono}
Fecha del servicio: ${data.fecha || "No especificada"}
Tipo de servicio: ${data.servicio || "No especificado"}

-----------------------------------------------
RESPUESTAS
-----------------------------------------------
1) Calidad del servicio: ${data.calidadServicio}
2) Servicio amable y respetuoso: ${data.servicioAmable}
3) Experiencia global: ${data.experienciaGlobal}
4) Recomendaría el servicio: ${data.recomendaria}
5) Profesional portaba identificación: ${data.profesionalIdentificacion}
6) Profesional dio explicaciones: ${data.profesionalExplicaciones}
7) Atención buena y humanizada: ${data.atencionHumanizada}
8) Atendieron en condiciones de privacidad: ${data.privacidad}

-----------------------------------------------
COMENTARIOS Y SUGERENCIAS
-----------------------------------------------
${data.comentarios || "Sin comentarios adicionales"}

===============================================
Esta encuesta fue recibida automáticamente.
Por favor, revisar y considerar para mejora continua.
===============================================
    `

    const csvContent = generateSurveyCSV({
      fechaRecepcion: new Date().toLocaleString("es-CO"),
      ...data,
    })
    const csvBase64 = Buffer.from(csvContent, "utf-8").toString("base64")

    const emailResult = await sendEmail({
      to: process.env.COMPANY_EMAIL || "info@ipsmasvida.com",
      subject: `Nueva Encuesta de Satisfacción - ${data.nombre}`,
      html: getSurveyEmailHTML(data),
      text: emailText,
      attachments: [
        {
          filename: `Encuesta_${data.nombre.replace(/\s+/g, "_")}_${Date.now()}.csv`,
          content: csvBase64,
          contentType: "text/csv",
        },
      ],
    })

    if (!emailResult.success) {
      console.error("Error sending email:", emailResult.error)
      // Still return success to user, but log the error
    }

    return NextResponse.json({
      success: true,
      message: "Encuesta recibida exitosamente",
    })
  } catch (error) {
    console.error("Error processing survey:", error)
    return NextResponse.json({ error: "Error al procesar la encuesta" }, { status: 500 })
  }
}
