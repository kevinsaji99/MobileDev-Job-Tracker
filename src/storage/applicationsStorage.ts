import AsyncStorage from "@react-native-async-storage/async-storage";
import { Application } from "../schemas/applicationSchema";

// the only file that touches AsyncStorage. It only stores strings, so the list goes through JSON

// the whole list lives under one key
const STORAGE_KEY = "applications";

// always returns an array and never throws, so a first launch or bad data can't crash the app
export async function loadApplications(): Promise<Application[]> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);

    // null on first launch (nothing saved yet), so check before JSON.parse
    if (saved === null) {
      return [];
    }

    const parsed = JSON.parse(saved);

    // ignore saved data that isn't a list instead of crashing on it later
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed;
  } catch {
    // storage error or bad JSON: start with an empty list
    return [];
  }
}

// no try/catch on purpose: the form screen catches it and shows "Couldn't save"
export async function saveApplications(list: Application[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
