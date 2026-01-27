export function getPQRSEmailHTML(data: {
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
  archivosHTML?: string
  enlacesHTML?: string
}) {
  const formatUserType = (type?: string) => {
    if (!type) return "No especificado"
    const types: Record<string, string> = {
      persona_natural: "Persona Natural",
      persona_juridica: "Persona Jurídica",
      entes_gubernamentales: "Entes Gubernamentales o Administrativas",
      empresa: "Empresa",
    }
    return types[type] || type
  }

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #C62828 0%, #FF6F00 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .section { margin-bottom: 20px; }
          .section-title { color: #C62828; font-weight: bold; border-bottom: 2px solid #FF6F00; padding-bottom: 5px; margin-bottom: 10px; }
          .info-row { padding: 8px 0; border-bottom: 1px solid #eee; }
          .label { font-weight: bold; color: #555; }
          .value { color: #333; }
          .radicado { background: #fff3e0; padding: 15px; border-left: 4px solid #FF6F00; margin: 20px 0; font-size: 18px; font-weight: bold; }
          .footer { background: #1a237e; color: white; padding: 15px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">🚑 IPS Más Vida</h1>
            <p style="margin: 5px 0 0 0;">Nueva ${data.tipo.toUpperCase()} Recibida</p>
          </div>
          
          <div class="content">
            <div class="radicado">
              📋 Número de Radicado: ${data.radicado}
            </div>
            
            <div class="section">
              <div class="section-title">TIPO DE SOLICITUD</div>
              <p><strong>${data.tipo.toUpperCase()}</strong></p>
            </div>
            
            <div class="section">
              <div class="section-title">DATOS DEL SOLICITANTE</div>
              <div class="info-row">
                <span class="label">Tipo de usuario:</span>
                <span class="value">${formatUserType(data.tipoUsuario)}</span>
              </div>
              <div class="info-row">
                <span class="label">Nombre completo:</span>
                <span class="value">${data.nombre}</span>
              </div>
              <div class="info-row">
                <span class="label">Identificación:</span>
                <span class="value">${data.identificacion}</span>
              </div>
              <div class="info-row">
                <span class="label">Correo electrónico:</span>
                <span class="value">${data.email}</span>
              </div>
              <div class="info-row">
                <span class="label">Teléfono:</span>
                <span class="value">${data.telefono}</span>
              </div>
              ${
                data.fecha_servicio
                  ? `
              <div class="info-row">
                <span class="label">Fecha del servicio:</span>
                <span class="value">${data.fecha_servicio}</span>
              </div>
              `
                  : ""
              }
            </div>
            
            <div class="section">
              <div class="section-title">DETALLES DE LA SOLICITUD</div>
              <div class="info-row">
                <span class="label">Asunto:</span>
                <span class="value">${data.asunto}</span>
              </div>
              <div style="margin-top: 15px; padding: 15px; background: white; border-radius: 4px;">
                <strong>Descripción:</strong>
                <p style="margin: 10px 0 0 0; white-space: pre-wrap;">${data.mensaje}</p>
              </div>
            </div>
            
            ${data.archivosHTML || ""}
            ${data.enlacesHTML || ""}
            
            <div class="section" style="background: #fff8e1; padding: 15px; border-radius: 4px;">
              <strong>⚠️ IMPORTANTE:</strong>
              <ul style="margin: 10px 0 0 0;">
                <li>Dar respuesta en máximo 15 días hábiles</li>
                <li>Enviar respuesta a: <strong>${data.email}</strong></li>
                <li>Incluir número de radicado: <strong>${data.radicado}</strong></li>
              </ul>
            </div>
          </div>
          
          <div class="footer">
            <p style="margin: 0;">Este correo fue generado automáticamente por el sistema de PQRS</p>
            <p style="margin: 5px 0 0 0;">IPS Más Vida - Nosotros te cuidamos</p>
          </div>
        </div>
      </body>
    </html>
  `
}

export function getSurveyEmailHTML(data: {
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
  comentarios: string
}) {
  const getResponseIcon = (response: string) => {
    if (response === "Excelente" || response === "Muy buena") return "🌟"
    if (response === "Buena" || response === "Si" || response === "SI") return "✅"
    if (response === "Regular") return "🔶"
    if (response === "Mala" || response === "Muy Mala" || response === "No" || response === "NO") return "❌"
    if (response === "Definitivamente Si" || response === "Probablemente si") return "👍"
    if (response === "Definitivamente no" || response === "Probablemente no") return "👎"
    return "📝"
  }

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #C62828 0%, #FF6F00 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
          .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
          .section { margin-bottom: 20px; }
          .section-title { color: #C62828; font-weight: bold; border-bottom: 2px solid #FF6F00; padding-bottom: 5px; margin-bottom: 10px; }
          .info-row { padding: 8px 0; border-bottom: 1px solid #eee; }
          .label { font-weight: bold; color: #555; }
          .value { color: #333; }
          .answer-item { background: white; padding: 12px; margin: 8px 0; border-radius: 4px; border-left: 4px solid #FF6F00; }
          .answer-question { font-weight: 600; color: #555; margin-bottom: 5px; font-size: 14px; }
          .answer-response { font-size: 16px; color: #1a237e; font-weight: 500; }
          .comments { background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #C62828; margin-top: 15px; }
          .footer { background: #1a237e; color: white; padding: 15px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">📊 IPS Más Vida</h1>
            <p style="margin: 5px 0 0 0;">Nueva Encuesta de Satisfacción</p>
          </div>
          
          <div class="content">
            <div class="section">
              <div class="section-title">DATOS DEL ENCUESTADO</div>
              <div class="info-row">
                <span class="label">Nombre:</span>
                <span class="value">${data.nombre}</span>
              </div>
              <div class="info-row">
                <span class="label">Email:</span>
                <span class="value">${data.email}</span>
              </div>
              <div class="info-row">
                <span class="label">Teléfono:</span>
                <span class="value">${data.telefono}</span>
              </div>
              ${
                data.fecha
                  ? `
              <div class="info-row">
                <span class="label">Fecha del servicio:</span>
                <span class="value">${data.fecha}</span>
              </div>
              `
                  : ""
              }
              ${
                data.servicio
                  ? `
              <div class="info-row">
                <span class="label">Tipo de servicio:</span>
                <span class="value">${data.servicio}</span>
              </div>
              `
                  : ""
              }
            </div>
            
            <div class="section">
              <div class="section-title">RESPUESTAS DE LA ENCUESTA</div>
              
              <div class="answer-item">
                <div class="answer-question">1) Calidad del servicio prestado</div>
                <div class="answer-response">${getResponseIcon(data.calidadServicio)} ${data.calidadServicio}</div>
              </div>
              
              <div class="answer-item">
                <div class="answer-question">2) ¿Servicio amable y respetuoso?</div>
                <div class="answer-response">${getResponseIcon(data.servicioAmable)} ${data.servicioAmable}</div>
              </div>
              
              <div class="answer-item">
                <div class="answer-question">3) Experiencia global del servicio</div>
                <div class="answer-response">${getResponseIcon(data.experienciaGlobal)} ${data.experienciaGlobal}</div>
              </div>
              
              <div class="answer-item">
                <div class="answer-question">4) ¿Recomendaría el servicio?</div>
                <div class="answer-response">${getResponseIcon(data.recomendaria)} ${data.recomendaria}</div>
              </div>
              
              <div class="answer-item">
                <div class="answer-question">5) ¿El profesional portaba identificación?</div>
                <div class="answer-response">${getResponseIcon(data.profesionalIdentificacion)} ${data.profesionalIdentificacion}</div>
              </div>
              
              <div class="answer-item">
                <div class="answer-question">6) ¿El profesional dio explicaciones?</div>
                <div class="answer-response">${getResponseIcon(data.profesionalExplicaciones)} ${data.profesionalExplicaciones}</div>
              </div>
              
              <div class="answer-item">
                <div class="answer-question">7) ¿Atención buena y humanizada?</div>
                <div class="answer-response">${getResponseIcon(data.atencionHumanizada)} ${data.atencionHumanizada}</div>
              </div>
              
              <div class="answer-item">
                <div class="answer-question">8) ¿Condiciones de privacidad?</div>
                <div class="answer-response">${getResponseIcon(data.privacidad)} ${data.privacidad}</div>
              </div>
            </div>
            
            <div class="section">
              <div class="section-title">COMENTARIOS Y SUGERENCIAS</div>
              <div class="comments">
                <p style="margin: 0; white-space: pre-wrap;">${data.comentarios}</p>
              </div>
            </div>
            
            <div class="section" style="background: #e3f2fd; padding: 15px; border-radius: 4px;">
              <strong>💡 Nota:</strong>
              <p style="margin: 10px 0 0 0;">Esta encuesta fue recibida automáticamente. Por favor, revisar y considerar para planes de mejora continua del servicio.</p>
            </div>
          </div>
          
          <div class="footer">
            <p style="margin: 0;">Este correo fue generado automáticamente por el sistema de encuestas</p>
            <p style="margin: 5px 0 0 0;">IPS Más Vida - Nosotros te cuidamos</p>
          </div>
        </div>
      </body>
    </html>
  `
}

export function getPQRSConfirmationEmailHTML(data: {
  radicado: string
  tipo: string
  nombre: string
  asunto: string
  mensaje: string
}) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #C62828 0%, #FF6F00 100%); color: white; padding: 30px 20px; border-radius: 8px 8px 0 0; text-align: center; }
          .logo { font-size: 48px; margin-bottom: 10px; }
          .content { background: #f9f9f9; padding: 30px 20px; border: 1px solid #ddd; }
          .radicado-box { background: linear-gradient(135deg, #FF6F00 0%, #FFA726 100%); color: white; padding: 25px; border-radius: 8px; text-align: center; margin: 20px 0; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
          .radicado-label { font-size: 14px; opacity: 0.9; margin-bottom: 5px; }
          .radicado-number { font-size: 28px; font-weight: bold; letter-spacing: 1px; }
          .info-box { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #C62828; }
          .info-title { color: #C62828; font-weight: bold; font-size: 16px; margin-bottom: 10px; }
          .info-item { margin: 10px 0; }
          .info-label { font-weight: 600; color: #555; }
          .check-icon { color: #4CAF50; font-size: 48px; text-align: center; margin: 20px 0; }
          .timeline { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .timeline-item { display: flex; margin: 15px 0; align-items: flex-start; }
          .timeline-icon { background: #FF6F00; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 15px; flex-shrink: 0; }
          .timeline-text { flex: 1; padding-top: 5px; }
          .footer { background: #1a237e; color: white; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; font-size: 12px; }
          .footer-note { margin-top: 10px; opacity: 0.8; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo">🚑</div>
            <h1 style="margin: 0; font-size: 28px;">IPS Más Vida</h1>
            <p style="margin: 10px 0 0 0; font-size: 16px;">Nosotros te cuidamos</p>
          </div>
          
          <div class="content">
            <div class="check-icon">✅</div>
            
            <h2 style="text-align: center; color: #1a237e; margin: 0 0 20px 0;">
              Hemos recibido tu ${data.tipo}
            </h2>
            
            <p style="text-align: center; font-size: 16px; color: #555;">
              Estimado/a <strong>${data.nombre}</strong>, confirmamos la recepción de tu solicitud.
            </p>
            
            <div class="radicado-box">
              <div class="radicado-label">NÚMERO DE RADICADO</div>
              <div class="radicado-number">${data.radicado}</div>
              <p style="margin: 10px 0 0 0; font-size: 13px; opacity: 0.9;">
                Guarda este número para hacer seguimiento a tu solicitud
              </p>
            </div>
            
            <div class="info-box">
              <div class="info-title">📋 RESUMEN DE TU SOLICITUD</div>
              <div class="info-item">
                <span class="info-label">Tipo:</span> ${data.tipo.toUpperCase()}
              </div>
              <div class="info-item">
                <span class="info-label">Asunto:</span> ${data.asunto}
              </div>
              <div class="info-item" style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #eee;">
                <span class="info-label">Tu mensaje:</span>
                <p style="margin: 10px 0 0 0; color: #666; line-height: 1.6;">${data.mensaje.substring(0, 200)}${data.mensaje.length > 200 ? "..." : ""}</p>
              </div>
            </div>
            
            <div class="timeline">
              <h3 style="color: #C62828; margin-top: 0;">⏱️ ¿Qué sigue ahora?</h3>
              
              <div class="timeline-item">
                <div class="timeline-icon">1</div>
                <div class="timeline-text">
                  <strong>Revisión</strong><br>
                  <span style="color: #666; font-size: 14px;">Nuestro equipo revisará tu solicitud</span>
                </div>
              </div>
              
              <div class="timeline-item">
                <div class="timeline-icon">2</div>
                <div class="timeline-text">
                  <strong>Análisis</strong><br>
                  <span style="color: #666; font-size: 14px;">Investigaremos y analizaremos tu caso</span>
                </div>
              </div>
              
              <div class="timeline-item">
                <div class="timeline-icon">3</div>
                <div class="timeline-text">
                  <strong>Respuesta</strong><br>
                  <span style="color: #666; font-size: 14px;">Recibirás una respuesta en máximo <strong>15 días hábiles</strong></span>
                </div>
              </div>
            </div>
            
            <div style="background: #fff3e0; padding: 20px; border-radius: 8px; border-left: 4px solid #FF6F00;">
              <strong style="color: #E65100;">📧 Importante:</strong>
              <ul style="margin: 10px 0 0 0; padding-left: 20px; color: #555;">
                <li>Recibirás nuestra respuesta en este correo electrónico</li>
                <li>Por favor, mantén este correo para tu referencia</li>
                <li>Si necesitas consultar el estado, menciona tu número de radicado</li>
              </ul>
            </div>
          </div>
          
          <div class="footer">
            <strong>IPS Más Vida</strong>
            <p style="margin: 10px 0;">Servicio de ambulancias y atención médica de urgencias</p>
            <div class="footer-note">
              Este es un correo automático, por favor no respondas a este mensaje.<br>
              Para nuevas consultas, utiliza nuestros canales oficiales de contacto.
            </div>
          </div>
        </div>
      </body>
    </html>
  `
}
