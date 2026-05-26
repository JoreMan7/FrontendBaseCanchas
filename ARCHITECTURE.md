# Arquitectura KickOff

## Visión General

KickOff es una aplicación React moderna construida con Vite, diseñada para ser rápida, escalable y fácil de mantener. La arquitectura sigue principios de separación de responsabilidades y componentización.

## Capas de la Aplicación

### 1. Capa de Presentación (Pages)

Las páginas representan pantallas completas del flujo de usuario. Cada página:
- Maneja su propio estado local
- Consume estado global cuando es necesario
- Delega componentes reutilizables

**Páginas principales:**
- `Splash`: Pantalla de carga inicial
- `Login/Signup`: Autenticación
- `Onboarding`: Bienvenida interactiva
- `Home`: Listado de canchas
- `PitchDetail`: Información de cancha
- `Schedule`: Selección de horario
- `Checkout`: Confirmación de pago
- `Success`: Confirmación final con QR
- `Bookings`: Historial de reservas
- `Support`: Soporte y FAQs
- `Profile`: Perfil de usuario

### 2. Capa de Componentes (Components)

Componentes reutilizables y modulares:

**Componentes Base (common/):**
- `Header`: Encabezado con navegación atrás
- `BottomNav`: Barra de navegación inferior
- `Button`: Botón reutilizable con variantes

**Componentes Especializados:**
- `PitchCard`: Tarjeta de cancha con información

### 3. Capa de Estado (Store)

Zustand para estado global:
```typescript
- isAuthenticated: boolean
- userEmail: string | null
- hasCompletedOnboarding: boolean
- currentBooking: BookingDetails
- myBookings: Booking[]
- activeTab: 'home' | 'my-bookings'
```

**Interfaces principales:**
- `Pitch`: Información de cancha
- `Booking`: Reserva confirmada
- `BookingDetails`: Datos en proceso de reserva
- `TimeSlot`: Horario disponible

### 4. Capa de Tema (Theme)

Sistema de diseño centralizado:
- Colores (primario, secundario, estados)
- Tipografía
- Espaciado (tokens)
- Dark mode integrado

**Colores principales:**
- `neon`: #39FF14 (Verde brillante)
- `background`: #0D0D0D (Negro profundo)
- `surface`: #1A1A1A (Gris oscuro)
- `textPrimary`: #FFFFFF (Blanco)
- `error`, `success`, `warning`, `info`: Estados

### 5. Capa de Datos (MockData)

Datos de prueba para desarrollo:
```typescript
- pitches[]: Array de canchas
- getTimeSlots(): Horarios por fecha
- getFilterOptions(): Opciones de filtro
```

**Nota**: Reemplazar con API real cuando sea necesario.

## Flujo de Datos

```
User Interaction
      ↓
Component Handler
      ↓
Store Action
      ↓
Global State Update
      ↓
Component Re-render
```

## Enrutamiento

React Router v6 con protected routes:

```
/                          → Splash
/login                     → Login
/signup                    → Signup
/onboarding                → Onboarding (protected)
/home                      → Home (protected)
/pitch/:id                 → PitchDetail (protected)
/schedule/:id              → Schedule (protected)
/checkout                  → Checkout (protected)
/success                   → Success (protected)
/bookings                  → Bookings (protected)
/support                   → Support (protected)
/profile                   → Profile (protected)
```

## Autenticación

Sistema simple de autenticación:
1. Usuario ingresa en `/login` o `/signup`
2. `setAuthenticated(true, email)` en store
3. Token almacenado en estado global (no persistente en demo)
4. Protected routes redirigen a `/login` si no autenticado

**Para producción:**
- Implementar JWT
- Usar HttpOnly cookies
- Refresh tokens
- Persistencia en localStorage/sessionStorage

## Persistencia de Datos

### Actual (Demo):
- Estado global en memoria
- LocalStorage para onboarding flag

### Recomendado:
- Backend API REST/GraphQL
- Base de datos (PostgreSQL, MongoDB)
- Autenticación con JWT
- Caché con Redis

## Responsividad

- **Mobile-first**: Diseño comenzando en mobile
- **Breakpoints**: md (768px), lg (1024px)
- **BottomNav**: Fija en mobile
- **Grid**: 1 columna en mobile, 2+ en desktop

## Accesibilidad

- Semántica HTML correcta
- ARIA labels donde sea necesario
- Contraste de colores adecuado
- Keyboard navigation soportado

## Performance

- **Vite**: Build tool ultra-rápido
- **Code Splitting**: Por ruta
- **Lazy Loading**: De rutas
- **Tailwind**: CSS optimizado
- **Tree Shaking**: Dependencias no usadas eliminadas

## Estado de Seguridad

⚠️ **Nota**: Esta es una aplicación demo. Para producción:

- [ ] Implementar HTTPS
- [ ] Validación servidor-lado
- [ ] CSRF protection
- [ ] XSS prevention
- [ ] SQL injection prevention (si usa DB)
- [ ] Rate limiting
- [ ] Input sanitization

## Escalabilidad

Para pasar a producción:

1. **Backend API**
   - Node.js/Express o similar
   - Database (PostgreSQL recomendado)
   - Autenticación JWT

2. **Frontend**
   - State management más robusto (Redux, Jotai)
   - React Query para caché de datos
   - Error boundaries
   - Logging

3. **DevOps**
   - CI/CD (GitHub Actions)
   - Testing (Jest, Vitest)
   - Monitoring (Sentry)
   - Analytics (Mixpanel, Segment)

4. **Mobile**
   - React Native
   - Flutter alternativo

## Dependencias Principales

```json
{
  "react": "^19",
  "react-dom": "^19",
  "react-router-dom": "^6.28.0",
  "zustand": "^5.0.0",
  "qrcode.react": "^1.0.1",
  "lucide-react": "^0.564.0",
  "tailwindcss": "^4.2.0"
}
```

## Pasos Siguientes

1. Implementar backend API
2. Conectar autenticación real
3. Agregar persistencia
4. Implementar notificaciones
5. Agregar tests
6. Mejorar SEO
7. Optimizar imágenes
8. Implementar PWA

---

Última actualización: 2026-04-15
