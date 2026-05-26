import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Header } from '../components/common/Header';
import { BottomNav } from '../components/common/BottomNav';
import { PitchCard } from '../components/PitchCard';
import { theme } from '../theme';
import { PitchAdapter } from '../services';
import type { Pitch } from '../store';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [pitches, setPitches] = useState<Pitch[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPitches = async () => {
      try {
        setLoading(true);
        const data = await PitchAdapter.getAllPitches();
        setPitches(data);
        setError(null);
      } catch (err) {
        setError('Error al cargar las canchas');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadPitches();
  }, []);

  const filteredPitches = pitches.filter((pitch) =>
    pitch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pitch.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div 
      className="min-h-screen pb-24"
      style={{ backgroundColor: theme.background }}
    >
      <Header title="KickOff" showMenu={true} onMenuClick={() => setShowFilters(!showFilters)} />

      {/* Banner destacado */}
      <div className="px-4 py-6">
        <div 
          className="rounded-2xl p-6 text-center"
          style={{ backgroundColor: theme.surface, borderColor: theme.borderLight, borderWidth: 1 }}
        >
          <p 
            className="text-sm font-medium mb-2"
            style={{ color: theme.neon }}
          >
            ENCUENTRA TU CANCHA
          </p>
          <h1 
            className="text-2xl font-bold"
            style={{ color: theme.textPrimary }}
          >
            Reserva en segundos
          </h1>
        </div>
      </div>

      {/* Búsqueda */}
      <div className="px-4 mb-6">
        <div 
          className="flex items-center gap-3 px-4 py-3 rounded-xl border"
          style={{
            borderColor: theme.borderMedium,
            backgroundColor: theme.surface
          }}
        >
          <Search size={20} style={{ color: theme.textSecondary }} />
          <input
            type="text"
            placeholder="Buscar cancha o ubicación..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none"
            style={{ color: theme.textPrimary }}
          />
        </div>
      </div>

      {/* Filtros */}
      {showFilters && (
        <div 
          className="mx-4 mb-6 p-4 rounded-xl border"
          style={{
            borderColor: theme.borderMedium,
            backgroundColor: theme.surface
          }}
        >
          <h3 
            className="font-bold mb-3"
            style={{ color: theme.textPrimary }}
          >
            Filtros
          </h3>
          <div className="space-y-2">
            {['Fútbol 5', 'Fútbol 7', 'Futsal'].map((type) => (
              <label key={type} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="rounded"
                  style={{
                    accentColor: theme.neon
                  }}
                />
                <span style={{ color: theme.textSecondary }}>{type}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Grid de canchas */}
      <div className="px-4">
        {loading ? (
          <div className="text-center py-12">
            <p style={{ color: theme.textMuted }}>Cargando canchas...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p style={{ color: theme.neon }}>{error}</p>
          </div>
        ) : filteredPitches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPitches.map((pitch) => (
              <PitchCard
                key={pitch.id}
                pitch={pitch}
                onClick={() => navigate(`/pitch/${pitch.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p style={{ color: theme.textMuted }}>No se encontraron canchas</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};
