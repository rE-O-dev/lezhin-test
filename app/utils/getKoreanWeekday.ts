import { Weekday } from '../types/date';

export function getKoreanWeekday(weekday: Weekday, options?: { short?: boolean }): string {
  const labels: Record<Weekday, string> = {
    MON: '월요일',
    TUE: '화요일',
    WED: '수요일',
    THU: '목요일',
    FRI: '금요일',
    SAT: '토요일',
    SUN: '일요일',
  };

  const full = labels[weekday];
  return options?.short ? full.slice(0, 1) : full;
}
