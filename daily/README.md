# MorningSpark

One screen, one job: pick a time and get a fresh motivational quote notification every morning. Fully offline. No backend, accounts or APIs.

## Run
```bash
npm install
npx expo start            # scan the QR with Expo Go, or press "a" for an Android emulator
```
Notifications are most reliable in a real build (see APK below); Expo Go on Android can restrict them.

## Build an APK for testing
```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview     # downloads an installable .apk when finished
```
Local alternative (needs Android Studio + JDK 17): `npx expo prebuild -p android && npx expo run:android --variant release`

## How it works
- `src/data/quotes.json` has 372 unique original quotes (8 categories). `scripts/build_quotes.py` regenerates it and fails on duplicates.
- `src/services/notifications.ts` schedules one notification per day for the next 30 days, each with a different quote (a repeating daily trigger cannot change its text).
- `src/services/quotes.ts` picks only unused quotes; after all 372 are used the cycle resets.
- `src/services/storage.ts` keeps the time, used quote IDs, the schedule and the time zone in AsyncStorage.
- Pressing the button cancels everything and reschedules from the new time (no duplicates). On every app open the window is topped up to 30 days and any untracked or stale notifications are cleaned up.
- Time zone changes are detected on open and the schedule is rebuilt. Times are built from local wall-clock time, so daylight-saving shifts are handled.

## Limitations
- Local notifications only fire for the days already scheduled. If the app is not opened for 30 days, the reminders stop until it is opened again. Opening it any time within the window extends it.
- Time zone or clock changes while the app is closed take effect the next time it opens.
- Some phone brands (Xiaomi, Oppo, Vivo, Huawei, Samsung power saving) may delay or kill alarms. Exempt the app from battery optimisation if reminders arrive late.
- Android 13+ asks for notification permission at first use. If denied, the app shows a link to the system settings.
- Android may delay delivery slightly unless exact alarms are allowed; the reminder still arrives, usually within a few minutes.
