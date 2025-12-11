# Configuración de Dominio en Resend

## Problema Actual

Resend en modo de prueba solo permite enviar correos a tu propia dirección de email verificada (pruebasips2@gmail.com). 

Para enviar correos a los usuarios que llenan el formulario, necesitas **verificar un dominio propio**.

---

## Solución 1: Verificar tu Dominio (Recomendado para Producción)

### Paso 1: Agregar tu dominio en Resend

1. Inicia sesión en https://resend.com
2. Ve a la sección **Domains**
3. Haz clic en **Add Domain**
4. Ingresa tu dominio (ejemplo: `ipsmasvida.com`)

### Paso 2: Configurar registros DNS

Resend te proporcionará 3 registros DNS que debes agregar en tu proveedor de dominio:

\`\`\`
1. SPF Record (TXT)
2. DKIM Record (TXT)
3. DMARC Record (TXT)
\`\`\`

**Dónde agregar estos registros:**
- Si tu dominio está en GoDaddy, Namecheap, Google Domains, etc., ve a la sección de DNS
- Copia exactamente los valores que Resend te proporciona
- Los cambios DNS pueden tardar hasta 24-48 horas en propagarse

### Paso 3: Actualizar el código

Una vez verificado el dominio, actualiza el archivo `lib/email.ts`:

\`\`\`typescript
from: "IPS Más Vida <noreply@tudominio.com>", // Cambia esto por tu dominio
\`\`\`

---

## Solución 2: Usar el Plan de Pago de Resend (Opcional)

Si necesitas enviar correos inmediatamente sin dominio propio:

1. Ve a https://resend.com/settings/billing
2. Actualiza a un plan de pago (desde $20/mes)
3. Esto te permite enviar desde `onboarding@resend.dev` sin restricciones

---

## Solución 3: Para Pruebas (Temporal)

Mientras verificas tu dominio, he configurado el sistema para que:

1. El correo principal de PQRS llegue a `COMPANY_EMAIL` (tu email verificado)
2. Si falla el envío al usuario, una copia también llegará a `COMPANY_EMAIL`
3. Así puedes probar que todo funciona correctamente

**Nota:** Esta es solo una solución temporal. Para producción DEBES verificar un dominio.

---

## Verificar que todo funciona

1. Completa el formulario de PQRS con cualquier email
2. Revisa tu bandeja de entrada en pruebasips2@gmail.com
3. Deberías recibir:
   - El correo con los detalles completos de la PQRS
   - Una copia del correo de confirmación que se intentó enviar al usuario

---

## Recomendaciones

- **Para producción:** Verifica tu dominio (Solución 1)
- **Para desarrollo:** Usa la configuración actual temporal
- **Costo:** La verificación de dominio es GRATIS en el plan gratuito de Resend (100 emails/día)

---

## Soporte

Si tienes problemas con la configuración DNS, contacta al soporte de tu proveedor de dominio o escribe a support@resend.com
