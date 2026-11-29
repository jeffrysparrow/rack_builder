export const MAX_WINDOW_WEEKS = 8;
export const WINDOW_HORIZON_DAYS = 366;
export const DELIVERY_TIME_PATTERN = '([01][0-9]|2[0-3]):[0-5][0-9]';

export function shiftDeliveryDate(date: string, days: number) {
  const day = new Date(date + 'T00:00:00Z');
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
}
