import { Pitch } from '../../store';

/**
 * Adapter para transformar datos de pitch desde el backend hacia el frontend
 * Actualmente usa mocks, pero puede ser reemplazado con llamadas a API
 */

export class PitchAdapter {
  /**
   * Obtiene todas las canchas disponibles
   */
  static async getAllPitches(): Promise<Pitch[]> {
    // TODO: Reemplazar con llamada a API
    // const response = await fetch('/api/pitches');
    // return response.json();
    
    // Por ahora retorna mocks
    const { pitchesData } = await import('../mocks/pitches');
    return pitchesData;
  }

  /**
   * Obtiene una cancha por ID
   */
  static async getPitchById(id: string): Promise<Pitch | null> {
    // TODO: Reemplazar con llamada a API
    // const response = await fetch(`/api/pitches/${id}`);
    // return response.json();
    
    const pitches = await this.getAllPitches();
    return pitches.find(p => p.id === id) || null;
  }

  /**
   * Filtra canchas por criterios
   */
  static async filterPitches(criteria: {
    search?: string;
    type?: string;
    priceMin?: number;
    priceMax?: number;
    amenities?: string[];
  }): Promise<Pitch[]> {
    // TODO: Implementar lógica de filtrado desde backend
    let pitches = await this.getAllPitches();

    if (criteria.search) {
      const searchLower = criteria.search.toLowerCase();
      pitches = pitches.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.location.toLowerCase().includes(searchLower)
      );
    }

    if (criteria.type && criteria.type !== 'Todos') {
      pitches = pitches.filter(p => p.type === criteria.type);
    }

    if (criteria.priceMin !== undefined) {
      pitches = pitches.filter(p => p.price >= criteria.priceMin!);
    }

    if (criteria.priceMax !== undefined) {
      pitches = pitches.filter(p => p.price <= criteria.priceMax!);
    }

    if (criteria.amenities && criteria.amenities.length > 0) {
      pitches = pitches.filter(p =>
        criteria.amenities!.some(a => p.amenities.includes(a))
      );
    }

    return pitches;
  }
}
