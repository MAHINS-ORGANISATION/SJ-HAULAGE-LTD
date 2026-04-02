import AsyncStorage from '@react-native-async-storage/async-storage';
import type { UserProfile, OrderItem } from '@/constants/data';

const KEYS = {
  ONBOARDING: '@haulix_onboarding_complete',
  PROFILE: '@haulix_user_profile',
  ORDERS: '@haulix_orders',
  DARK_MODE: '@haulix_dark_mode',
};

export async function isOnboardingComplete(): Promise<boolean> {
  try {
    const value = await AsyncStorage.getItem(KEYS.ONBOARDING);
    return value === 'true';
  } catch {
    return false;
  }
}

export async function setOnboardingComplete(): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.ONBOARDING, 'true');
  } catch {
    /* noop */
  }
}

export async function getProfile(): Promise<UserProfile | null> {
  try {
    const json = await AsyncStorage.getItem(KEYS.PROFILE);
    return json ? JSON.parse(json) : null;
  } catch {
    return null;
  }
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  } catch {
    /* noop */
  }
}

export async function deleteProfile(): Promise<void> {
  try {
    await AsyncStorage.removeItem(KEYS.PROFILE);
  } catch {
    /* noop */
  }
}

export async function getOrders(): Promise<OrderItem[]> {
  try {
    const json = await AsyncStorage.getItem(KEYS.ORDERS);
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
}

export async function saveOrders(orders: OrderItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
  } catch {
    /* noop */
  }
}

export async function clearOrders(): Promise<void> {
  try {
    await AsyncStorage.removeItem(KEYS.ORDERS);
  } catch {
    /* noop */
  }
}

export async function getDarkMode(): Promise<boolean | null> {
  try {
    const value = await AsyncStorage.getItem(KEYS.DARK_MODE);
    return value === null ? null : value === 'true';
  } catch {
    return null;
  }
}

export async function setDarkMode(enabled: boolean): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.DARK_MODE, String(enabled));
  } catch {
    /* noop */
  }
}
