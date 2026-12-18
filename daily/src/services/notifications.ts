import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { ReminderTime, ScheduledEntry, storage } from './storage';
import { getQuote, pickQuotes } from './quotes';

const CHANNEL_ID = 'daily-quote';
/** Rolling window of individually scheduled notifications (well under platform limits). */
export const DAYS_AHEAD = 30;

export type PermissionState = 'granted' | 'denied' | 'undetermined';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

async function ensureChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'Daily motivation',
    importance: Notifications.AndroidImportance.HIGH,
    lightColor: '#7C5CFC',
  });
}

export async function getPermission(): Promise<PermissionState> {
  const p = await Notifications.getPermissionsAsync();
  if (p.granted) return 'granted';
  return p.canAskAgain ? 'undetermined' : 'denied';
}

export async function requestPermission(): Promise<PermissionState> {
  await ensureChannel(); // Android 13+ needs the channel to exist before the prompt appears
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return 'granted';
  if (!current.canAskAgain) return 'denied';
  const res = await Notifications.requestPermissionsAsync();
  return res.granted ? 'granted' : 'denied';
}

const pad = (n: number) => String(n).padStart(2, '0');
const dateKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const currentTimeZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone ?? 'unknown';

/** Local wall-clock time on a given day, so daylight-saving shifts are handled by the Date object. */
function fireDate(day: Date, t: ReminderTime): Date {
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), t.hour, t.minute, 0, 0);
}

async function cancelEntries(entries: ScheduledEntry[]): Promise<void> {
  await Promise.all(entries.map((e) => Notifications.cancelScheduledNotificationAsync(e.notificationId).catch(() => undefined)));
}

/**
 * Brings the schedule to exactly one notification per day for the next DAYS_AHEAD days.
 * - Drops entries that already fired or were removed by the OS.
 * - Rebuilds everything if the time zone or the reminder time changed.
 * - Never creates two notifications for the same day.
 */
async function sync(time: ReminderTime, forceRebuild: boolean): Promise<number> {
  await ensureChannel();
  const tz = currentTimeZone();
  const savedTz = await storage.getTimeZone();
  const os = await Notifications.getAllScheduledNotificationsAsync();
  const osIds = new Set(os.map((n) => n.identifier));
  let schedule = await storage.getSchedule();
  let used = await storage.getUsedIds();

  // Anything the OS still holds that we do not track (e.g. interrupted run) is removed to avoid duplicates.
  const tracked = new Set(schedule.map((e) => e.notificationId));
  await Promise.all(os.filter((n) => !tracked.has(n.identifier)).map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)));

  const rebuild = forceRebuild || (savedTz !== null && savedTz !== tz);
  if (rebuild) {
    await cancelEntries(schedule);
    // Quotes that never reached the user go back into the unused pool.
    const releasing = new Set(schedule.filter((e) => osIds.has(e.notificationId)).map((e) => e.quoteId));
    used = used.filter((id) => !releasing.has(id));
    schedule = [];
  } else {
    schedule = schedule.filter((e) => osIds.has(e.notificationId));
  }

  const now = new Date();
  const have = new Set(schedule.map((e) => e.dateKey));
  const missing: { key: string; at: Date }[] = [];
  for (let i = 0; i <= DAYS_AHEAD; i++) {
    if (schedule.length + missing.length >= DAYS_AHEAD) break;
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const at = fireDate(day, time);
    if (at.getTime() <= now.getTime() + 5000 || have.has(dateKey(day))) continue;
    missing.push({ key: dateKey(day), at });
  }

  const { ids, used: newUsed } = pickQuotes(missing.length, used, schedule.map((e) => e.quoteId));
  const created: ScheduledEntry[] = [];
  try {
    for (let i = 0; i < missing.length && i < ids.length; i++) {
      const quote = getQuote(ids[i]);
      if (!quote) continue;
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: { title: 'Your daily motivation', body: quote.text, sound: false },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: missing[i].at, channelId: CHANNEL_ID },
      });
      created.push({ notificationId, dateKey: missing[i].key, quoteId: quote.id });
    }
  } finally {
    // Persist whatever was created, even on partial failure, so state always matches the OS.
    const all = [...schedule, ...created].sort((a, b) => a.dateKey.localeCompare(b.dateKey));
    const createdIds = new Set(created.map((e) => e.quoteId));
    const keepUsed = newUsed.filter((id) => createdIds.has(id) || !ids.includes(id));
    await storage.setSchedule(all);
    await storage.setUsedIds(keepUsed);
    await storage.setTimeZone(tz);
  }
  return schedule.length + created.length;
}

/** Called by the button: saves the time and rebuilds the schedule from scratch. */
export async function setDailyReminder(time: ReminderTime): Promise<number> {
  await storage.setTime(time);
  return sync(time, true);
}

/** Called on app start: tops up the rolling window without touching existing notifications. */
export async function replenishSchedule(): Promise<void> {
  const time = await storage.getTime();
  if (!time) return;
  if ((await getPermission()) !== 'granted') return;
  await sync(time, false);
}

export function formatTime(t: ReminderTime): string {
  const h12 = t.hour % 12 === 0 ? 12 : t.hour % 12;
  return `${h12}:${pad(t.minute)} ${t.hour < 12 ? 'AM' : 'PM'}`;
}
