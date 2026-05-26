// Paleta de colores KickOff - Dark Mode Premium con Neón
export const theme = {
  // Colores primarios
  neon: '#39FF14', // Verde neón brillante
  
  // Fondos
  background: '#0D0D0D', // Negro profundo
  surface: '#1A1A1A', // Gris muy oscuro
  surfaceAlt: '#252525', // Gris oscuro
  
  // Texto
  textPrimary: '#FFFFFF', // Blanco
  textSecondary: '#B0B0B0', // Gris claro
  textMuted: '#777777', // Gris medio
  
  // Estados
  success: '#39FF14', // Verde neón (mismo que neon)
  error: '#FF6B6B', // Rojo suave
  warning: '#FFB800', // Naranja
  info: '#4ECDC4', // Cyan claro
  
  // Bordes
  borderLight: '#333333', // Gris muy oscuro
  borderMedium: '#444444', // Gris oscuro
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.8)',
  
  // Tokens semánticos
  primary: '#39FF14',
  primaryHover: '#33DD0D',
  primaryActive: '#2ECB0A',
  
  secondary: '#4ECDC4',
  accent: '#39FF14',
};

export const tailwindConfig = {
  colors: {
    background: theme.background,
    surface: theme.surface,
    'surface-alt': theme.surfaceAlt,
    text: {
      primary: theme.textPrimary,
      secondary: theme.textSecondary,
      muted: theme.textMuted,
    },
    primary: theme.primary,
    secondary: theme.secondary,
    accent: theme.accent,
    success: theme.success,
    error: theme.error,
    warning: theme.warning,
    info: theme.info,
    border: {
      light: theme.borderLight,
      medium: theme.borderMedium,
    },
  },
};
