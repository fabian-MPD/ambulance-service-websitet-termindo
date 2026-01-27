# Solución de Problemas con Resend

## Problema Actual

Resend está en modo de prueba y solo permite enviar correos a tu email verificado: **pruebasips2@gmail.com**

## Solución Temporal (Para Pruebas)

Configura la variable de entorno para que los correos lleguen a tu email:

\`\`\`env
COMPANY_EMAIL=pruebasips2@gmail.com
\`\`\`

Con esto:
- ✅ Los PQRS llegarán a tu email
- ✅ Los archivos adjuntos llegarán en el correo
- ✅ Verás toda la información del formulario
- ⚠️ Los usuarios NO recibirán confirmación automática (limitación de Resend en modo prueba)

## Solución Definitiva (Para Producción)

Para que los usuarios reciban sus confirmaciones automáticas, debes verificar un dominio:

### Paso 1: Verifica un Dominio en Resend

1. Ve a https://resend.com/domains
2. Haz clic en "Add Domain"
3. Ingresa tu dominio (ejemplo: ipsmasvida.com)
4. Sigue las instrucciones para agregar los registros DNS

**Registros DNS que debes agregar:**
\`\`\`
Tipo: TXT
Nombre: @
Valor: (Te lo proporciona Resend)

Tipo: CNAME  
Nombre: resend._domainkey
Valor: (Te lo proporciona Resend)
\`\`\`

### Paso 2: Configura la Variable EMAIL_FROM

Una vez verificado el dominio, actualiza tu variable de entorno:

\`\`\`env
EMAIL_FROM=IPS Más Vida <noreply@ipsmasvida.com>
\`\`\`

### Paso 3: Configura COMPANY_EMAIL

Establece el correo real de la empresa:

\`\`\`env
COMPANY_EMAIL=contacto@ipsmasvida.com
\`\`\`

## Verificación

Para verificar que todo funciona:

1. Envía un PQRS de prueba
2. Revisa los logs de la consola (F12 → Console)
3. Verifica que lleguen ambos correos:
   - Uno a la empresa con todos los detalles
   - Uno al usuario con el número de radicado

## Alternativa Sin Dominio Propio

Si no tienes dominio propio, puedes usar servicios gratuitos como:

- **EmailJS** (3000 correos/mes gratis)
- **SendGrid** (100 correos/día gratis)
- **Mailgun** (5000 correos/mes primeros 3 meses)

Déjame saber si necesitas ayuda para migrar a otro servicio de email.
