import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, SafeAreaView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { storage } from './src/services/storage';
import { formatTime, getPermission, replenishSchedule, requestPermission, setDailyReminder, DAYS_AHEAD } from './src/services/notifications';

const PURPLE = '#7C5CFC';
const INK = '#2B2350';

type Message = { kind: 'success' | 'error'; text: string; settings?: boolean } | null;

function toDate(hour: number, minute: number): Date {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  return d;
}

export default function App() {
  const { width } = useWindowDimensions();
  const [time, setTime] = useState<Date>(() => toDate(8, 0));
  const [hasSavedTime, setHasSavedTime] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message>(null);

  // On start: restore the saved time, check permission and top up the rolling schedule.
  useEffect(() => {
    (async () => {
      try {
        const saved = await storage.getTime();
        if (saved) {
          setTime(toDate(saved.hour, saved.minute));
          setHasSavedTime(true);
          const permission = await getPermission();
          if (permission === 'granted') {
            await replenishSchedule();
            setMessage({ kind: 'success', text: `Your reminder is active for ${formatTime(saved)} every day.` });
          } else {
            setMessage({ kind: 'error', text: 'Notifications are turned off, so your reminder cannot reach you.', settings: true });
          }
        }
      } catch {
        setMessage({ kind: 'error', text: 'Something went wrong while loading your reminder. Please set it again.' });
      }
    })();
  }, []);

  const onPick = useCallback((event: DateTimePickerEvent, date?: Date) => {
    setShowPicker(false);
    if (event.type === 'set' && date) {
      setTime(date);
      setMessage(null);
    }
  }, []);

  const onSetReminder = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    setMessage(null);
    try {
      const permission = await requestPermission();
      if (permission !== 'granted') {
        setMessage({ kind: 'error', text: 'Please allow notifications so we can send your daily motivation.', settings: true });
        return;
      }
      const chosen = { hour: time.getHours(), minute: time.getMinutes() };
      await setDailyReminder(chosen);
      setHasSavedTime(true);
      setMessage({
        kind: 'success',
        text: `All set! A fresh quote will arrive every day at ${formatTime(chosen)}. The next ${DAYS_AHEAD} days are scheduled.`,
      });
    } catch {
      setMessage({ kind: 'error', text: 'We could not schedule your reminder. Please try again.' });
    } finally {
      setBusy(false);
    }
  }, [busy, time]);

  const cardWidth = Math.min(width - 40, 440);
  const selected = formatTime({ hour: time.getHours(), minute: time.getMinutes() });

  return (
    <LinearGradient colors={['#F3ECFF', '#FFFFFF', '#E8DDFF']} style={styles.flex} start={{ x: 0.1, y: 0 }} end={{ x: 0.9, y: 1 }}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.flex}>
        <View style={styles.content}>
          <View style={styles.brand}>
            <LinearGradient colors={['#9B84FF', PURPLE]} style={styles.logo}>
              <View style={styles.logoRing}>
                <View style={styles.logoDot} />
              </View>
            </LinearGradient>
            <Text style={styles.brandName}>
              Morning<Text style={styles.brandAccent}>Spark</Text>
            </Text>
          </View>

          <View style={styles.hero}>
            <Text style={styles.heading}>Start Your Day With Positivity</Text>
            <Text style={styles.subtitle}>A little motivation can make a big difference.</Text>
          </View>

          <View style={[styles.card, { width: cardWidth }]}>
            <Text style={styles.cardLabel}>{hasSavedTime ? 'Your reminder time' : 'Choose your reminder time'}</Text>
            <Pressable
              onPress={() => setShowPicker(true)}
              accessibilityRole="button"
              accessibilityLabel={`Selected time ${selected}. Tap to change.`}
              style={({ pressed }) => [styles.timeBox, pressed && styles.pressed]}
            >
              <Text style={styles.timeText}>{selected}</Text>
              <Text style={styles.timeHint}>Tap to change</Text>
            </Pressable>

            <Pressable
              onPress={onSetReminder}
              disabled={busy}
              accessibilityRole="button"
              style={({ pressed }) => [styles.button, pressed && styles.pressed, busy && styles.disabled]}
            >
              {busy ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Set My Daily Reminder</Text>}
            </Pressable>

            {message && (
              <View style={[styles.message, message.kind === 'success' ? styles.messageOk : styles.messageErr]}>
                <Text style={[styles.messageText, message.kind === 'error' && { color: '#8A2A4B' }]}>{message.text}</Text>
                {message.settings && (
                  <Pressable onPress={() => Linking.openSettings()} accessibilityRole="link">
                    <Text style={styles.link}>Open notification settings</Text>
                  </Pressable>
                )}
              </View>
            )}
          </View>
        </View>

        {showPicker && <DateTimePicker value={time} mode="time" is24Hour={false} onChange={onPick} />}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20, paddingVertical: 24 },
  brand: { flexDirection: 'row', alignItems: 'center', marginBottom: 32 },
  logo: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  logoRing: { width: 20, height: 20, borderRadius: 10, borderWidth: 2.5, borderColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  logoDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#FFFFFF' },
  brandName: { fontSize: 22, fontWeight: '700', color: INK, letterSpacing: -0.3 },
  brandAccent: { color: PURPLE },
  hero: { alignItems: 'center', marginBottom: 28, maxWidth: 420 },
  heading: { fontSize: 30, lineHeight: 38, fontWeight: '800', color: INK, textAlign: 'center', letterSpacing: -0.5 },
  subtitle: { fontSize: 16, lineHeight: 24, color: '#6B6390', textAlign: 'center', marginTop: 10 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 22,
    shadowColor: '#5B3FD1',
    shadowOpacity: 0.12,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  cardLabel: { fontSize: 13, fontWeight: '700', color: '#8A82AE', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 },
  timeBox: { backgroundColor: '#F5F1FF', borderRadius: 20, paddingVertical: 22, alignItems: 'center', marginBottom: 18 },
  timeText: { fontSize: 44, fontWeight: '800', color: PURPLE, letterSpacing: 0.5 },
  timeHint: { fontSize: 13, color: '#8A82AE', marginTop: 4 },
  button: { backgroundColor: PURPLE, borderRadius: 18, height: 56, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.7 },
  message: { marginTop: 16, borderRadius: 14, padding: 14 },
  messageOk: { backgroundColor: '#EEF8F1' },
  messageErr: { backgroundColor: '#FFF0F4' },
  messageText: { fontSize: 14, lineHeight: 20, color: '#245B3A' },
  link: { marginTop: 8, fontSize: 14, fontWeight: '700', color: PURPLE },
});
