import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { theme } from '../theme';

export const Splash: React.FC = () => {
  const navigate = useNavigate();
  const { hasCompletedOnboarding, isAuthenticated } = useAppStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isAuthenticated) {
        navigate('/login');
      } else if (hasCompletedOnboarding) {
        navigate('/home');
      } else {
        navigate('/onboarding');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate, hasCompletedOnboarding, isAuthenticated]);

  return (
    <div 
      className="w-screen h-screen flex flex-col items-center justify-center"
      style={{ backgroundColor: theme.background }}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Logo */}
        <div 
          className="text-6xl font-black tracking-tighter"
          style={{ color: theme.neon }}
        >
          KickOff
        </div>
        
        {/* Texto */}
        <p 
          className="text-lg font-medium text-center"
          style={{ color: theme.textSecondary }}
        >
          Reserva tu cancha favorita
        </p>

        {/* Animación de carga */}
        <div className="flex gap-1 mt-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full animate-bounce"
              style={{
                backgroundColor: theme.neon,
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
