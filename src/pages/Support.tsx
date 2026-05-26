import React from 'react';
import { MessageCircle, Mail, Phone, HelpCircle } from 'lucide-react';
import { Header } from '../components/common/Header';
import { BottomNav } from '../components/common/BottomNav';
import { theme } from '../theme';

export const Support: React.FC = () => {
  return (
    <div 
      className="pb-24"
      style={{ backgroundColor: theme.background }}
    >
      <Header title="Soporte" />

      <div className="px-4 py-6 space-y-6">
        {/* FAQs */}
        <div>
          <h3 
            className="font-bold text-lg mb-4"
            style={{ color: theme.textPrimary }}
          >
            Preguntas frecuentes
          </h3>

          <div className="space-y-3">
            {[
              { q: '¿Cómo cancelo mi reserva?', a: 'Puedes cancelar hasta 2 horas antes del horario reservado.' },
              { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos tarjetas de crédito, débito y PayPal.' },
              { q: '¿Hay política de reembolso?', a: 'Sí, ofrecemos reembolso completo si cancelas con anticipación.' },
            ].map((faq, i) => (
              <div
                key={i}
                className="p-4 rounded-lg border"
                style={{
                  borderColor: theme.borderMedium,
                  backgroundColor: theme.surface
                }}
              >
                <h4 
                  className="font-bold mb-2 flex items-center gap-2"
                  style={{ color: theme.neon }}
                >
                  <HelpCircle size={18} />
                  {faq.q}
                </h4>
                <p style={{ color: theme.textSecondary }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contacto */}
        <div>
          <h3 
            className="font-bold text-lg mb-4"
            style={{ color: theme.textPrimary }}
          >
            Contacta con nosotros
          </h3>

          <div className="space-y-3">
            <button
              className="w-full p-4 rounded-lg border flex items-center gap-3 transition-all hover:opacity-80"
              style={{
                borderColor: theme.borderMedium,
                backgroundColor: theme.surface
              }}
            >
              <MessageCircle size={24} style={{ color: theme.neon }} />
              <div className="text-left">
                <p style={{ color: theme.textPrimary }} className="font-bold">Chat en vivo</p>
                <p style={{ color: theme.textSecondary }} className="text-sm">Disponible 24/7</p>
              </div>
            </button>

            <button
              className="w-full p-4 rounded-lg border flex items-center gap-3 transition-all hover:opacity-80"
              style={{
                borderColor: theme.borderMedium,
                backgroundColor: theme.surface
              }}
            >
              <Mail size={24} style={{ color: theme.neon }} />
              <div className="text-left">
                <p style={{ color: theme.textPrimary }} className="font-bold">Email</p>
                <p style={{ color: theme.textSecondary }} className="text-sm">soporte@kickoff.com</p>
              </div>
            </button>

            <button
              className="w-full p-4 rounded-lg border flex items-center gap-3 transition-all hover:opacity-80"
              style={{
                borderColor: theme.borderMedium,
                backgroundColor: theme.surface
              }}
            >
              <Phone size={24} style={{ color: theme.neon }} />
              <div className="text-left">
                <p style={{ color: theme.textPrimary }} className="font-bold">Teléfono</p>
                <p style={{ color: theme.textSecondary }} className="text-sm">+1 (555) 123-4567</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
