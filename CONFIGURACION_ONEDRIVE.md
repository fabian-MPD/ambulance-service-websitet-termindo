# Configuración de Enlaces de OneDrive para Estados Financieros

## Pasos para obtener los enlaces de OneDrive:

### 1. Sube los archivos a OneDrive
- Ve a OneDrive.com e inicia sesión
- Crea dos carpetas:
  - **Estados Financieros 2024** (o año actual)
  - **Estados Financieros Históricos** (años anteriores)
- Sube los documentos PDF correspondientes a cada carpeta

### 2. Obtén el enlace compartido de cada carpeta

#### Para cada carpeta:
1. Haz clic derecho en la carpeta
2. Selecciona **"Compartir"** o **"Share"**
3. En el diálogo que aparece, haz clic en **"Cualquier persona con el vínculo puede ver"**
4. Copia el enlace generado
5. El enlace se verá similar a: `https://1drv.ms/f/s!Abc123XyZ...` o `https://onedrive.live.com/...`

### 3. Configura las variables de entorno

#### En desarrollo local (archivo .env.local):
\`\`\`env
NEXT_PUBLIC_ONEDRIVE_CURRENT_YEAR_URL=https://1drv.ms/f/s!TU_ENLACE_AÑO_ACTUAL
NEXT_PUBLIC_ONEDRIVE_HISTORICAL_URL=https://1drv.ms/f/s!TU_ENLACE_HISTORICOS
\`\`\`

#### En producción (Vercel Dashboard):
1. Ve a tu proyecto en Vercel
2. Settings > Environment Variables
3. Agrega las dos variables:
   - `NEXT_PUBLIC_ONEDRIVE_CURRENT_YEAR_URL`
   - `NEXT_PUBLIC_ONEDRIVE_HISTORICAL_URL`
4. Pega los enlaces correspondientes
5. Guarda y redeploy el proyecto

### 4. Verifica la configuración
- Los enlaces deben permitir acceso público (cualquiera con el enlace puede ver)
- NO uses enlaces que requieran inicio de sesión
- Los archivos dentro de las carpetas serán accesibles para descarga

## Ejemplo de enlaces válidos:
- `https://1drv.ms/f/s!AhRk8X9...`
- `https://onedrive.live.com/embed?cid=123ABC...`
- `https://onedrive.live.com/?id=root&cid=456DEF...`

## Notas importantes:
- Las variables con prefijo `NEXT_PUBLIC_` son accesibles desde el cliente
- Recuerda recargar tu aplicación después de cambiar las variables de entorno
- En Vercel, debes hacer redeploy para que los cambios surtan efecto
