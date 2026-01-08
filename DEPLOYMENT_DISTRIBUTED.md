# Manual de Despliegue Distribuido

## Sistema de Pensión Alimenticia - TESJILOTEPEC
### Backend en Render + Frontend en Vercel

Este manual te guiará paso a paso para desplegar tu aplicación de forma distribuida:
- **Backend (API)**: Render
- **Frontend (Next.js)**: Vercel
- **Base de Datos**: PostgreSQL en Render

---

## Requisitos Previos

- Cuenta en GitHub (https://github.com)
- Cuenta en Vercel (https://vercel.com)
- Cuenta en Render (https://render.com)
- Git instalado en tu computadora

---

## PASO 1: Preparar el Proyecto

### 1.1 Subir a GitHub

1. Ve a GitHub y crea un nuevo repositorio:
   - Nombre: `pension-platform`
   - Tipo: Público o Privado
   - NO marques "Initialize with README"

2. En tu computadora, abre una terminal en la carpeta del proyecto

3. Ejecuta estos comandos (reemplaza `TU-USUARIO` con tu usuario de GitHub):

```bash
git init
git add .
git commit -m "Proyecto inicial: Plataforma de pensión"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/pension-platform.git
git push -u origin main
```

---

## PASO 2: Base de Datos PostgreSQL en Render

### 2.1 Crear la Base de Datos

1. Ve a https://render.com e inicia sesión
2. Haz clic en **"New +"** en la parte superior
3. Selecciona **"PostgreSQL"**

4. Configura la base de datos:
   - **Name**: `pension-db`
   - **Database**: `pension_alimenticia`
   - **Region**: Oregon (US West) o el más cercano
   - **PostgreSQL Version**: 16 (la más reciente)
   - **Plan**: 
     - **Free** (para pruebas, se borra después de 90 días)
     - **Starter $7/mes** (recomendado para producción)

5. Haz clic en **"Create Database"**
6. Espera 1-2 minutos hasta que aparezca "Available"

### 2.2 Obtener la URL de Conexión

1. En la página de tu base de datos, ve a la pestaña **"Info"**
2. Busca la sección **"Connections"**
3. Copia el **"External Database URL"** completo:
   ```
   postgresql://usuario:contraseña@host.render.com/pension_alimenticia
   ```
4. Guárdalo en un lugar seguro, lo necesitarás después

### 2.3 Crear las Tablas

1. En la misma página, ve a la pestaña **"Shell"** en la parte superior
2. Espera a que se abra la consola de PostgreSQL

3. Copia y pega este código para crear las tablas:

```sql
-- Crear tabla de trabajadores
CREATE TABLE IF NOT EXISTS workers (
  id SERIAL PRIMARY KEY,
  worker_number VARCHAR(50) UNIQUE NOT NULL,
  worker_name VARCHAR(255) NOT NULL,
  pensioner_name VARCHAR(255) NOT NULL,
  bank_name VARCHAR(255),
  account_number VARCHAR(50),
  clabe VARCHAR(18),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de pagos
CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  worker_id INTEGER REFERENCES workers(id) ON DELETE CASCADE,
  folio VARCHAR(50) UNIQUE NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  payment_date DATE NOT NULL,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  payment_type VARCHAR(50) DEFAULT 'pension',
  status VARCHAR(50) DEFAULT 'completed',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear índices para mejor rendimiento
CREATE INDEX idx_worker_number ON workers(worker_number);
CREATE INDEX idx_payment_date ON payments(payment_date);
CREATE INDEX idx_worker_payments ON payments(worker_id);
```

4. Presiona **Enter** para ejecutar

5. Ahora agrega datos de ejemplo (opcional):

```sql
-- Insertar trabajadores de ejemplo
INSERT INTO workers (worker_number, worker_name, pensioner_name, bank_name, account_number, clabe) VALUES
('33', 'ANGEL SANABRIA', 'ANDREA RODRIGUEZ', 'BBVA', '1234567890', '012180001234567890'),
('45', 'CARLOS MENDEZ', 'MARIA LOPEZ', 'Santander', '9876543210', '014320009876543210'),
('67', 'JOSE RAMIREZ', 'LAURA GARCIA', 'HSBC', '1122334455', '021180001122334455');

-- Insertar pagos de ejemplo
INSERT INTO payments (worker_id, folio, amount, payment_date, period_start, period_end) VALUES
(1, '11', 53000.00, '2025-12-16', '2025-11-01', '2025-11-30'),
(2, '12', 45000.00, '2025-12-15', '2025-11-01', '2025-11-30'),
(3, '13', 38000.00, '2025-12-14', '2025-11-01', '2025-11-30');
```

6. Presiona **Enter**. Deberías ver mensajes confirmando que se crearon las tablas.

---

## PASO 3: Backend (API) en Render

### 3.1 Crear Web Service

1. En Render, haz clic en **"New +"**
2. Selecciona **"Web Service"**

3. Conecta tu repositorio:
   - Haz clic en **"Connect repository"**
   - Si es tu primera vez, autoriza Render para acceder a GitHub
   - Busca y selecciona **"pension-platform"**
   - Haz clic en **"Connect"**

4. Configura el servicio:
   - **Name**: `pension-api`
   - **Region**: El mismo que tu base de datos (Oregon US West)
   - **Branch**: `main`
   - **Root Directory**: (déjalo vacío)
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: 
     - **Free** (para pruebas, se duerme después de 15 min de inactividad)
     - **Starter $7/mes** (recomendado para producción)

### 3.2 Configurar Variables de Entorno

En la sección **"Environment Variables"**, agrega:

1. Haz clic en **"Add Environment Variable"**

2. Agrega esta variable:
   - **Key**: `DATABASE_URL`
   - **Value**: (pega el External Database URL que copiaste antes)

3. Agrega otra variable:
   - **Key**: `NODE_ENV`
   - **Value**: `production`

4. Haz clic en **"Create Web Service"**

### 3.3 Esperar el Despliegue

1. Render comenzará a construir tu backend
2. Verás los logs en tiempo real
3. Espera 3-5 minutos hasta que veas **"Your service is live"**
4. Copia la URL de tu API (algo como `https://pension-api.onrender.com`)
5. Guárdala, la necesitarás para el frontend

---

## PASO 4: Frontend en Vercel

### 4.1 Importar Proyecto

1. Ve a https://vercel.com e inicia sesión
2. Haz clic en **"Add New..."** > **"Project"**
3. Busca y selecciona tu repositorio **"pension-platform"**
4. Haz clic en **"Import"**

### 4.2 Configurar Variables de Entorno

En la sección **"Environment Variables"**:

1. Agrega esta variable:
   - **Key**: `NEXT_PUBLIC_API_URL`
   - **Value**: (la URL de tu backend en Render, por ejemplo `https://pension-api.onrender.com`)

2. Si tu backend requiere autenticación, agrega:
   - **Key**: `API_SECRET_KEY`
   - **Value**: (una clave secreta segura que tú definas)

### 4.3 Configuración de Build

Vercel detectará automáticamente Next.js:

- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

No cambies nada aquí.

### 4.4 Desplegar

1. Haz clic en **"Deploy"**
2. Espera 2-3 minutos mientras se construye
3. Verás **"Congratulations!"** cuando termine
4. Tu aplicación estará en una URL como `https://pension-platform.vercel.app`

---

## PASO 5: Conectar Frontend con Backend

Ahora necesitas actualizar el código para que el frontend use el backend de Render.

### 5.1 Actualizar las Llamadas a la API

En tu computadora, abre el proyecto y edita los archivos que hacen llamadas a la API.

Busca archivos en `app/api/` y actualiza las URLs para que apunten a tu backend en Render:

```typescript
// Antes (API local)
const response = await fetch('/api/workers');

// Después (API en Render)
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
const response = await fetch(`${API_URL}/api/workers`);
```

### 5.2 Subir los Cambios

```bash
git add .
git commit -m "Conectar frontend con backend en Render"
git push
```

Vercel automáticamente detectará los cambios y redesplegará tu aplicación.

---

## PASO 6: Verificar el Despliegue

### 6.1 Probar el Backend

1. Abre tu navegador
2. Ve a tu URL del backend: `https://pension-api.onrender.com/api/workers`
3. Deberías ver un JSON con la lista de trabajadores

### 6.2 Probar el Frontend

1. Ve a tu URL de Vercel: `https://pension-platform.vercel.app`
2. Deberías ver la pantalla de login
3. Inicia sesión con las credenciales de prueba:
   - **Email**: admin@tesjilotepec.edu.mx
   - **Contraseña**: admin123

4. Prueba las funcionalidades:
   - Ver lista de trabajadores
   - Crear un pago de pensión
   - Ver historial
   - Descargar comprobantes

---

## PASO 7: Dominio Personalizado (Opcional)

### 7.1 Para el Frontend (Vercel)

1. En tu proyecto de Vercel, ve a **"Settings"** > **"Domains"**
2. Ingresa tu dominio: `pension.tesjilotepec.edu.mx`
3. Vercel te dará las instrucciones de DNS
4. Ve a tu proveedor de DNS y agrega los registros indicados
5. Espera 24-48 horas para la propagación

### 7.2 Para el Backend (Render)

1. En tu servicio de Render, ve a **"Settings"** > **"Custom Domain"**
2. Haz clic en **"Add Custom Domain"**
3. Ingresa: `api.tesjilotepec.edu.mx`
4. Render te dará un registro CNAME
5. Agrégalo en tu proveedor de DNS

---

## Actualizar la Aplicación

### Cada vez que hagas cambios:

1. Haz los cambios en tu código local
2. Sube a GitHub:

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

3. **Render** automáticamente:
   - Detectará los cambios
   - Reconstruirá el backend
   - Lo desplegará (toma 3-5 minutos)

4. **Vercel** automáticamente:
   - Detectará los cambios
   - Reconstruirá el frontend
   - Lo desplegará (toma 2-3 minutos)

---

## Solución de Problemas

### Backend no se conecta a la base de datos

**Solución**:
1. Ve a Render > Tu servicio > **"Environment"**
2. Verifica que `DATABASE_URL` esté correcta
3. Ve a tu base de datos > **"Info"** y copia nuevamente el External Database URL
4. Actualiza la variable y haz clic en **"Manual Deploy"** > **"Deploy latest commit"**

### Frontend no se conecta al backend

**Solución**:
1. Ve a Vercel > Tu proyecto > **"Settings"** > **"Environment Variables"**
2. Verifica que `NEXT_PUBLIC_API_URL` tenga la URL correcta de tu backend
3. Haz clic en **"Deployments"** > **"Redeploy"**

### Error 500 en el backend

**Solución**:
1. Ve a Render > Tu servicio > **"Logs"**
2. Revisa los logs para encontrar el error específico
3. Los errores más comunes son:
   - Falta una variable de entorno
   - Error de sintaxis en el código
   - Tabla no existe en la base de datos

### El backend se duerme (plan Free)

En el plan Free de Render, el servicio se duerme después de 15 minutos de inactividad.

**Solución**:
- Actualiza al plan Starter ($7/mes) para mantenerlo siempre activo
- O acepta que la primera petición después de inactividad tomará 30-60 segundos

---

## Monitoreo y Mantenimiento

### Logs del Backend (Render)

1. Ve a Render > Tu servicio
2. Haz clic en **"Logs"** para ver en tiempo real
3. Puedes filtrar por errores o advertencias

### Logs del Frontend (Vercel)

1. Ve a Vercel > Tu proyecto > **"Deployments"**
2. Haz clic en cualquier despliegue
3. Haz clic en **"View Function Logs"**

### Backups de Base de Datos

1. Ve a Render > Tu base de datos > **"Backups"**
2. En el plan Starter:
   - Backups automáticos diarios
   - Puedes crear backups manuales
   - Retención de 7 días
3. Para descargar un backup:
   - Haz clic en el backup
   - Haz clic en **"Download"**

---

## Costos Mensuales

### Opción Gratuita (Desarrollo/Pruebas)
- **Render Database**: Free (90 días, luego se borra)
- **Render Web Service**: Free (se duerme después de inactividad)
- **Vercel**: Free (límites generosos)
- **Total**: $0/mes

### Opción Producción (Recomendada)
- **Render Database**: $7/mes
- **Render Web Service**: $7/mes
- **Vercel**: $0-20/mes (depende del tráfico)
- **Total**: $14-34/mes

---

## Seguridad

### IMPORTANTE: Antes de Producción

1. **Cambia las credenciales de admin**:
   - Conéctate a la base de datos
   - Ejecuta: `UPDATE users SET password_hash = 'NUEVA_CONTRASEÑA' WHERE email = 'admin@tesjilotepec.edu.mx';`

2. **Usa contraseñas seguras**:
   - Mínimo 12 caracteres
   - Mezcla de mayúsculas, minúsculas, números y símbolos

3. **NUNCA compartas**:
   - Tu DATABASE_URL
   - Tus API keys
   - Tus contraseñas

4. **Activa HTTPS**:
   - Render y Vercel lo incluyen automáticamente
   - Verifica que todas las URLs usen `https://`

---

## Resumen de URLs

Guarda estas URLs en un lugar seguro:

- **GitHub Repo**: `https://github.com/TU-USUARIO/pension-platform`
- **Render Dashboard**: `https://dashboard.render.com`
- **Base de Datos**: (Panel de Render > pension-db)
- **Backend API**: `https://pension-api.onrender.com`
- **Vercel Dashboard**: `https://vercel.com/dashboard`
- **Frontend**: `https://pension-platform.vercel.app`

---

## Soporte y Documentación

- **Next.js**: https://nextjs.org/docs
- **Vercel**: https://vercel.com/docs
- **Render**: https://render.com/docs
- **PostgreSQL**: https://www.postgresql.org/docs/

---

## Checklist Final

Antes de considerar el despliegue completo, verifica:

- [ ] Repositorio en GitHub creado y actualizado
- [ ] Base de datos PostgreSQL en Render creada
- [ ] Tablas creadas correctamente
- [ ] Backend desplegado en Render
- [ ] Variable DATABASE_URL configurada
- [ ] Backend responde correctamente a `/api/workers`
- [ ] Frontend desplegado en Vercel
- [ ] Variable NEXT_PUBLIC_API_URL configurada
- [ ] Login funciona correctamente
- [ ] Se pueden crear pagos de pensión
- [ ] Se pueden ver comprobantes
- [ ] Se puede descargar CSV
- [ ] Contraseña de admin cambiada (producción)
- [ ] Backups configurados (producción)

---

**Desarrollado para TESJILOTEPEC**
**Enero 2025**

¡Felicidades por desplegar tu aplicación! 🎉
