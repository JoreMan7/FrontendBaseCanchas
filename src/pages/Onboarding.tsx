import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useAppStore } from '../store';
import { theme } from '../theme';
import { Button } from '../components/common/Button';

const slides = [
  {
    title: 'Encuentra tu cancha',
    description: 'Explora las mejores canchas deportivas cerca de ti en tiempo real',
    icon: '⚽',
  },
  {
    title: 'Reserva en segundos',
    description: 'Selecciona fecha, hora y confirma tu reserva al instante',
    icon: '📅',
  },
  {
    title: 'Juega sin preocupaciones',
    description: 'Acceso instantáneo con código QR y todas las comodidades',
    icon: '✨',
  },
];

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { setOnboardingComplete } = useAppStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setOnboardingComplete(true);
      navigate('/home');
    }
  };

  const slide = slides[currentSlide];

  return (
    <div 
      className="w-screen h-screen flex flex-col items-center justify-center p-6"
      style={{ backgroundColor: theme.background }}
    >
      {/* Indicadores */}
      <div className="absolute top-8 flex gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            className="h-1 rounded-full transition-all"
            style={{
              width: index === currentSlide ? '24px' : '8px',
              backgroundColor: index <= currentSlide ? theme.neon : theme.borderMedium,
            }}
          />
        ))}
      </div>

      {/* Contenido */}
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="text-7xl">{slide.icon}</div>
        
        <h2 
          className="text-3xl font-bold"
          style={{ color: theme.textPrimary }}
        >
          {slide.title}
        </h2>
        
        <p 
          className="text-base max-w-sm"
          style={{ color: theme.textSecondary }}
        >
          {slide.description}
        </p>
      </div>

      {/* Botón siguiente */}
      <div className="absolute bottom-8 w-full max-w-sm px-6">
        <button
          onClick={handleNext}
          className="w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
          style={{
            backgroundColor: theme.neon,
            color: theme.background
          }}
        >
          {currentSlide === slides.length - 1 ? 'Comenzar' : 'Siguiente'}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};
