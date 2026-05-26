import React from 'react';
import { User, Mail, Phone, LogOut, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { BottomNav } from '../components/common/BottomNav';
import { theme } from '../theme';
import { useAppStore } from '../store';

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { setAuthenticated, userEmail } = useAppStore();

  const handleLogout = () => {
    setAuthenticated(false);
    navigate('/');
  };

  return (
    <div 
      className="pb-24"
      style={{ backgroundColor: theme.background }}
    >
      <Header title="Mi Perfil" />

      <div className="px-4 py-6 space-y-6">
        {/* Avatar y nombre */}
        <div className="flex flex-col items-center">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
            style={{ backgroundColor: theme.surface, color: theme.neon }}
          >
            <User size={40} />
          </div>
          <h2 
            className="text-2xl font-bold"
            style={{ color: theme.textPrimary }}
          >
            Usuario KickOff
          </h2>
          <p style={{ color: theme.textSecondary }}>{userEmail || 'usuario@example.com'}</p>
        </div>

        {/* Información personal */}
        <div>
          <h3 
            className="font-bold mb-4"
            style={{ color: theme.textPrimary }}
          >
            Información personal
          </h3>

          <div className="space-y-3">
            <div 
              className="p-4 rounded-lg flex items-center gap-3"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.borderLight,
                borderWidth: 1
              }}
            >
              <Mail size={20} style={{ color: theme.neon }} />
              <div>
                <p style={{ color: theme.textMuted, fontSize: '12px' }}>Email</p>
                <p style={{ color: theme.textSecondary }}>{userEmail || 'usuario@example.com'}</p>
              </div>
            </div>

            <div 
              className="p-4 rounded-lg flex items-center gap-3"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.borderLight,
                borderWidth: 1
              }}
            >
              <Phone size={20} style={{ color: theme.neon }} />
              <div>
                <p style={{ color: theme.textMuted, fontSize: '12px' }}>Teléfono</p>
                <p style={{ color: theme.textSecondary }}>+1 (555) 123-4567</p>
              </div>
            </div>
          </div>
        </div>

        {/* Configuración */}
        <div>
          <h3 
            className="font-bold mb-4"
            style={{ color: theme.textPrimary }}
          >
            Configuración
          </h3>

          <button
            className="w-full p-4 rounded-lg flex items-center gap-3 transition-all"
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.borderLight,
              borderWidth: 1
            }}
          >
            <Settings size={20} style={{ color: theme.neon }} />
            <div className="text-left">
              <p style={{ color: theme.textPrimary }} className="font-bold">Preferencias</p>
              <p style={{ color: theme.textSecondary }} className="text-sm">Notificaciones, privacidad, etc.</p>
            </div>
          </button>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full p-4 rounded-lg flex items-center gap-3 transition-all hover:opacity-80"
          style={{
            backgroundColor: theme.surface,
            borderColor: '#FF6B6B',
            borderWidth: 2
          }}
        >
          <LogOut size={20} style={{ color: '#FF6B6B' }} />
          <p style={{ color: '#FF6B6B', fontWeight: 'bold' }}>Cerrar sesión</p>
        </button>

        {/* Versión */}
        <p 
          className="text-center text-sm"
          style={{ color: theme.textMuted, marginTop: '20px' }}
        >
          KickOff v1.0.0
        </p>
      </div>

      <BottomNav />
    </div>
  );
};
