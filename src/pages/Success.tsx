import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Check, Calendar, Clock, MapPin } from 'lucide-react';
import { theme } from '../theme';
import { Button } from '../components/common/Button';
import { Booking } from '../store';

export const Success: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const booking = location.state?.booking as Booking;

  useEffect(() => {
    if (!booking) {
      navigate('/home');
    }
  }, [booking, navigate]);

  if (!booking) {
    return null;
  }

  return (
    <div 
      className="w-screen h-screen flex flex-col items-center justify-center p-6"
      style={{ backgroundColor: theme.background }}
    >
      {/* Ícono de éxito animado */}
      <div 
        className="w-20 h-20 rounded-full flex items-center justify-center mb-6 animate-bounce"
        style={{ backgroundColor: theme.neon }}
      >
        <Check size={40} style={{ color: theme.background }} strokeWidth={3} />
      </div>

      {/* Mensaje */}
      <h1 
        className="text-3xl font-bold text-center mb-2"
        style={{ color: theme.textPrimary }}
      >
        ¡Tu reserva está lista!
      </h1>
      <p 
        className="text-center mb-8"
        style={{ color: theme.textSecondary }}
      >
        Tu cancha ha sido reservada exitosamente
      </p>

      {/* Código QR */}
      <div 
        className="mb-8 p-4 rounded-lg"
        style={{ backgroundColor: theme.surface, borderColor: theme.borderLight, borderWidth: 2 }}
      >
        <img
          src={booking.qrCode}
          alt="QR Code"
          className="w-48 h-48"
        />
        <p 
          className="text-center mt-2 text-sm"
          style={{ color: theme.textMuted }}
        >
          ID: {booking.id}
        </p>
      </div>

      {/* Detalles de la reserva */}
      <div 
        className="w-full p-4 rounded-lg mb-8 space-y-3"
        style={{ backgroundColor: theme.surface, borderColor: theme.borderLight, borderWidth: 1 }}
      >
        <h3 
          className="font-bold"
          style={{ color: theme.textPrimary }}
        >
          Detalles de tu reserva
        </h3>

        <div className="flex items-center gap-3">
          <MapPin size={18} style={{ color: theme.neon }} />
          <div>
            <p style={{ color: theme.textSecondary, fontSize: '12px' }}>Cancha</p>
            <p style={{ color: theme.textPrimary }}>{booking.pitchName}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Calendar size={18} style={{ color: theme.neon }} />
          <div>
            <p style={{ color: theme.textSecondary, fontSize: '12px' }}>Fecha</p>
            <p style={{ color: theme.textPrimary }}>{booking.date}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Clock size={18} style={{ color: theme.neon }} />
          <div>
            <p style={{ color: theme.textSecondary, fontSize: '12px' }}>Hora</p>
            <p style={{ color: theme.textPrimary }}>
              {booking.timeSlot} ({booking.duration}h)
            </p>
          </div>
        </div>

        <div 
          className="border-t pt-3"
          style={{ borderColor: theme.borderLight }}
        >
          <div className="flex justify-between">
            <span style={{ color: theme.textSecondary }}>Total pagado</span>
            <span 
              className="font-bold text-lg"
              style={{ color: theme.neon }}
            >
              ${booking.totalPrice}
            </span>
          </div>
        </div>
      </div>

      {/* Botones */}
      <div className="w-full space-y-3">
        <Button
          fullWidth
          onClick={() => navigate('/bookings')}
        >
          Ver mis reservas
        </Button>
        <Button
          fullWidth
          variant="secondary"
          onClick={() => navigate('/home')}
        >
          Volver al inicio
        </Button>
      </div>
    </div>
  );
};
