# Arquitectura Visual de KickOff

Diagramas y explicaciones visuales de cómo funciona la arquitectura del proyecto.

---

## 📐 Arquitectura General

```
┌─────────────────────────────────────────────────────────────────┐
│                         NAVEGADOR (Frontend)                    │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                   React Router                          │  │
│  │    (maneja navegación entre las 11 páginas)             │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              ↓                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                   Pages (11 componentes)                │  │
│  │  Splash, Login, Signup, Onboarding, Home,              │  │
│  │  PitchDetail, Schedule, Checkout, Success,             │  │
│  │  Bookings, Support, Profile                            │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              ↓                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │            Componentes Reutilizables                    │  │
│  │  Header, BottomNav, Button, PitchCard                  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              ↓                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │         Estado Global (Zustand - store.ts)             │  │
│  │    Estado del usuario, bookings, pitch actual, etc.    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              ↓                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Servicios y Adapters                        │  │
│  │                                                          │  │
│  │  ┌────────────────┐      ┌──────────────────┐          │  │
│  │  │  services/     │      │  Theme (colores  │          │  │
│  │  │  mocks/        │      │  y tokens)       │          │  │
│  │  │ (datos simul.)│      └──────────────────┘          │  │
│  │  └────────────────┘                                    │  │
│  │         ↓                                               │  │
│  │  ┌────────────────┐      ┌──────────────────┐          │  │
│  │  │  services/     │      │  Constants y     │          │  │
│  │  │  adapters/     │      │  Config          │          │  │
│  │  │ (transforma    │      └──────────────────┘          │  │
│  │  │  datos)        │                                     │  │
│  │  └────────────────┘                                    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              ↓                                   │
│           ┌─────────────────────────────────────┐              │
│           │  Backend (Futuro - API Real)       │              │
│           │  GET /api/pitches                  │              │
│           │  POST /api/bookings                │              │
│           │  POST /api/auth/login              │              │
│           └─────────────────────────────────────┘              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flujo de Datos

### 1️⃣ Inicio de Sesión

```
Usuario
    ↓
Login Page (form)
    ↓
store.login(email, password)  ← Zustand State
    ↓
    ├─→ Hoy: Simula login exitoso
    └─→ Mañana: API /auth/login
    ↓
isAuthenticated = true
    ↓
Redirige a Home
```

---

### 2️⃣ Búsqueda de Canchas

```
Usuario escribe en buscador
    ↓
Home.tsx state → searchQuery
    ↓
Efecto: useEffect(() => { loadPitches() })
    ↓
PitchAdapter.getAllPitches()
    ↓
    ├─→ Hoy: import pitches de mocks/pitches.ts
    └─→ Mañana: fetch('api/pitches')
    ↓
setPitches(data)  ← React state
    ↓
Render: Mostrar canchas filtradas
    ↓
Usuario ve lista de canchas
```

---

### 3️⃣ Seleccionar Cancha → Reservar

```
Usuario hace click en cancha
    ↓
PitchCard onClick → navigate(`/pitch/${id}`)
    ↓
PitchDetail.tsx carga
    ↓
useEffect: PitchAdapter.getPitchById(id)
    ↓
    ├─→ Hoy: Buscar en mocks
    └─→ Mañana: fetch(`/api/pitches/${id}`)
    ↓
setPitch(data)
    ↓
Mostrar detalles (imagen, amenidades, reseñas)
    ↓
Usuario click "Reservar"
    ↓
setCurrentBooking({ pitchId, name, price })
    ↓
navigate(`/schedule/${id}`)
```

---

### 4️⃣ Seleccionar Horario

```
Schedule.tsx carga
    ↓
Usuario selecciona fecha en calendario
    ↓
setSelectedDate(date)
    ↓
getTimeSlots(date)  ← Service
    ↓
    ├─→ Hoy: Genera 8-22 con random disponibilidad
    └─→ Mañana: fetch(`/api/pitches/${id}/slots?date=${date}`)
    ↓
Mostrar horarios disponibles
    ↓
Usuario selecciona hora
    ↓
setSelectedTime(time)
    ↓
Click "Siguiente"
    ↓
navigate('/checkout')
```

---

### 5️⃣ Confirmación y Pago

```
Checkout.tsx carga
    ↓
Mostrar resumen:
  - Cancha seleccionada
  - Fecha y hora
  - Precio total
  - Opciones de pago
    ↓
Usuario selecciona método de pago
    ↓
Click "Confirmar y Pagar"
    ↓
    ├─→ Hoy: Simula pago
    └─→ Mañana: Integración Stripe
    ↓
POST /api/bookings (crear reserva)
    ↓
Booking exitoso
    ↓
navigate('/success')
```

---

### 6️⃣ Confirmación Exitosa

```
Success.tsx carga
    ↓
Mostrar:
  - Mensaje "Tu reserva está lista"
  - Detalles de la reserva
  - Código QR dinámico
    ↓
Usuario guarda/comparte QR
    ↓
Click "Ver Mis Reservas"
    ↓
navigate('/bookings')
```

---

## 🏗️ Estructura de Carpetas Detallada

```
src/
│
├── 📄 App.tsx
│   └─ Componente raíz con React Router
│   └─ Define todas las rutas
│   └─ Protege rutas con autenticación
│
├── 📄 main.tsx
│   └─ Punto de entrada de React
│
├── 📄 index.css
│   └─ Estilos globales
│
├── 📄 theme.ts
│   └─ Paleta de colores centralizada
│   └─ Tokens de diseño
│   └─ UN LUGAR para cambiar colores
│
├── 📄 store.ts
│   └─ Estado global (Zustand)
│   └─ User state, bookings, selecciones
│
├── 📁 pages/ (11 páginas)
│   ├── Splash.tsx       - Carga inicial
│   ├── Login.tsx        - Inicio de sesión
│   ├── Signup.tsx       - Registro
│   ├── Onboarding.tsx   - Tutorial
│   ├── Home.tsx         - Listado canchas
│   ├── PitchDetail.tsx  - Detalle cancha
│   ├── Schedule.tsx     - Seleccionar hora
│   ├── Checkout.tsx     - Confirmación
│   ├── Success.tsx      - Éxito + QR
│   ├── Bookings.tsx     - Mis reservas
│   ├── Support.tsx      - Contacto
│   └── Profile.tsx      - Perfil usuario
│
├── 📁 components/
│   ├── 📁 common/
│   │   ├── Header.tsx      - Barra superior
│   │   ├── BottomNav.tsx   - Navegación inferior
│   │   └── Button.tsx      - Botón reutilizable
│   │
│   └── PitchCard.tsx        - Tarjeta de cancha
│
├── 📁 services/
│   ├── 📁 mocks/            - Datos de prueba
│   │   ├── pitches.ts       - 6 canchas de ejemplo
│   │   ├── timeSlots.ts     - Horarios 8-22
│   │   ├── filters.ts       - Opciones de filtro
│   │   └── index.ts         - Exporta todo
│   │
│   ├── 📁 adapters/         - Transformadores de datos
│   │   ├── pitchAdapter.ts  - Lógica: mock → UI
│   │   └── index.ts
│   │
│   └── index.ts             - Exporta servicios
│
├── 📁 config/               - Configuraciones
│   └── routes.ts            - Rutas centralizadas
│
└── 📁 constants/            - Constantes globales
    └── index.ts             - APP_NAME, ERROR_MESSAGES, etc.
```

---

## 🔌 Cómo Cambiar de Mock a API Real

### Paso 1: Modificar Adapter

**Archivo:** `src/services/adapters/pitchAdapter.ts`

```typescript
// HOY (Mock)
static async getAllPitches(): Promise<Pitch[]> {
  const { pitchesData } = await import('../mocks/pitches');
  return pitchesData;
}

// MAÑANA (API Real)
static async getAllPitches(): Promise<Pitch[]> {
  const response = await fetch('/api/pitches');
  return response.json();
}
```

**IMPORTANTE:** Los componentes **NO cambian**. Solo cambias el adapter.

---

### Paso 2: Actualizar Store para Auth Real

**Archivo:** `src/store.ts`

```typescript
// HOY
login: (email, password) => {
  // Simula login
  set({ isAuthenticated: true, user: { email } });
}

// MAÑANA
login: async (email, password) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  const user = await response.json();
  set({ isAuthenticated: true, user });
}
```

---

## 📊 Estados de Carga

```
Page Load
    ↓
setLoading(true)  ← Mostrar spinner
    ↓
await PitchAdapter.getAllPitches()
    ↓
    ├─→ Éxito: setPitches(data), setError(null)
    └─→ Error: setPitches([]), setError("Mensaje")
    ↓
setLoading(false)  ← Quitar spinner
    ↓
Render: Mostrar datos, error, o vacío
```

---

## 🎨 Tema y Colores

```
src/theme.ts
    ↓
export const theme = {
  background: '#0D0D0D',      // Negro profundo
  surface: '#1A1A1A',         // Gris oscuro
  neon: '#39FF14',            // Verde neón
  textPrimary: '#FFFFFF',     // Blanco
  textSecondary: '#B0B0B0',   // Gris claro
  // ... más colores
}
    ↓
Usado en TODOS los componentes
    ↓
Style={{ backgroundColor: theme.background }}
    ↓
UN CAMBIO = CAMBIO GLOBAL
```

---

## 🛡️ Rutas Protegidas

```
App.tsx
    ↓
const { isAuthenticated } = useAppStore()
    ↓
Route path="/home"
    ↓
    ├─→ isAuthenticated === true
    │   └─→ Muestra <Home />
    │
    └─→ isAuthenticated === false
        └─→ Redirige a <Navigate to="/login" />
```

---

## 📱 Flujo de Navegación Completo

```
                           START
                             ↓
                        [SPLASH] (2s)
                             ↓
                    ¿isAuthenticated?
                       ↙          ↘
                     NO            SI
                     ↓              ↓
                  [LOGIN]      ¿onboardingDone?
                     ↓            ↙      ↘
                     ↓         NO        SI
                     ↓         ↓          ↓
                     ↓    [ONBOARDING]  [HOME]
                     ↓        ↓          ↓
                     ↓       (next)     (busca)
                     ↓        ↓          ↓
                     └────────→[HOME]←──┘
                              ↓
                         (click cancha)
                              ↓
                       [PITCH_DETAIL]
                              ↓
                          (Reservar)
                              ↓
                        [SCHEDULE]
                              ↓
                         (Fecha/Hora)
                              ↓
                        [CHECKOUT]
                              ↓
                        (Confirmar)
                              ↓
                          [SUCCESS]
                              ↓
                  (QR + Confirmación)
                              ↓
              ┌─────────────────┴──────────────┐
              ↓                                ↓
        (Ver Reservas)               (Volver a Home)
              ↓                                ↓
        [BOOKINGS]                       [HOME]
              ↓                                ↓
         (Historial)                    (Continuar...)
```

---

## 🔐 Autenticación

```
Hoy (Mock)
┌────────────────────┐
│ Login Form         │
│ Email, Password    │
└────────┬───────────┘
         ↓
    ¿Datos válidos?
         ↓
    setIsAuthenticated(true)
         ↓
    Guarda en Zustand
    (se pierde en refresh)


Mañana (Real - JWT)
┌────────────────────┐
│ Login Form         │
│ Email, Password    │
└────────┬───────────┘
         ↓
    POST /api/auth/login
         ↓
    Retorna: { user, token }
         ↓
    Guarda token en localStorage
    setIsAuthenticated(true)
         ↓
    Próximas requests:
    fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
```

---

## 📈 Flujo de Mejoras

```
Versión 1.0 (Original)
├── React 19 + Vite
├── 11 Páginas
├── Zustand State
└── Mocks en 1 archivo

    ↓
    MEJORAS APLICADAS
    ↓

Versión 1.0.1 (Mejorada)
├── React 19 + Vite ✅
├── 11 Páginas ✅
├── Zustand State ✅
├── Mocks organizados en carpeta ✅
├── Adapters para API ✅
├── Constants centralizadas ✅
├── Config routes ✅
├── Loading/Error states ✅
├── README completo en español ✅
└── Listo para conectar backend ✅
```

---

## 🎯 Conclusión

La arquitectura está **optimizada para:**

1. **Mantenibilidad** - Código limpio y organizado
2. **Escalabilidad** - Fácil añadir features
3. **Transición a Backend** - Solo cambiar adapters
4. **Reusabilidad** - Componentes y servicios reutilizables
5. **Performance** - Vite + React optimizado

**Estado:** Listo para producción 🚀
