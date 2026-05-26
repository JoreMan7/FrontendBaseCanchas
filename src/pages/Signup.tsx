import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, ChevronLeft } from 'lucide-react';
import { theme } from '../theme';
import { Button } from '../components/common/Button';
import { useAppStore } from '../store';

export const Signup: React.FC = () => {
  const navigate = useNavigate();
  const { setAuthenticated } = useAppStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simular registro
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (email && password && password === confirmPassword) {
      setAuthenticated(true, email);
      navigate('/onboarding');
    }

    setIsLoading(false);
  };

  return (
    <div 
      className="w-screen min-h-screen flex flex-col p-6"
      style={{ backgroundColor: theme.background }}
    >
      {/* Header */}
      <button
        onClick={() => navigate(-1)}
        className="self-start p-2 rounded-lg hover:opacity-80 transition-opacity mb-8"
      >
        <ChevronLeft size={24} style={{ color: theme.neon }} />
      </button>

      {/* Logo */}
      <div 
        className="text-5xl font-black tracking-tighter mb-8"
        style={{ color: theme.neon }}
      >
        KickOff
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="flex-1 space-y-4">
        <h1 
          className="text-2xl font-bold mb-6"
          style={{ color: theme.textPrimary }}
        >
          Crear cuenta
        </h1>

        {/* Nombre */}
        <div>
          <label 
            style={{ color: theme.textSecondary }}
            className="block text-sm font-medium mb-2"
          >
            Nombre completo
          </label>
          <div 
            className="flex items-center gap-3 px-4 py-3 rounded-lg border"
            style={{
              borderColor: theme.borderMedium,
              backgroundColor: theme.surface
            }}
          >
            <User size={20} style={{ color: theme.neon }} />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="flex-1 bg-transparent outline-none"
              style={{ color: theme.textPrimary }}
              required
            />
          </div>
        </div>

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
          </div>
        </div>

        {/* Confirmar contraseña */}
        <div>
          <label 
            style={{ color: theme.textSecondary }}
            className="block text-sm font-medium mb-2"
          >
            Confirmar contraseña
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
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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

        {/* Términos */}
        <div 
          className="flex items-center gap-2 p-3 rounded-lg mt-6"
          style={{ backgroundColor: theme.surface }}
        >
          <input
            type="checkbox"
            id="terms"
            defaultChecked
            style={{ accentColor: theme.neon }}
          />
          <label htmlFor="terms" style={{ color: theme.textMuted, fontSize: '12px' }}>
            Acepto términos y condiciones
          </label>
        </div>

        {/* Botón submit */}
        <Button
          fullWidth
          disabled={isLoading || password !== confirmPassword}
          className="mt-6"
        >
          {isLoading ? 'Creando cuenta...' : 'Crear cuenta'}
        </Button>

        {/* Link login */}
        <p 
          className="text-center text-sm"
          style={{ color: theme.textSecondary }}
        >
          ¿Ya tienes cuenta?{' '}
          <button
            type="button"
            onClick={() => navigate('/login')}
            style={{ color: theme.neon }}
            className="font-bold hover:underline"
          >
            Inicia sesión
          </button>
        </p>
      </form>
    </div>
  );
};
