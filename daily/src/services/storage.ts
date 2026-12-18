import AsyncStorage from '@react-native-async-storage/async-storage';

export type ReminderTime = { hour: number; minute: number };

/** One future notification we scheduled, so we can verify and replenish it later. */
export type ScheduledEntry = { notificationId: string; dateKey: string; quoteId: string };

const KEYS = {
  time: '@dailyquote/time',
  used: '@dailyquote/usedQuoteIds',
  schedule: '@dailyquote/schedule',
  timeZone: '@dailyquote/timeZone',
} as const;

async function read<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

async function write(key: string, value: unknown): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getTime: () => read<ReminderTime | null>(KEYS.time, null),
  setTime: (t: ReminderTime) => write(KEYS.time, t),
  getUsedIds: () => read<string[]>(KEYS.used, []),
  setUsedIds: (ids: string[]) => write(KEYS.used, ids),
  getSchedule: () => read<ScheduledEntry[]>(KEYS.schedule, []),
  setSchedule: (s: ScheduledEntry[]) => write(KEYS.schedule, s),
  getTimeZone: () => read<string | null>(KEYS.timeZone, null),
  setTimeZone: (tz: string) => write(KEYS.timeZone, tz),
};
