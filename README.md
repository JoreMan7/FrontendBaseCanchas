# KickOff - Aplicación de Reserva de Canchas Deportivas

Una aplicación moderna y completamente funcional para reservar canchas deportivas de manera rápida y sencilla. Construida con las tecnologías más modernas de React.

## 📋 Tabla de Contenidos

- [Descripción General](#descripción-general)
- [Objetivo del Proyecto](#objetivo-del-proyecto)
- [Características Principales](#características-principales)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Flujo Principal de la Aplicación](#flujo-principal-de-la-aplicación)
- [Cómo Funciona Internamente](#cómo-funciona-internamente)
- [Guía de Instalación](#guía-de-instalación)
- [Cómo Ejecutar el Proyecto](#cómo-ejecutar-el-proyecto)
- [Explicación de Componentes Clave](#explicación-de-componentes-clave)
- [Integración Futura con Backend](#integración-futura-con-backend)
- [Buenas Prácticas Implementadas](#buenas-prácticas-implementadas)
- [Estructura de Carpetas Explicada](#estructura-de-carpetas-explicada)

---

## 📱 Descripción General

### ¿Qué es KickOff?

KickOff es una aplicación web que permite a los usuarios buscar, explorar y reservar canchas deportivas de manera intuitiva y rápida. La plataforma resuelve el problema común de las personas que quieren jugar deportes pero no tienen un lugar fácil de encontrar y reservar.

### ¿Qué Problema Resuelve?

Antes de KickOff, los usuarios tenían que:
- Buscar canchas manualmente a través de múltiples fuentes
- Llamar por teléfono para consultar disponibilidad
- No tener confirmación inmediata de su reserva
- Perder tiempo en trámites innecesarios

Con KickOff, todo es **rápido, visual y en línea**.

---

## 🎯 Objetivo del Proyecto

El objetivo principal es proporcionar una solución moderna, escalable y fácil de usar para:
1. Conectar jugadores con instalaciones deportivas
2. Facilitar el proceso de reserva (de minutos)
3. Proporcionar confirmación inmediata con código QR
4. Mantener un historial de reservas
5. Ofrecer una experiencia visual atractiva con diseño premium

---

## ✨ Características Principales

### Para Usuarios

- ✅ **Registro e Inicio de Sesión** - Autenticación simple y segura
- ✅ **Exploración de Canchas** - Búsqueda en tiempo real con filtros avanzados
- ✅ **Detalles de Cancha** - Información completa con amenidades y reseñas
- ✅ **Selección de Horarios** - Calendario interactivo con disponibilidad
- ✅ **Checkout Simplificado** - Confirmación de reserva en menos de 30 segundos
- ✅ **Código QR Dinámico** - Comprobante visual para presentar en la cancha
- ✅ **Historial de Reservas** - Separado en activas y completadas
- ✅ **Perfil de Usuario** - Gestión de datos personales
- ✅ **Soporte** - Canal de ayuda y contacto

### Técnicas

- ✅ **Dark Mode Premium** - Interfaz neón moderna
- ✅ **Responsive Design** - Funciona en desktop, tablet y móvil
- ✅ **Estado Global Centralizado** - Zustand para manejo de estado
- ✅ **Rutas Protegidas** - Autenticación integrada
- ✅ **Separación de Preocupaciones** - Servicios, mocks y adapters
- ✅ **Código Limpio y Escalable** - Pronto para conectar un backend real

---

## 🛠️ Tecnologías Utilizadas

### Frontend Core
- **React 19** - Framework moderno con últimas características
- **TypeScript** - Tipado estático para mayor seguridad
- **Vite** - Bundler rápido y moderno
- **React Router v6** - Enrutamiento completo

### Estado y Datos
- **Zustand** - State management minimalista
- **Mock Data** - Datos de prueba organizados en servicios

### UI y Estilos
- **Tailwind CSS** - Estilos utilitarios responsive
- **Lucide React** - Iconos de alta calidad
- **qrcode.react** - Generación de códigos QR

### Calidad de Código
- **TypeScript** - Seguridad de tipos
- **ESLint** - Linting (configurado)
- **Vite DevServer** - HMR (Hot Module Replacement)

---

## 📂 Estructura del Proyecto

```
kickoff/
├── src/
│   ├── pages/              # Páginas principales (11 páginas)
│   │   ├── Splash.tsx
│   │   ├── Login.tsx
│   │   ├── Signup.tsx
│   │   ├── Onboarding.tsx
│   │   ├── Home.tsx
│   │   ├── PitchDetail.tsx
│   │   ├── Schedule.tsx
│   │   ├── Checkout.tsx
│   │   ├── Success.tsx
│   │   ├── Bookings.tsx
│   │   ├── Support.tsx
│   │   └── Profile.tsx
│   │
│   ├── components/         # Componentes reutilizables
│   │   ├── common/         # Componentes base
│   │   │   ├── Header.tsx
│   │   │   ├── BottomNav.tsx
│   │   │   └── Button.tsx
│   │   └── PitchCard.tsx   # Tarjeta de cancha
│   │
│   ├── services/           # Lógica de datos
│   │   ├── mocks/          # Datos de prueba
│   │   │   ├── pitches.ts
│   │   │   ├── timeSlots.ts
│   │   │   └── filters.ts
│   │   ├── adapters/       # Adaptadores (futura API)
│   │   │   └── pitchAdapter.ts
│   │   └── index.ts
│   │
│   ├── store.ts            # Estado global (Zustand)
│   ├── theme.ts            # Colores y tokens de diseño
│   ├── constants/          # Constantes centralizadas
│   ├── config/             # Configuraciones
│   │   └── routes.ts       # Rutas centralizadas
│   ├── App.tsx             # Componente raíz
│   ├── main.tsx            # Punto de entrada
│   └── index.css           # Estilos globales
│
├── components/ui/          # Componentes shadcn/ui (heredados)
├── hooks/                  # Hooks personalizados
├── vite.config.ts          # Configuración Vite
├── tailwind.config.ts      # Configuración Tailwind
├── postcss.config.cjs      # PostCSS config
├── tsconfig.json           # TypeScript config
├── index.html              # HTML de entrada
├── package.json            # Dependencias
└── README.md               # Este archivo
```

---

## 🔄 Flujo Principal de la Aplicación

El usuario sigue este flujo paso a paso:

```
Splash (2s)
    ↓
¿Autenticado? NO → Login
    ↓ SI
¿Primer acceso? → Onboarding (3 slides)
    ↓
Home (Búsqueda y Filtros)
    ↓
Pitch Detail (Detalles de la cancha)
    ↓
Schedule (Seleccionar fecha/hora)
    ↓
Checkout (Confirmación de pago)
    ↓
Success (Código QR + Confirmación)
    ↓
Bookings (Historial de reservas)
```

### Desglose por Pantalla

1. **Splash** - Pantalla de carga con logo, redirige según autenticación
2. **Login** - Formulario de inicio de sesión
3. **Signup** - Registro de nuevo usuario
4. **Onboarding** - Tutorial interactivo (3 slides con "Siguiente")
5. **Home** - Listado de canchas con búsqueda en tiempo real y filtros
6. **PitchDetail** - Información completa de la cancha (descripción, amenidades, reseñas)
7. **Schedule** - Calendario con horarios disponibles
8. **Checkout** - Resumen de la reserva y opciones de pago
9. **Success** - Confirmación con código QR dinámico
10. **Bookings** - Historial (activas e históricas)
11. **Support/Profile** - Páginas auxiliares

---

## 🔧 Cómo Funciona Internamente

### 1. Estado Global (Zustand - `src/store.ts`)

El estado de la aplicación se centraliza en Zustand. Principales atributos:

```typescript
- isAuthenticated: boolean          // ¿Usuario logueado?
- user: User | null                 // Datos del usuario
- selectedPitch: Pitch | null       // Cancha seleccionada
- selectedDate: Date | null         // Fecha elegida
- selectedTime: string | null       // Hora elegida
- bookings: Booking[]               // Reservas del usuario
- hasCompletedOnboarding: boolean   // ¿Completó tutorial?
```

### 2. Mocks (Datos de Prueba - `src/services/mocks/`)

Los mocks están organizados por tipo:
- **pitches.ts** - 6 canchas de ejemplo con datos realistas
- **timeSlots.ts** - Horarios disponibles (8:00 a 22:00)
- **filters.ts** - Opciones de filtros (tipo, precio, amenidades)

### 3. Adapters (Preparación de Datos - `src/services/adapters/`)

Los adapters actúan como intermediarios entre datos y UI:
- Transforman datos del backend
- Actualmente usan mocks
- Fáciles de reemplazar con llamadas a API reales

**Ejemplo:**
```typescript
// Hoy: retorna datos mock
PitchAdapter.getAllPitches()

// Mañana: puede llamar a backend
const response = await fetch('/api/pitches');
```

### 4. Componentes (UI - `src/components/`)

- **Pages** (11 páginas) - Representan pantallas completas
- **Components** (reusables) - Header, BottomNav, Button, PitchCard
- **Todos usan el theme centralizado**

### 5. Navegación (React Router)

- 11 rutas públicas y protegidas
- Rutas protegidas redirigen a login si no hay autenticación
- URLs semánticas y fáciles de cambiar (ver `config/routes.ts`)

### 6. Tema (Design Tokens - `src/theme.ts`)

```typescript
- background: '#0D0D0D'    // Negro profundo
- neon: '#39FF14'         // Verde neón brillante
- textPrimary: '#FFFFFF'  // Blanco
- surface: '#1A1A1A'      // Gris oscuro
// ... más colores
```

Todos los colores se derivan de estos tokens, permitiendo cambiar el tema en un único lugar.

---

## 🚀 Guía de Instalación

### Requisitos Previos

- **Node.js** 18+ (descargar desde [nodejs.org](https://nodejs.org))
- **pnpm** (gestor de paquetes moderno, recomendado)

### Pasos

1. **Clonar o descargar el proyecto**
   ```bash
   git clone <url-del-repo>
   cd kickoff
   ```

2. **Instalar dependencias**
   ```bash
   pnpm install
   # O si usas npm
   npm install
   ```

3. **Verificar que está todo correcto**
   ```bash
   pnpm run build  # Compilar TypeScript y Vite
   ```

---

## 💻 Cómo Ejecutar el Proyecto

### Modo Desarrollo (Recomendado)

```bash
pnpm run dev
```

La aplicación se abrirá en `http://localhost:5173` (o similar).

**Características en desarrollo:**
- Hot Module Replacement (HMR) - Los cambios se ven al instante
- Source maps - Depuración más fácil
- Servidor de desarrollo rápido con Vite

### Modo Producción

```bash
# Compilar
pnpm run build

# Ver resultado final
pnpm run preview
```

### Credenciales de Prueba

Para probar la aplicación, usa:
- **Email:** `usuario@example.com`
- **Contraseña:** `cualquier_contraseña`

Nota: La autenticación es simulada. En producción, reemplazar con un backend real.

---

## 🧩 Explicación de Componentes Clave

### Header (`src/components/common/Header.tsx`)

Barra superior con:
- Botón de atrás (navegación)
- Título dinámico
- Botón de menú (para filtros, etc.)

```typescript
<Header 
  title="Home" 
  onBack={() => navigate(-1)}
  onMenuClick={() => toggleFilters()}
/>
```

### BottomNav (`src/components/common/BottomNav.tsx`)

Navegación inferior con 5 tabs:
- Home
- Reservas
- Soporte
- Perfil
- Más

```typescript
<BottomNav />  // Se muestra automáticamente en páginas protegidas
```

### PitchCard (`src/components/PitchCard.tsx`)

Tarjeta de cancha mostrando:
- Imagen
- Nombre y ubicación
- Rating y reviews
- Precio
- Tipo de cancha

```typescript
<PitchCard 
  pitch={pitch}
  onClick={() => navigate(`/pitch/${pitch.id}`)}
/>
```

### Button (`src/components/common/Button.tsx`)

Botón customizable con variantes:
```typescript
<Button variant="primary" size="lg">
  Reservar Ahora
</Button>
```

---

## 🔌 Integración Futura con Backend

### Paso 1: Preparar Endpoints

El backend debe exponer estos endpoints:

```
GET  /api/pitches              # Listar canchas
GET  /api/pitches/:id          # Detalle de cancha
GET  /api/pitches/:id/slots    # Horarios disponibles
POST /api/bookings             # Crear reserva
GET  /api/bookings             # Mis reservas
POST /api/auth/login           # Iniciar sesión
POST /api/auth/signup          # Registrar usuario
```

### Paso 2: Actualizar Adapters

Reemplazar lógica en `src/services/adapters/pitchAdapter.ts`:

```typescript
// De esto (mock):
const { pitchesData } = await import('../mocks/pitches');
return pitchesData;

// A esto (API real):
const response = await fetch('/api/pitches');
return response.json();
```

### Paso 3: Actualizar Store

Conexión con backend para autenticación en `src/store.ts`:

```typescript
login: async (email, password) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  const user = await response.json();
  set({ isAuthenticated: true, user });
}
```

### Paso 4: Variables de Entorno

Crear `.env.local`:
```
VITE_API_BASE_URL=http://localhost:3000
VITE_API_TIMEOUT=10000
```

Luego usarlas en adapters:
```typescript
const baseURL = import.meta.env.VITE_API_BASE_URL;
```

---

## ✅ Buenas Prácticas Implementadas

### 1. Organización de Código

- **Separación por responsabilidad** - Pages, components, services, store
- **Mocks aislados** - Fácil cambiar a API real
- **Constantes centralizadas** - No valores hardcodeados

### 2. Seguridad

- **Rutas protegidas** - Login requerido para ciertas páginas
- **TypeScript** - Tipos seguros en toda la aplicación
- **Validación de entrada** - (Preparado para Zod)

### 3. Rendimiento

- **Code splitting** - React Router carga pages dinámicamente
- **Vite** - Bundler ultra-rápido
- **No render innecesarios** - Zustand optimiza actualizaciones

### 4. Experiencia de Usuario

- **Loading states** - Spinners mientras se cargan datos
- **Error handling** - Mensajes claros de error
- **Estados vacíos** - Feedback cuando no hay datos
- **Confirmación visual** - Código QR, success screens

### 5. Escalabilidad

- **Arquitectura modular** - Fácil añadir nuevas pages
- **Adapters preparados** - Transición a backend sin cambiar componentes
- **Tokens de diseño** - Un cambio de tema = cambio global

### 6. Mantenibilidad

- **Nombres descriptivos** - Variables y funciones claras
- **Comentarios útiles** - Explicaciones donde importa
- **DRY (Don't Repeat Yourself)** - Componentes y lógica reutilizables
- **Consistencia** - Patrones iguales en toda la app

---

## 📁 Estructura de Carpetas Explicada

### `/src/pages`

Cada archivo aquí representa una **pantalla completa**. Contienen:
- Lógica de negocio
- Llamadas a servicios (adapters)
- Componentes internos
- Estilos inline con theme

### `/src/components`

Componentes **reutilizables** más pequeños:
- `Header` - Se usa en múltiples pages
- `Button` - Botón genérico con variantes
- `BottomNav` - Navegación compartida

### `/src/services`

**Capa de datos** que abstrae de dónde vienen los datos:

```
services/
├── mocks/          # Datos de prueba (JSON-like)
├── adapters/       # Transformadores (mock → API)
└── index.ts        # Exporta todo
```

### `/src/config`

Configuraciones globales:
- Rutas centralizadas
- Constantes
- Valores por defecto

### `/src/theme.ts`

**Paleta de colores única**. Si cambias aquí, cambia todo.

### `/src/store.ts`

**Estado global** con Zustand. Toda la información del usuario vive aquí.

---

## 🎓 Cómo Continuar Este Proyecto

### Para Añadir Una Nueva Pantalla

1. Crear archivo en `/src/pages/NuevaPage.tsx`
2. Añadir ruta en `src/App.tsx`
3. Añadir navegación en componentes (Header, BottomNav)
4. Usar `store.ts` para estado y `services` para datos

### Para Cambiar Colores

1. Editar `src/theme.ts`
2. Cambiar valores de `background`, `neon`, etc.
3. Todos los componentes se actualizan automáticamente

### Para Conectar Backend

1. Reemplazar funciones mock en `/services/adapters`
2. Actualizar endpoints en `store.ts`
3. Cambiar variables de entorno

### Para Añadir Validación

1. Importar `zod` (ya instalado)
2. Crear schemas en `/src/schemas`
3. Usarlos en pages y forms

---

## 📞 Soporte y Contacto

Para preguntas o cambios, revisar:
- `ARCHITECTURE.md` - Detalles técnicos profundos
- `DEPLOY.md` - Cómo desplegar a producción
- Código comentado en componentes clave

---

## 📄 Licencia

Este proyecto es de uso educativo y comercial. Siéntete libre de modificarlo según necesites.

---

**Última actualización:** Abril 2024  
**Versión:** 1.0.0  
**Maintainers:** KickOff Team
