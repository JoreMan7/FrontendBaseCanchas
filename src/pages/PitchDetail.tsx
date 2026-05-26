import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Wifi, Utensils, ParkingCircle, Droplets } from 'lucide-react';
import { Header } from '../components/common/Header';
import { BottomNav } from '../components/common/BottomNav';
import { Button } from '../components/common/Button';
import { theme } from '../theme';
import { PitchAdapter } from '../services';
import { useAppStore } from '../store';
import type { Pitch } from '../store';

const amenityIcons = {
  'Estacionamiento': ParkingCircle,
  'Vestuarios': Droplets,
  'Café': Utensils,
  'WiFi': Wifi,
  'Bar': Utensils,
  'Restaurante': Utensils,
  'Duchas': Droplets,
  'Conserjería': MapPin,
};

export const PitchDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setCurrentBooking } = useAppStore();
  const [pitch, setPitch] = useState<Pitch | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPitch = async () => {
      try {
        setLoading(true);
        const data = await PitchAdapter.getPitchById(id!);
        if (!data) {
          setError('Cancha no encontrada');
        } else {
          setPitch(data);
        }
      } catch (err) {
        setError('Error al cargar la cancha');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadPitch();
    }
  }, [id]);

  if (loading) {
    return (
      <div style={{ backgroundColor: theme.background, minHeight: '100vh' }}>
        <Header title="Cargando..." showBack={true} onBack={() => navigate(-1)} />
        <p className="text-center mt-8" style={{ color: theme.textMuted }}>Cargando cancha...</p>
      </div>
    );
  }

  if (error || !pitch) {
    return (
      <div style={{ backgroundColor: theme.background, minHeight: '100vh' }}>
        <Header title="Error" showBack={true} onBack={() => navigate(-1)} />
        <p className="text-center mt-8" style={{ color: theme.neon }}>{error || 'Cancha no encontrada'}</p>
      </div>
    );
  }

  const handleReserve = () => {
    setCurrentBooking({
      pitchId: pitch.id,
      pitchName: pitch.name,
      price: pitch.price,
    });
    navigate(`/schedule/${pitch.id}`);
  };

  return (
    <div 
      className="pb-24"
      style={{ backgroundColor: theme.background }}
    >
      <Header title={pitch.name} showBack={true} />

      {/* Imagen principal */}
      <div className="relative w-full h-64 overflow-hidden">
        <img
          src={pitch.image}
          alt={pitch.name}
          className="w-full h-full object-cover"
        />
        <div 
          className="absolute top-4 right-4 px-3 py-1 rounded-lg font-bold"
          style={{
            backgroundColor: theme.neon,
            color: theme.background
          }}
        >
          ${pitch.price}/h
        </div>
      </div>

      {/* Contenido */}
      <div className="px-4 py-6 space-y-6">
        {/* Rating y reseñas */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Star size={18} fill={theme.neon} style={{ color: theme.neon }} />
            <span 
              className="font-bold text-lg"
              style={{ color: theme.textPrimary }}
            >
              {pitch.rating}
            </span>
          </div>
          <span style={{ color: theme.textMuted }}>
            {pitch.reviews} reseñas
          </span>
        </div>

        {/* Tipo y ubicación */}
        <div className="space-y-2">
          <div 
            className="inline-block px-3 py-1 rounded-lg text-sm font-medium"
            style={{
              backgroundColor: theme.borderMedium,
              color: theme.neon
            }}
          >
            {pitch.type}
          </div>
          
          <div className="flex items-center gap-2">
            <MapPin size={18} style={{ color: theme.neon }} />
            <span style={{ color: theme.textSecondary }}>
              {pitch.location}, {pitch.city}
            </span>
          </div>
        </div>

        {/* Descripción */}
        <div>
          <h3 
            className="font-bold mb-2"
            style={{ color: theme.textPrimary }}
          >
            Sobre esta cancha
          </h3>
          <p style={{ color: theme.textSecondary }}>
            {pitch.description}
          </p>
        </div>

        {/* Amenidades */}
        <div>
          <h3 
            className="font-bold mb-3"
            style={{ color: theme.textPrimary }}
          >
            Amenidades
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {pitch.amenities.map((amenity) => {
              const Icon = amenityIcons[amenity as keyof typeof amenityIcons] || MapPin;
              return (
                <div 
                  key={amenity}
                  className="flex items-center gap-2 p-3 rounded-lg"
                  style={{ backgroundColor: theme.surface, borderColor: theme.borderLight, borderWidth: 1 }}
                >
                  <Icon size={18} style={{ color: theme.neon }} />
                  <span style={{ color: theme.textSecondary }}>{amenity}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Botón flotante */}
      <div className="fixed bottom-28 left-4 right-4">
        <Button
          fullWidth
          onClick={handleReserve}
        >
          Reservar Ahora
        </Button>
      </div>

      <BottomNav />
    </div>
  );
};
