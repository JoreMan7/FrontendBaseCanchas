import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { Header } from '../components/common/Header';
import { BottomNav } from '../components/common/BottomNav';
import { Button } from '../components/common/Button';
import { theme } from '../theme';
import { getTimeSlots } from '../services';
import { useAppStore } from '../store';

export const Schedule: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentBooking, setCurrentBooking } = useAppStore();

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const timeSlots = selectedDate ? getTimeSlots(selectedDate) : [];

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleNext = () => {
    if (selectedDate && selectedTime) {
      setCurrentBooking({
        date: selectedDate,
        timeSlot: selectedTime,
      });
      navigate('/checkout');
    }
  };

  // Generar próximos 7 días
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

  return (
    <div 
      className="pb-24"
      style={{ backgroundColor: theme.background }}
    >
      <Header title="Selecciona fecha y hora" showBack={true} />

      <div className="px-4 py-6 space-y-6">
        {/* Selector de fecha */}
        <div>
          <h3 
            className="font-bold mb-3"
            style={{ color: theme.textPrimary }}
          >
            Fecha
          </h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {days.map((date) => {
              const isSelected = selectedDate?.toDateString() === date.toDateString();
              const dayName = date.toLocaleDateString('es-ES', { weekday: 'short' });
              const day = date.getDate();

              return (
                <button
                  key={date.toDateString()}
                  onClick={() => handleDateSelect(date)}
                  className="flex flex-col items-center justify-center p-3 rounded-lg flex-shrink-0 border-2 transition-all"
                  style={{
                    borderColor: isSelected ? theme.neon : theme.borderMedium,
                    backgroundColor: isSelected ? theme.surface : 'transparent',
                  }}
                >
                  <span 
                    className="text-xs font-medium"
                    style={{ color: isSelected ? theme.neon : theme.textMuted }}
                  >
                    {dayName}
                  </span>
                  <span 
                    className="text-lg font-bold"
                    style={{ color: isSelected ? theme.neon : theme.textPrimary }}
                  >
                    {day}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selector de horario */}
        {selectedDate && (
          <div>
            <h3 
              className="font-bold mb-3"
              style={{ color: theme.textPrimary }}
            >
              Horarios disponibles
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((slot) => {
                const isSelected = selectedTime === slot.time;
                return (
                  <button
                    key={slot.time}
                    onClick={() => handleTimeSelect(slot.time)}
                    disabled={!slot.available}
                    className="py-3 rounded-lg font-semibold border transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      borderColor: isSelected ? theme.neon : theme.borderMedium,
                      backgroundColor: isSelected ? theme.neon : theme.surface,
                      color: isSelected ? theme.background : theme.textPrimary,
                      borderWidth: 2,
                    }}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <Clock size={16} />
                      {slot.time}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Resumen */}
        {selectedDate && selectedTime && (
          <div 
            className="p-4 rounded-lg border"
            style={{
              borderColor: theme.borderMedium,
              backgroundColor: theme.surface
            }}
          >
            <p 
              className="text-sm mb-2"
              style={{ color: theme.textMuted }}
            >
              Resumen de tu reserva
            </p>
            <div className="flex justify-between items-center">
              <div>
                <p 
                  className="font-bold"
                  style={{ color: theme.textPrimary }}
                >
                  {selectedDate.toLocaleDateString('es-ES')}
                </p>
                <p style={{ color: theme.textSecondary }}>
                  {selectedTime}
                </p>
              </div>
              <p 
                className="text-xl font-bold"
                style={{ color: theme.neon }}
              >
                ${currentBooking.price}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Botón siguiente */}
      <div className="fixed bottom-28 left-4 right-4">
        <Button
          fullWidth
          onClick={handleNext}
          disabled={!selectedDate || !selectedTime}
        >
          Continuar
        </Button>
      </div>

      <BottomNav />
    </div>
  );
};
