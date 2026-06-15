import { differenceInCalendarDays, format, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';

export function formatDeadline(iso: string): string {
  try {
    return format(parseISO(iso), 'd MMM yyyy', { locale: ru });
  } catch {
    return iso;
  }
}

export function daysLeft(iso: string): number {
  try {
    return differenceInCalendarDays(parseISO(iso), new Date());
  } catch {
    return 0;
  }
}

// Тон бейджа дедлайна: <=7 дней красный, <=21 янтарный, иначе зелёный
export function deadlineTone(iso: string): 'red' | 'amber' | 'green' {
  const d = daysLeft(iso);
  if (d <= 7) return 'red';
  if (d <= 21) return 'amber';
  return 'green';
}
