export const getFilterOptions = () => ({
  types: ['Fútbol 5', 'Fútbol 7', 'Futsal', 'Todos'],
  priceRanges: [
    { label: 'Menos de $30', min: 0, max: 30 },
    { label: '$30 - $50', min: 30, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: 'Más de $100', min: 100, max: Infinity },
  ],
  amenities: ['Estacionamiento', 'Vestuarios', 'Café', 'Bar', 'WiFi', 'Restaurante', 'Duchas'],
});
