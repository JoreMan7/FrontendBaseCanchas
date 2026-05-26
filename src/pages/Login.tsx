import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { theme } from '../theme';
import { Button } from '../components/common/Button';
import { useAppStore } from '../store';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setAuthenticated } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simular login
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (email && password) {
      setAuthenticated(true, email);
      navigate('/home');
    }

    setIsLoading(false);
  };

  return (
    <div 
      className="w-screen h-screen flex flex-col items-center justify-center p-6"
      style={{ backgroundColor: theme.background }}
    >
      {/* Logo */}
      <div 
        className="text-5xl font-black tracking-tighter mb-12"
        style={{ color: theme.neon }}
      >
        KickOff
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 
          className="text-2xl font-bold text-center mb-6"
          style={{ color: theme.textPrimary }}
        >
          Inicia sesión
        </h1>

        {/* Email */}
        <div>
          <label 
            style={{ color: theme.textSecondary }}
            className="block text-sm font-medium mb-2"
          >
            Email
          </label>
          <div 
            className="flex items-center gap-3 px-4 py-3 rounded-lg border"
            style={{
              borderColor: theme.borderMedium,
              backgroundColor: theme.surface
            }}
          >
            <Mail size={20} style={{ color: theme.neon }} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="flex-1 bg-transparent outline-none"
              style={{ color: theme.textPrimary }}
              required
            />
          </div>
        </div>

        {/* Contraseña */}
        <div>
          <label 
            style={{ color: theme.textSecondary }}
            className="block text-sm font-medium mb-2"
          >
            Contraseña
          </label>
          <div 
            className="flex items-center gap-3 px-4 py-3 rounded-lg border"
            style={{
              borderColor: theme.borderMedium,
              backgroundColor: theme.surface
            }}
          >
            <Lock size={20} style={{ color: theme.neon }} />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="flex-1 bg-transparent outline-none"
              style={{ color: theme.textPrimary }}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1"
            >
              {showPassword ? (
                <EyeOff size={20} style={{ color: theme.textSecondary }} />
              ) : (
                <Eye size={20} style={{ color: theme.textSecondary }} />
              )}
            </button>
          </div>
        </div>

        {/* Botón submit */}
        <Button
          fullWidth
          disabled={isLoading}
        >
          {isLoading ? 'Cargando...' : 'Iniciar sesión'}
        </Button>

        {/* Link signup */}
        <p 
          className="text-center text-sm"
          style={{ color: theme.textSecondary }}
        >
          ¿No tienes cuenta?{' '}
          <button
            type="button"
            onClick={() => navigate('/signup')}
            style={{ color: theme.neon }}
            className="font-bold hover:underline"
          >
            Regístrate
          </button>
        </p>
      </form>

      {/* Demo */}
      <div 
        className="absolute bottom-8 max-w-sm text-center text-xs"
        style={{ color: theme.textMuted }}
      >
        <p>Demo: Usa cualquier email y contraseña</p>
      </div>
    </div>
  );
};
