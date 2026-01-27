# Configuración del Envío de Correos - IPS Más Vida

## Paso 1: Crear cuenta en Resend

1. Ve a [resend.com](https://resend.com) y crea una cuenta gratuita
2. El plan gratuito incluye 3,000 emails por mes (suficiente para PQRS y encuestas)

## Paso 2: Obtener API Key

1. Una vez dentro de tu cuenta Resend, ve a **API Keys**
2. Haz clic en "Create API Key"
3. Dale un nombre (ejemplo: "IPS Más Vida - Producción")
4. Copia la API Key (se muestra solo una vez)

## Paso 3: Verificar tu dominio (Opcional pero recomendado)

### Opción A: Con dominio propio
1. En Resend, ve a **Domains**
2. Haz clic en "Add Domain"
3. Ingresa tu dominio (ejemplo: ipsmasvida.com)
4. Agrega los registros DNS que Resend te proporciona
5. Una vez verificado, podrás enviar desde tu dominio

### Opción B: Sin dominio propio
- Puedes usar el dominio de prueba de Resend: `onboarding@resend.dev`
- Solo podrás enviar a emails que agregues como destinatarios autorizados
- **Recomendado solo para pruebas**

## Paso 4: Configurar Variables de Entorno

### En desarrollo local:
Crea un archivo `.env.local` en la raíz del proyecto:

\`\`\`
RESEND_API_KEY=re_tu_api_key_aqui
EMAIL_FROM=IPS Más Vida <noreply@tudominio.com>
COMPANY_EMAIL=info@ipsmasvida.com
\`\`\`

### En Vercel (Producción):
1. Ve a tu proyecto en Vercel
2. Settings → Environment Variables
3. Agrega las tres variables:
   - `RESEND_API_KEY`: Tu API Key de Resend
   - `EMAIL_FROM`: Email desde el cual se enviarán los correos
   - `COMPANY_EMAIL`: Email donde llegarán las PQRS y encuestas

## Paso 5: Instalar dependencia

El proyecto ya incluye Resend en las dependencias. Al desplegar, se instalará automáticamente.

## Paso 6: Probar el envío

1. Accede a tu sitio web
2. Ve a la sección PQRS o Encuesta
3. Llena el formulario y envíalo
4. Revisa la bandeja de entrada del `COMPANY_EMAIL`

## Formato de los correos

### PQRS
- **Asunto**: Nueva PQRS - [Tipo] - [Número de Radicado]
- **Contenido**: HTML formateado con todos los datos del solicitante
- **Incluye**: Número de radicado único para seguimiento

### Encuesta de Satisfacción
- **Asunto**: Nueva Encuesta de Satisfacción - [Nombre]
- **Contenido**: HTML formateado con calificaciones visuales (estrellas)
- **Incluye**: Promedio de calificación y recomendación

## Solución de problemas

### Error: "API Key inválida"
- Verifica que copiaste correctamente la API Key
- Asegúrate de que la variable `RESEND_API_KEY` esté configurada

### Error: "Dominio no verificado"
- Si usas un dominio propio, verifica que esté correctamente configurado en Resend
- Mientras tanto, usa `onboarding@resend.dev` como `EMAIL_FROM`

### Los correos no llegan
1. Revisa la carpeta de spam
2. Verifica que el `COMPANY_EMAIL` sea correcto
3. Revisa los logs en Resend Dashboard → Emails

### Logs de Resend
- Puedes ver todos los correos enviados en tu dashboard de Resend
- Incluye estado de entrega, aperturas, clicks, etc.

## Costos

- **Plan Gratuito**: 3,000 emails/mes - $0
- **Plan Pro**: 50,000 emails/mes - $20/mes
- **Plan Enterprise**: Personalizado

Para una empresa de ambulancias, el plan gratuito debería ser suficiente.

## Alternativas a Resend

Si prefieres otro servicio:

### SendGrid
\`\`\`bash
npm install @sendgrid/mail
\`\`\`

### Nodemailer (SMTP)
\`\`\`bash
npm install nodemailer
\`\`\`

### Amazon SES
\`\`\`bash
npm install aws-sdk
\`\`\`

Solo necesitas modificar el archivo `lib/email.ts` con el proveedor que elijas.
\`\`\`

\`\`\`json file="" isHidden
