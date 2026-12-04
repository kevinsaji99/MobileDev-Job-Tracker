# Job Tracker

CPRG 303 Assignment 3. A React Native (Expo, TypeScript) app for tracking job applications.
Add an application, move it from Applied to Interview to Offer or Rejected, filter the list
by status, and see a count per status. Everything is saved on the phone and survives a relaunch.

## Run it

```bash
npm install
npx expo start
```

Press `a` to open it in the Android emulator, or scan the QR code with Expo Go on a phone.
If the phone is on a different network, use `npx expo start --tunnel`.

## Folder structure

- `src/app/`: screens (Expo Router). `index.tsx` is the list; `application/[id].tsx` is the add/edit form.
- `src/components/`: the form, field, status picker, card, filter bar and summary.
- `src/schemas/`: the Zod schema, including the six cross-field rules.
- `src/storage/`: the only file that reads or writes AsyncStorage.
- `src/context/`: the shared list of applications, used by every screen.
- `src/constants/`: statuses and their colours, plus the shared theme.

## Libraries

- `react-hook-form`
- `zod`
- `@hookform/resolvers`
- `@react-native-async-storage/async-storage`

Tested on: Android emulator (Expo Go)

## Known limitations

- Dates are only checked for the YYYY-MM-DD format, so impossible dates such as 2026-02-31 are accepted.
- A cross-field error on one field can stay visible until that field is edited or Save is pressed
  again. This is a trade-off of the "onTouched" validation mode.
