/**
 * Configuración centralizada de rutas
 * Mejora la mantenibilidad y consistencia de las URLs
 */

export const ROUTES = {
  // Rutas públicas
  ROOT: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',

  // Rutas protegidas - Flujo principal
  ONBOARDING: '/onboarding',
  HOME: '/home',

  // Rutas de reserva (booking)
  PITCH_DETAIL: '/pitch/:id',
  PITCH_DETAIL_PATH: (id: string) => `/pitch/${id}`,
  
  SCHEDULE: '/schedule/:id',
  SCHEDULE_PATH: (id: string) => `/schedule/${id}`,
  
  CHECKOUT: '/checkout',
  SUCCESS: '/success',

  // Rutas auxiliares
  BOOKINGS: '/bookings',
  SUPPORT: '/support',
  PROFILE: '/profile',

  // Fallback
  NOT_FOUND: '*',
};

/**
 * Información de rutas para breadcrumbs y navegación
 */
export const ROUTE_INFO = {
  [ROUTES.HOME]: { label: 'Inicio', icon: 'home' },
  [ROUTES.BOOKINGS]: { label: 'Mis Reservas', icon: 'calendar' },
  [ROUTES.SUPPORT]: { label: 'Soporte', icon: 'help' },
  [ROUTES.PROFILE]: { label: 'Perfil', icon: 'user' },
} as const;
