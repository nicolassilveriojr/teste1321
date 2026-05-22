import { Service, Course, Giveaway, TimeSlot } from './types';

export const INITIAL_SERVICES: Service[] = [];

export const INITIAL_COURSES: Course[] = [];

export const INITIAL_GIVEAWAYS: Giveaway[] = [];

// Generates time slots for the next few days to ensure booking calendar works immediately.
export const generateAvailableSlots = (): TimeSlot[] => {
  const dates: string[] = [];
  const today = new Date();
  
  for (let i = 1; i <= 7; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);
    dates.push(nextDate.toISOString().split('T')[0]);
  }

  const times = ['09:00', '10:30', '13:00', '14:30', '16:00', '17:30'];
  const slots: TimeSlot[] = [];
  let counter = 1;

  dates.forEach(date => {
    times.forEach(time => {
      // Todos os horários iniciam livres para o estúdio receber agendamentos reais
      const isBooked = false; 
      slots.push({
        id: `slot_${date}_${time.replace(':', '')}`,
        date,
        time,
        isBooked
      });
      counter++;
    });
  });

  return slots;
};
