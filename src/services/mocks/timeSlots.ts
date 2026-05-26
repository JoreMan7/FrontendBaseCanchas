import { TimeSlot } from '../../store';

export const getTimeSlots = (date: Date): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  for (let hour = 8; hour < 22; hour++) {
    slots.push({
      time: `${String(hour).padStart(2, '0')}:00`,
      available: Math.random() > 0.3,
      price: hour < 12 || hour > 18 ? 40 : 50,
    });
  }
  return slots;
};
