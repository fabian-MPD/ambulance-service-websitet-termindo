import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

interface FileAttachment {
  filename: string
  content: string
  contentType: string
}

interface SendEmailParams {
  to: string
  subject: string
  html: string
  text: string
  attachments?: FileAttachment[]
}

export async function sendEmail({ to, subject, html, text, attachments }: SendEmailParams) {
  try {
    console.log("[v0] ========== EMAIL SEND ATTEMPT ==========")
    console.log("[v0] To:", to)
    console.log("[v0] Subject:", subject)
    console.log("[v0] API Key configured:", process.env.RESEND_API_KEY ? "YES" : "NO")
    console.log("[v0] Number of attachments:", attachments?.length || 0)

    if (attachments && attachments.length > 0) {
      attachments.forEach((file, index) => {
        console.log(`[v0] Attachment ${index + 1}:`, {
          filename: file.filename,
          type: file.contentType,
          size: Math.round(file.content.length / 1024) + "KB",
        })
      })
    }

    const emailPayload: any = {
      from: process.env.EMAIL_FROM || "IPS Más Vida <noreply@ipsmasvida.com>",
      to: [to],
      subject,
      html,
      text,
    }

    // Solo agregar attachments si existen y tienen contenido valido
    if (attachments && attachments.length > 0) {
      emailPayload.attachments = attachments.map((file) => ({
        filename: file.filename,
        content: Buffer.from(file.content, "base64"),
      }))
    }

    console.log("[v0] Email payload from:", emailPayload.from)
    
    const data = await resend.emails.send(emailPayload)

    console.log("[v0] ✓ Email sent successfully!")
    console.log("[v0] Email ID:", data.id)
    console.log("[v0] ========================================")
    return { success: true, data }
  } catch (error: any) {
    console.error("[v0] ✗ ERROR SENDING EMAIL")
    console.error("[v0] Error message:", error?.message)
    console.error("[v0] Error status:", error?.statusCode)
    console.error("[v0] Error name:", error?.name)
    console.error("[v0] Full error:", error)
    console.error("[v0] ========================================")
    return { success: false, error }
  }
}