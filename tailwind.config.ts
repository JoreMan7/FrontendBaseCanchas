import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0D0D0D',
        surface: '#1A1A1A',
        'surface-alt': '#252525',
        'text': {
          primary: '#FFFFFF',
          secondary: '#B0B0B0',
          muted: '#777777',
        },
        primary: '#39FF14',
        secondary: '#4ECDC4',
        accent: '#39FF14',
        success: '#39FF14',
        error: '#FF6B6B',
        warning: '#FFB800',
        info: '#4ECDC4',
        'border': {
          light: '#333333',
          medium: '#444444',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      animation: {
        bounce: 'bounce 1.5s infinite',
      },
    },
  },
  plugins: [],
}

export default config
