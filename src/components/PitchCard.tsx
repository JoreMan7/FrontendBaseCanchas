import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { Pitch } from '../store';
import { theme } from '../theme';

interface PitchCardProps {
  pitch: Pitch;
  onClick?: () => void;
}

export const PitchCard: React.FC<PitchCardProps> = ({ pitch, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-xl overflow-hidden border transition-transform hover:scale-105 active:scale-95"
      style={{
        borderColor: theme.borderMedium,
        backgroundColor: theme.surface
      }}
    >
      {/* Imagen */}
      <div className="relative w-full h-40 overflow-hidden">
        <img
          src={pitch.image}
          alt={pitch.name}
          className="w-full h-full object-cover"
        />
        {/* Badge precio */}
        <div 
          className="absolute top-2 right-2 px-2 py-1 rounded-lg font-bold text-sm"
          style={{
            backgroundColor: theme.neon,
            color: theme.background
          }}
        >
          ${pitch.price}/h
        </div>
      </div>

      {/* Contenido */}
      <div className="p-3">
        <h3 
          className="font-bold text-base mb-1 text-left"
          style={{ color: theme.textPrimary }}
        >
          {pitch.name}
        </h3>

        {/* Ubicación */}
        <div className="flex items-center gap-1 mb-2 text-sm">
          <MapPin size={14} style={{ color: theme.neon }} />
          <span style={{ color: theme.textSecondary }}>{pitch.location}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-0.5">
            <Star size={14} fill={theme.neon} style={{ color: theme.neon }} />
            <span 
              className="font-semibold text-sm"
              style={{ color: theme.textPrimary }}
            >
              {pitch.rating}
            </span>
          </div>
          <span 
            className="text-xs"
            style={{ color: theme.textMuted }}
          >
            ({pitch.reviews} reseñas)
          </span>
        </div>

        {/* Tipo */}
        <div 
          className="inline-block px-2 py-1 rounded-lg text-xs font-medium"
          style={{
            backgroundColor: theme.borderMedium,
            color: theme.neon
          }}
        >
          {pitch.type}
        </div>
      </div>
    </button>
  );
};
