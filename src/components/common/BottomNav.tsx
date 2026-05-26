import React from 'react';
import { Home, MapPin, Bookmark, HelpCircle, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { theme } from '../../theme';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  const navItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/home', icon: MapPin, label: 'Ubicación' },
    { path: '/bookings', icon: Bookmark, label: 'Mis Reservas' },
    { path: '/support', icon: HelpCircle, label: 'Soporte' },
    { path: '/profile', icon: User, label: 'Perfil' },
  ];

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 flex justify-around items-center px-2 py-2 border-t"
      style={{ 
        backgroundColor: theme.surface,
        borderColor: theme.borderLight
      }}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.path);
        
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center justify-center p-2 rounded-lg transition-colors"
            style={{
              color: active ? theme.neon : theme.textSecondary,
            }}
          >
            <Icon size={24} />
            <span className="text-xs mt-1">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
