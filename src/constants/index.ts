// Constantes de la aplicación

export const APP_NAME = 'KickOff';
export const APP_VERSION = '1.0.0';

// Rutas públicas (sin autenticación)
export const PUBLIC_ROUTES = ['/', '/login', '/signup'];

// Rutas protegidas (requieren autenticación)
export const PROTECTED_ROUTES = ['/onboarding', '/home', '/pitch', '/schedule', '/checkout', '/success', '/bookings', '/support', '/profile'];

// Configuración de paginación
export const PAGINATION = {
  ITEMS_PER_PAGE: 10,
  DEFAULT_PAGE: 1,
};

// Configuración de horarios
export const SCHEDULE = {
  OPENING_HOUR: 8,
  CLOSING_HOUR: 22,
  TIME_SLOT_DURATION: 60, // minutos
};

// Configuración de precios
export const PRICING = {
  MIN_PRICE: 30,
  MAX_PRICE: 100,
  CURRENCY: '$',
};

// Mensajes de error
export const ERROR_MESSAGES = {
  AUTHENTICATION_REQUIRED: 'Debes iniciar sesión para continuar',
  PITCH_NOT_FOUND: 'Cancha no encontrada',
  BOOKING_FAILED: 'No se pudo crear la reserva',
  INVALID_CREDENTIALS: 'Credenciales inválidas',
  NETWORK_ERROR: 'Error de conexión',
};

// Mensajes de éxito
export const SUCCESS_MESSAGES = {
  BOOKING_CREATED: 'Reserva creada exitosamente',
  LOGOUT_SUCCESS: 'Sesión cerrada',
  PROFILE_UPDATED: 'Perfil actualizado',
};

// Estados de carga
export const LOADING_STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
};

export type LoadingState = typeof LOADING_STATES[keyof typeof LOADING_STATES];
