import { CompletedSession } from '../types/workout';

export interface AutoStreakInfo {
  currentStreak: number;
  longestStreak: number;
  trainedToday: boolean;
  uniqueDaysCount: number;
}

export const toLocalDateKey = (input: string | Date): string => {
  const d = typeof input === 'string' ? new Date(input) : input;
  if (Number.isNaN(d.getTime())) return '';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const addDaysToKey = (dateKey: string, deltaDays: number): string => {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  return toLocalDateKey(dt);
};

export const computeAutoStreak = (
  completedSessions: CompletedSession[]
): AutoStreakInfo => {
  const dateSet = new Set<string>();
  completedSessions.forEach((s) => {
    const key = toLocalDateKey(s.completedAt);
    if (key) dateSet.add(key);
  });

  if (dateSet.size === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      trainedToday: false,
      uniqueDaysCount: 0,
    };
  }

  const todayKey = toLocalDateKey(new Date());
  const yesterdayKey = addDaysToKey(todayKey, -1);
  const trainedToday = dateSet.has(todayKey);

  // Tính chuỗi streak hiện tại (tính từ hôm nay nếu đã tập, hoặc từ hôm qua nếu hôm nay chưa tập)
  let currentStreak = 0;
  let cursor = trainedToday ? todayKey : dateSet.has(yesterdayKey) ? yesterdayKey : '';
  while (cursor && dateSet.has(cursor)) {
    currentStreak += 1;
    cursor = addDaysToKey(cursor, -1);
  }

  // Tính chuỗi dài nhất trong lịch sử
  const sortedKeys = Array.from(dateSet).sort();
  let longestStreak = 0;
  let running = 0;
  let prevKey = '';
  for (const key of sortedKeys) {
    if (prevKey && addDaysToKey(prevKey, 1) === key) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > longestStreak) longestStreak = running;
    prevKey = key;
  }

  return {
    currentStreak,
    longestStreak,
    trainedToday,
    uniqueDaysCount: dateSet.size,
  };
};

export interface DayMatrixItem {
  iso: string;
  label: string;
  count: number;
  active: boolean;
}

export const getLast14DaysMatrix = (
  completedSessions: CompletedSession[]
): DayMatrixItem[] => {
  const countByDay: Record<string, number> = {};
  completedSessions.forEach((s) => {
    const key = toLocalDateKey(s.completedAt);
    if (key) {
      countByDay[key] = (countByDay[key] || 0) + 1;
    }
  });

  return Array.from({ length: 14 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - idx));
    const iso = toLocalDateKey(d);
    const dayNum = String(d.getDate()).padStart(2, '0');
    const monthNum = String(d.getMonth() + 1).padStart(2, '0');
    const count = countByDay[iso] || 0;
    return {
      iso,
      label: `${dayNum}/${monthNum}`,
      count,
      active: count > 0,
    };
  });
};

