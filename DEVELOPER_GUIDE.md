# Guía para Desarrolladores - KickOff

Instrucciones detalladas para trabajar con el proyecto KickOff.

## 🚀 Inicio Rápido

```bash
# 1. Clonar o descargar
git clone <url>
cd kickoff

# 2. Instalar dependencias
pnpm install

# 3. Ejecutar en desarrollo
pnpm run dev

# 4. Abrir en navegador
# http://localhost:5173
```

**Credenciales de prueba:**
- Email: `usuario@example.com`
- Contraseña: `cualquier_contraseña`

---

## 📚 Documentación Disponible

| Documento | Contenido |
|-----------|-----------|
| `README.md` | Guía general, instalación, cómo funciona |
| `ARCHITECTURE_VISUAL.md` | Diagramas y flujos de datos |
| `IMPROVEMENTS.md` | Cambios realizados en v1.0.1 |
| `DEVELOPER_GUIDE.md` | Este archivo - tu guía |

---

## 🏗️ Estructura del Proyecto

### Carpetas Principales

```
src/
├── pages/          # 11 pantallas de la app
├── components/     # Componentes reutilizables
├── services/       # Lógica de datos (mocks + adapters)
├── config/         # Configuraciones (rutas, constantes)
├── store.ts        # Estado global (Zustand)
├── theme.ts        # Colores y estilos
└── App.tsx         # Routing principal
```

### Archivo de Configuración a Recordar

```
vite.config.ts     # Configuración de build
tailwind.config.ts # Configuración de estilos
tsconfig.json      # TypeScript
```

---

## 🔧 Tareas Comunes

### ✏️ Cambiar Color de la App

**Archivo:** `src/theme.ts`

```typescript
export const theme = {
  background: '#0D0D0D',      // Cambiar aquí
  neon: '#39FF14',            // Cambiar aquí
  // ... otros colores
};
```

**Efecto:** Toda la app se actualiza automáticamente ✨

---

### ➕ Añadir Una Nueva Página

**Paso 1:** Crear archivo en `/src/pages/MiPagina.tsx`

```typescript
import React from 'react';
import { Header } from '../components/common/Header';
import { BottomNav } from '../components/common/BottomNav';
import { theme } from '../theme';

export const MiPagina: React.FC = () => {
  return (
    <div style={{ backgroundColor: theme.background, minHeight: '100vh' }}>
      <Header title="Mi Página" showBack={true} />
      
      {/* Tu contenido aquí */}
      
      <BottomNav />
    </div>
  );
};
```

**Paso 2:** Añadir ruta en `src/App.tsx`

```typescript
import { MiPagina } from './pages/MiPagina';

// En el <Routes>
<Route path="/mi-pagina" element={isAuthenticated ? <MiPagina /> : <Navigate to="/login" replace />} />
```

**Paso 3:** Actualizar navegación (Header o BottomNav si es necesario)

---

### 🎨 Crear Un Nuevo Componente Reutilizable

**Archivo:** `src/components/common/MiComponente.tsx`

```typescript
import React from 'react';
import { theme } from '../../theme';

interface MiComponenteProps {
  title: string;
  onClick?: () => void;
}

export const MiComponente: React.FC<MiComponenteProps> = ({ title, onClick }) => {
  return (
    <div
      style={{
        backgroundColor: theme.surface,
        color: theme.textPrimary,
        cursor: 'pointer',
      }}
      onClick={onClick}
    >
      {title}
    </div>
  );
};
```

**Usar en una página:**

```typescript
import { MiComponente } from '../components/common/MiComponente';

<MiComponente title="Hola" onClick={() => console.log('Clickeado')} />
```

---

### 📡 Añadir Un Nuevo Servicio

**Archivo:** `src/services/adapters/miAdapter.ts`

```typescript
import { MiEntidad } from '../../store';

export class MiAdapter {
  /**
   * Obtiene todas las entidades
   * Hoy: Mock
   * Mañana: API real
   */
  static async getAll(): Promise<MiEntidad[]> {
    // TODO: Reemplazar con fetch
    // const response = await fetch('/api/mi-entidad');
    // return response.json();
    
    const { miosDatos } = await import('../mocks/misDatos');
    return miosDatos;
  }

  static async getById(id: string): Promise<MiEntidad | null> {
    // TODO: Implementar
    return null;
  }
}
```

**Exportar en `src/services/index.ts`:**

```typescript
export { MiAdapter } from './adapters/miAdapter';
```

**Usar en una página:**

```typescript
import { MiAdapter } from '../services';

useEffect(() => {
  MiAdapter.getAll().then(data => {
    // usar datos
  });
}, []);
```

---

### 🔐 Usar Estado Global (Zustand)

**Leer estado:**

```typescript
import { useAppStore } from '../store';

const { isAuthenticated, user } = useAppStore();
```

**Actualizar estado:**

```typescript
const { setUser } = useAppStore();

setUser({
  id: '123',
  email: 'user@example.com',
  name: 'Juan'
});
```

**Ver store completo:** `src/store.ts`

---

### 🛣️ Cambiar Una Ruta

**Archivo:** `src/config/routes.ts`

```typescript
export const ROUTES = {
  HOME: '/home',              // Cambiar aquí si necesitas
  PITCH_DETAIL: '/pitch/:id', // Cambiar aquí
  // ...
};
```

**Usar en componentes:**

```typescript
import { ROUTES } from '../config/routes';

navigate(ROUTES.HOME);
navigate(ROUTES.PITCH_DETAIL_PATH('123'));
```

---

### 📝 Añadir Una Constante

**Archivo:** `src/constants/index.ts`

```typescript
export const MI_CONSTANTE = 'valor';
export const TIMEOUT = 5000; // ms
```

**Usar en cualquier lado:**

```typescript
import { MI_CONSTANTE, TIMEOUT } from '../constants';

console.log(MI_CONSTANTE);
```

---

## 🔌 Conectar Backend Real

### Paso 1: Preparar Variables de Entorno

**Archivo:** `.env.local`

```
VITE_API_BASE_URL=http://localhost:3000
VITE_API_TIMEOUT=10000
```

**Usar en código:**

```typescript
const baseUrl = import.meta.env.VITE_API_BASE_URL;
```

---

### Paso 2: Actualizar Adapter

**Archivo:** `src/services/adapters/pitchAdapter.ts`

```typescript
// CAMBIAR ESTO:
static async getAllPitches(): Promise<Pitch[]> {
  const { pitchesData } = await import('../mocks/pitches');
  return pitchesData;
}

// POR ESTO:
static async getAllPitches(): Promise<Pitch[]> {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const response = await fetch(`${baseUrl}/api/pitches`);
  if (!response.ok) throw new Error('Error fetching pitches');
  return response.json();
}
```

---

### Paso 3: Implementar Autenticación Real

**Archivo:** `src/store.ts`

```typescript
// ACTUAL (mock):
login: (email: string, password: string) => {
  set({
    isAuthenticated: true,
    user: { email },
  });
}

// CAMBIAR A:
login: async (email: string, password: string) => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const response = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  
  if (!response.ok) throw new Error('Login failed');
  
  const { user, token } = await response.json();
  
  // Guardar token
  localStorage.setItem('token', token);
  
  set({
    isAuthenticated: true,
    user,
  });
}
```

---

### Paso 4: Añadir Token a Requests

```typescript
// Helper function
function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

// Usar en fetch
fetch('/api/pitches', {
  headers: getAuthHeaders(),
})
```

---

## 🧪 Testing

### Estructura de Test (Preparada)

```
tests/
├── unit/
│   ├── store.test.ts
│   └── adapters.test.ts
├── integration/
│   └── pages.test.ts
└── e2e/
    └── flows.test.ts
```

### Test Básico

```typescript
import { describe, it, expect } from 'vitest';
import { PitchAdapter } from '../src/services';

describe('PitchAdapter', () => {
  it('debe retornar todas las canchas', async () => {
    const pitches = await PitchAdapter.getAllPitches();
    expect(pitches).toHaveLength(6);
  });

  it('debe encontrar una cancha por ID', async () => {
    const pitch = await PitchAdapter.getPitchById('1');
    expect(pitch?.name).toBe('Complejo Andes');
  });
});
```

---

## 🐛 Debugging

### Activar Debug Mode

```typescript
// En cualquier componente
console.log("[v0] Estado actual:", useAppStore.getState());
console.log("[v0] Navegando a:", route);
```

### Ver Estado Global

```typescript
// En la consola del navegador
window.store?.getState?.()
```

### DevTools de React

1. Instalar: [React DevTools](https://react-devtools-tutorial.vercel.app/)
2. Abrirá tab "Components" en DevTools
3. Ver props y estado en tiempo real

### Vite DevTools

Automático en desarrollo. Ver:
- Network requests
- Build info
- Module info

---

## 📦 Dependencias Principales

| Paquete | Versión | Uso |
|---------|---------|-----|
| React | ^19 | Framework |
| React Router | ^6.28 | Routing |
| Zustand | ^5 | State management |
| TypeScript | 5.7 | Tipado |
| Tailwind | ^4.2 | Estilos |
| Vite | ^5.4 | Build tool |
| Lucide | ^0.564 | Iconos |

**Instalar nueva dependencia:**

```bash
pnpm add nombre-paquete
```

---

## 🚀 Build y Deployment

### Compilar para Producción

```bash
pnpm run build

# Archivo en: dist/
```

### Preview Producción Local

```bash
pnpm run preview

# http://localhost:4173
```

### Desplegar en Vercel

```bash
# 1. Push a GitHub
git push

# 2. Conectar en Vercel.com
# Seleccionar repo
# Auto-detecta Vite

# 3. Deploy automático en cada push
```

---

## 📋 Checklist Antes de Producción

- [ ] Base de datos conectada
- [ ] Autenticación real implementada
- [ ] Variables de entorno configuradas
- [ ] Tests pasando
- [ ] Build sin errores: `pnpm run build`
- [ ] Performance OK (Lighthouse)
- [ ] Responsive design verificado (mobile, tablet, desktop)
- [ ] Error handling implementado
- [ ] Logs de debug removidos
- [ ] README y docs actualizados

---

## 🎯 Hitos Recomendados

### Semana 1
- [ ] Entender la estructura
- [ ] Cambiar colores/branding
- [ ] Ejecutar en desarrollo

### Semana 2
- [ ] Conectar backend auth
- [ ] Implementar login real
- [ ] Tests básicos

### Semana 3
- [ ] Conectar API de canchas
- [ ] Conectar API de reservas
- [ ] Validación real

### Semana 4+
- [ ] Features extras
- [ ] Optimizaciones
- [ ] Deployment

---

## 💡 Consejos Útiles

### 1. Mantén el Theme Limpio
No setees colores inline. Siempre usa `theme.*`

```typescript
// ✅ BIEN
style={{ color: theme.neon }}

// ❌ MAL
style={{ color: '#39FF14' }}
```

### 2. Usa Tipos Siempre
TypeScript te protege de errores

```typescript
// ✅ BIEN
const pitch: Pitch = { id: '1', ... }

// ❌ MAL
const pitch: any = { id: '1', ... }
```

### 3. Centraliza Imports
Usa `index.ts` para exportar

```typescript
// ✅ BIEN
import { PitchAdapter } from '../services'

// ❌ MAL
import { PitchAdapter } from '../services/adapters/pitchAdapter'
```

### 4. Loading States Primero
Siempre muestra spinner mientras carga

```typescript
if (loading) return <Spinner />;
if (error) return <ErrorMessage />;
return <Content />;
```

### 5. Funciones Async Limpias
Siempre maneja errores

```typescript
const loadData = async () => {
  try {
    setLoading(true);
    const data = await getData();
    setData(data);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

---

## 🆘 Troubleshooting

### "Cannot find module"
Verifica que la ruta sea correcta:
```bash
# ✅ CORRECTO
import { Home } from './pages/Home'

# ❌ INCORRECTO
import { Home } from './pages'  # Falta el archivo
```

### "Type error: Property not found"
Verifica que usas el tipo correcto:
```typescript
// Asegúrate de importar el tipo
import type { Pitch } from '../store';

const pitch: Pitch = ...
```

### Hot reload no funciona
Reinicia el servidor:
```bash
# Ctrl+C para detener
# pnpm run dev para reiniciar
```

### Build falla en producción
Compila localmente para detectar errores:
```bash
pnpm run build
# Verá el mismo error que en producción
```

---

## 📞 Soporte

### Documentación
- README.md - General
- ARCHITECTURE_VISUAL.md - Técnico
- IMPROVEMENTS.md - Cambios

### Código Comentado
- Cada adapter tiene TODO comments
- Funciones principales tienen JSDoc

### Comunidad
- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)
- [Zustand](https://github.com/pmndrs/zustand)

---

## 🎓 Próximos Pasos

### Hoy (Entender)
1. Leer README.md
2. Ejecutar `pnpm run dev`
3. Explorar en navegador
4. Revisar estructura en IDE

### Mañana (Cambiar)
1. Modificar colors en `theme.ts`
2. Cambiar un texto
3. Añadir una nueva página simple

### Próxima Semana (Integrar)
1. Conectar un backend real
2. Implementar autenticación
3. Conectar base de datos

---

**¡Bienvenido al equipo KickOff! 🎉**

Cualquier pregunta, referirse a la documentación o explorar el código.  
El proyecto está bien estructurado y comentado para facilitar el entendimiento.

Happy coding! 🚀
