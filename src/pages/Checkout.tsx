import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, DollarSign } from 'lucide-react';
import { Header } from '../components/common/Header';
import { BottomNav } from '../components/common/BottomNav';
import { Button } from '../components/common/Button';
import { theme } from '../theme';
import { useAppStore } from '../store';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { currentBooking, setCurrentBooking, addBooking } = useAppStore();
  const [paymentMethod, setPaymentMethod] = useState<'creditCard' | 'paypal'>('creditCard');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirm = async () => {
    setIsProcessing(true);
    
    // Simular procesamiento de pago
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Crear booking
    const booking = {
      id: `RES${Date.now()}`,
      pitchId: currentBooking.pitchId,
      pitchName: currentBooking.pitchName,
      date: currentBooking.date?.toLocaleDateString('es-ES') || '',
      timeSlot: currentBooking.timeSlot || '',
      duration: currentBooking.duration,
      totalPrice: currentBooking.price,
      status: 'active' as const,
      qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=RES${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    addBooking(booking);
    setCurrentBooking({
      pitchId: '',
      pitchName: '',
      date: null,
      timeSlot: null,
      duration: 1,
      price: 0,
      paymentMethod: null,
    });

    navigate('/success', { state: { booking } });
    setIsProcessing(false);
  };

  return (
    <div 
      className="pb-24"
      style={{ backgroundColor: theme.background }}
    >
      <Header title="Confirmar y Pagar" showBack={true} />

      <div className="px-4 py-6 space-y-6">
        {/* Resumen de reserva */}
        <div 
          className="p-4 rounded-lg border"
          style={{
            borderColor: theme.borderMedium,
            backgroundColor: theme.surface
          }}
        >
          <h3 
            className="font-bold mb-4"
            style={{ color: theme.textPrimary }}
          >
            Resumen de tu reserva
          </h3>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span style={{ color: theme.textSecondary }}>Cancha</span>
              <span style={{ color: theme.textPrimary }}>{currentBooking.pitchName}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: theme.textSecondary }}>Fecha</span>
              <span style={{ color: theme.textPrimary }}>
                {currentBooking.date?.toLocaleDateString('es-ES')}
              </span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: theme.textSecondary }}>Hora</span>
              <span style={{ color: theme.textPrimary }}>{currentBooking.timeSlot}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: theme.textSecondary }}>Duración</span>
              <span style={{ color: theme.textPrimary }}>{currentBooking.duration}h</span>
            </div>
            
            <div 
              className="border-t pt-3"
              style={{ borderColor: theme.borderLight }}
            >
              <div className="flex justify-between">
                <span style={{ color: theme.textPrimary, fontWeight: 'bold' }}>Total</span>
                <span 
                  style={{ color: theme.neon, fontWeight: 'bold', fontSize: '20px' }}
                >
                  ${currentBooking.price}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Métodos de pago */}
        <div>
          <h3 
            className="font-bold mb-3"
            style={{ color: theme.textPrimary }}
          >
            Método de pago
          </h3>
          
          <div className="space-y-2">
            {['creditCard', 'paypal'].map((method) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method as 'creditCard' | 'paypal')}
                className="w-full p-4 rounded-lg border-2 flex items-center gap-3 transition-all"
                style={{
                  borderColor: paymentMethod === method ? theme.neon : theme.borderMedium,
                  backgroundColor: paymentMethod === method ? theme.surface : 'transparent',
                }}
              >
                <div 
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  style={{
                    borderColor: paymentMethod === method ? theme.neon : theme.borderMedium,
                  }}
                >
                  {paymentMethod === method && (
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: theme.neon }}
                    />
                  )}
                </div>
                
                {method === 'creditCard' ? (
                  <>
                    <CreditCard size={20} style={{ color: theme.neon }} />
                    <div className="text-left">
                      <p style={{ color: theme.textPrimary }}>Tarjeta de crédito</p>
                      <p style={{ color: theme.textMuted, fontSize: '12px' }}>Visa • Mastercard • Amex</p>
                    </div>
                  </>
                ) : (
                  <>
                    <DollarSign size={20} style={{ color: theme.neon }} />
                    <div className="text-left">
                      <p style={{ color: theme.textPrimary }}>PayPal</p>
                      <p style={{ color: theme.textMuted, fontSize: '12px' }}>Pago seguro en línea</p>
                    </div>
                  </>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Términos */}
        <div 
          className="flex items-center gap-2 p-3 rounded-lg"
          style={{ backgroundColor: theme.surface, borderColor: theme.borderLight, borderWidth: 1 }}
        >
          <input
            type="checkbox"
            id="terms"
            defaultChecked
            style={{ accentColor: theme.neon }}
          />
          <label htmlFor="terms" style={{ color: theme.textMuted, fontSize: '12px' }}>
            Acepto los términos y condiciones
          </label>
        </div>
      </div>

      {/* Botón confirmar */}
      <div className="fixed bottom-28 left-4 right-4">
        <Button
          fullWidth
          onClick={handleConfirm}
          disabled={isProcessing}
        >
          {isProcessing ? 'Procesando...' : 'Confirmar y Pagar'}
        </Button>
      </div>

      <BottomNav />
    </div>
  );
};
