export interface Formatted12HourTime {
  hour12: number;
  minute: string;
  periodEn: 'AM' | 'PM';
  periodAr: 'صباحاً' | 'مساءً';
}

export function parse24HourTime(time24: string): Formatted12HourTime {
  const match = time24.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) {
    return { hour12: 12, minute: '00', periodEn: 'AM', periodAr: 'صباحاً' };
  }
  const rawHour = Math.max(0, Math.min(23, Number(match[1])));
  const minute = match[2];
  const isPm = rawHour >= 12;
  const hour12 = rawHour % 12 === 0 ? 12 : rawHour % 12;
  return {
    hour12,
    minute,
    periodEn: isPm ? 'PM' : 'AM',
    periodAr: isPm ? 'مساءً' : 'صباحاً',
  };
}

export function format24To12En(time24: string): string {
  const { hour12, minute, periodEn } = parse24HourTime(time24);
  return `${hour12}:${minute} ${periodEn}`;
}

export function format24To12Ar(time24: string): string {
  const { hour12, minute, periodAr } = parse24HourTime(time24);
  return `${hour12}:${minute} ${periodAr}`;
}

export function formatTimeRange12En(start24: string, end24: string): string {
  return `${format24To12En(start24)} – ${format24To12En(end24)}`;
}

export function formatTimeRange12Ar(start24: string, end24: string): string {
  return `${format24To12Ar(start24)} – ${format24To12Ar(end24)}`;
}
