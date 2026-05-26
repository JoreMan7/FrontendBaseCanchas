import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Download } from 'lucide-react';
import { Header } from '../components/common/Header';
import { BottomNav } from '../components/common/BottomNav';
import { theme } from '../theme';
import { useAppStore } from '../store';

export const Bookings: React.FC = () => {
  const { myBookings } = useAppStore();
  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');

  const activeBookings = myBookings.filter((b) => b.status === 'active');
  const historyBookings = myBookings.filter((b) => b.status !== 'active');

  const bookingsToShow = activeTab === 'active' ? activeBookings : historyBookings;

  return (
    <div 
      className="pb-24"
      style={{ backgroundColor: theme.background }}
    >
      <Header title="Mis Reservas" />

      {/* Tabs */}
      <div className="flex gap-2 px-4 py-4 border-b" style={{ borderColor: theme.borderLight }}>
        <button
          onClick={() => setActiveTab('active')}
          className="px-4 py-2 rounded-lg font-medium transition-colors"
          style={{
            color: activeTab === 'active' ? theme.neon : theme.textSecondary,
            backgroundColor: activeTab === 'active' ? theme.surface : 'transparent',
          }}
        >
          Activas ({activeBookings.length})
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className="px-4 py-2 rounded-lg font-medium transition-colors"
          style={{
            color: activeTab === 'history' ? theme.neon : theme.textSecondary,
            backgroundColor: activeTab === 'history' ? theme.surface : 'transparent',
          }}
        >
          Historial ({historyBookings.length})
        </button>
      </div>

      {/* Contenido */}
      <div className="px-4 py-6">
        {bookingsToShow.length > 0 ? (
          <div className="space-y-4">
            {bookingsToShow.map((booking) => (
              <div
                key={booking.id}
                className="p-4 rounded-lg border"
                style={{
                  borderColor: theme.borderMedium,
                  backgroundColor: theme.surface
                }}
              >
                {/* Header de la tarjeta */}
                <div className="flex justify-between items-start mb-4 pb-4 border-b" style={{ borderColor: theme.borderLight }}>
                  <div>
                    <h3 
                      className="font-bold text-lg mb-1"
                      style={{ color: theme.textPrimary }}
                    >
                      {booking.pitchName}
                    </h3>
                    <p 
                      className="text-sm"
                      style={{ color: theme.textMuted }}
                    >
                      {booking.id}
                    </p>
                  </div>
                  <div 
                    className="px-3 py-1 rounded-lg text-sm font-bold"
                    style={{
                      backgroundColor: booking.status === 'active' ? theme.neon : theme.borderMedium,
                      color: booking.status === 'active' ? theme.background : theme.textSecondary
                    }}
                  >
                    {booking.status === 'active' ? 'Activa' : booking.status === 'completed' ? 'Completada' : 'Cancelada'}
                  </div>
                </div>

                {/* Detalles */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-3">
                    <Calendar size={18} style={{ color: theme.neon }} />
                    <div>
                      <p style={{ color: theme.textMuted, fontSize: '12px' }}>Fecha</p>
                      <p style={{ color: theme.textSecondary }}>{booking.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock size={18} style={{ color: theme.neon }} />
                    <div>
                      <p style={{ color: theme.textMuted, fontSize: '12px' }}>Hora</p>
                      <p style={{ color: theme.textSecondary }}>{booking.timeSlot}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin size={18} style={{ color: theme.neon }} />
                    <div>
                      <p style={{ color: theme.textMuted, fontSize: '12px' }}>Duración</p>
                      <p style={{ color: theme.textSecondary }}>{booking.duration}h</p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: theme.borderLight }}>
                  <p 
                    className="text-sm"
                    style={{ color: theme.textMuted }}
                  >
                    Total: <span style={{ color: theme.neon, fontWeight: 'bold' }}>${booking.totalPrice}</span>
                  </p>
                  {booking.status === 'active' && (
                    <button
                      className="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors"
                      style={{
                        backgroundColor: theme.borderMedium,
                        color: theme.neon
                      }}
                    >
                      <Download size={16} />
                      QR
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p style={{ color: theme.textMuted }}>
              {activeTab === 'active' 
                ? 'No tienes reservas activas' 
                : 'No hay historial de reservas'}
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};
