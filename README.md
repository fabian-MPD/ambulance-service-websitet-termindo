# IPS Más Vida - Portafolio Web

Sitio web profesional para IPS Más Vida, empresa prestadora de servicios de ambulancias y atención médica de emergencias.

## Características

- **Diseño Moderno y Responsivo**: Optimizado para móviles, tablets y escritorio
- **SEO Optimizado**: Metadata completa, Open Graph y Twitter Cards
- **Carrusel de Imágenes**: Hero section con galería rotativa automática
- **Formularios Funcionales**: 
  - PQRS con número de radicado único
  - Encuesta de satisfacción con calificaciones visuales
  - Envío automático de correos al email de la empresa
- **Secciones Interactivas**:
  - Servicios con acordeones expandibles
  - Políticas con acordeones expandibles
  - Derechos y deberes del paciente
  - Estados financieros con enlaces a OneDrive
  - Sobre nosotros con valores institucionales
  - Contacto con mapa de Google Maps
- **WhatsApp Flotante**: Botón de contacto rápido siempre visible
- **Animaciones Suaves**: Transiciones y efectos visuales profesionales

## Tecnologías Utilizadas

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Resend** (Envío de correos)
- **Shadcn/ui** (Componentes UI)
- **Lucide React** (Iconos)

## Instalación y Configuración

### 1. Clonar el proyecto

\`\`\`bash
# Descargar el ZIP desde v0 o clonar desde GitHub
\`\`\`

### 2. Instalar dependencias

\`\`\`bash
npm install
\`\`\`

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

\`\`\`env
# Resend API Key (obtener en https://resend.com)
RESEND_API_KEY=re_tu_api_key_aqui

# Configuración de correos
EMAIL_FROM=IPS Más Vida <noreply@tudominio.com>
COMPANY_EMAIL=info@ipsmasvida.com

# Enlaces de OneDrive (reemplazar con tus enlaces reales)
NEXT_PUBLIC_ONEDRIVE_CURRENT_YEAR_URL=https://onedrive.live.com/...
NEXT_PUBLIC_ONEDRIVE_HISTORICAL_URL=https://onedrive.live.com/...
\`\`\`

### 4. Ejecutar en desarrollo

\`\`\`bash
npm run dev
\`\`\`

El sitio estará disponible en `http://localhost:3000`

### 5. Compilar para producción

\`\`\`bash
npm run build
npm start
\`\`\`

## Configuración del Envío de Correos

Consulta el archivo `CONFIGURACION_EMAIL.md` para instrucciones detalladas sobre:

1. Crear cuenta en Resend
2. Obtener API Key
3. Verificar dominio (opcional)
4. Configurar variables de entorno
5. Probar el envío

## Personalización

### Actualizar información de contacto

Edita `components/contact-section.tsx`:
- Número de teléfono
- Email
- Dirección física
- Coordenadas del mapa de Google Maps
- Enlaces de redes sociales

### Cambiar número de WhatsApp

Edita `components/whatsapp-button.tsx`:
- Reemplaza el número en el formato internacional
- Personaliza el mensaje predeterminado

### Actualizar enlaces de OneDrive

En el archivo `.env.local` o en las variables de entorno de Vercel:
- `NEXT_PUBLIC_ONEDRIVE_CURRENT_YEAR_URL`: Carpeta con estados del año actual
- `NEXT_PUBLIC_ONEDRIVE_HISTORICAL_URL`: Carpeta con histórico de años anteriores

### Cambiar imágenes del carrusel

Las imágenes del carrusel se encuentran en:
- `public/ambulance-medical-team-attending-patient.jpg`
- `public/paramedics-inside-ambulance-with-medical-equipment.jpg`
- `public/modern-ambulance-fleet-hospital-emergency.jpg`
- `public/logo.png` (Logo principal)

Reemplaza estos archivos manteniendo los mismos nombres o actualiza las rutas en `components/hero.tsx`

## Estructura del Proyecto

\`\`\`
├── app/
│   ├── layout.tsx          # Layout principal con metadata SEO
│   ├── page.tsx             # Página principal que integra todas las secciones
│   ├── globals.css          # Estilos globales y tokens de diseño
│   └── api/
│       ├── pqrs/route.ts    # API para procesar PQRS
│       └── survey/route.ts  # API para procesar encuestas
├── components/
│   ├── header.tsx           # Barra de navegación
│   ├── hero.tsx             # Sección hero con carrusel
│   ├── services-section.tsx # Servicios con acordeones
│   ├── about-section.tsx    # Sobre nosotros
│   ├── policies-section.tsx # Políticas con acordeones
│   ├── patient-rights-section.tsx # Derechos y deberes
│   ├── financial-section.tsx      # Estados financieros
│   ├── survey-section.tsx   # Encuesta de satisfacción
│   ├── pqrs-section.tsx     # PQRS
│   ├── contact-section.tsx  # Contacto
│   ├── footer.tsx           # Footer
│   ├── whatsapp-button.tsx  # Botón flotante de WhatsApp
│   └── ui/                  # Componentes UI de shadcn
├── lib/
│   ├── email.ts             # Funciones de envío de email
│   ├── email-templates.tsx  # Templates HTML para correos
│   └── utils.ts             # Utilidades
└── public/
    └── *.jpg                # Imágenes y assets
\`\`\`

## Despliegue en Vercel

1. Conecta tu repositorio de GitHub a Vercel
2. Configura las variables de entorno en Vercel:
   - Settings → Environment Variables
   - Agrega todas las variables del archivo `.env.local`
3. Despliega automáticamente con cada push a la rama principal

## Soporte

Para problemas o preguntas sobre la configuración, consulta:
- `CONFIGURACION_EMAIL.md` - Guía de configuración de correos
- Documentación de Next.js: https://nextjs.org/docs
- Documentación de Resend: https://resend.com/docs

## Licencia

© 2025 IPS Más Vida. Todos los derechos reservados.
