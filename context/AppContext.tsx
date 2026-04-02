import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import type { UserProfile, OrderItem } from '@/constants/data';
import * as Storage from '@/utils/storage';

interface AppState {
  isDark: boolean;
  toggleTheme: () => void;
  onboardingDone: boolean;
  completeOnboarding: () => Promise<void>;
  profile: UserProfile | null;
  setProfile: (p: UserProfile) => Promise<void>;
  removeProfile: () => Promise<void>;
  orders: OrderItem[];
  addOrder: (item: OrderItem) => void;
  removeOrder: (index: number) => void;
  updateOrder: (index: number, item: OrderItem) => void;
  clearAllOrders: () => void;
  isLoading: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const AppContext = createContext<AppState>({} as AppState);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(false);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const [done, storedProfile, storedOrders, darkPref] = await Promise.all([
        Storage.isOnboardingComplete(),
        Storage.getProfile(),
        Storage.getOrders(),
        Storage.getDarkMode(),
      ]);
      setOnboardingDone(done);
      setProfileState(storedProfile);
      setOrders(storedOrders.map((o) => ({ ...o, quantity: Math.max(1, o.quantity ?? 1) })));
      setIsDark(darkPref !== null ? darkPref : systemScheme === 'dark');
      setIsLoading(false);
    })();
  }, [systemScheme]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      Storage.setDarkMode(next);
      return next;
    });
  }, []);

  const completeOnboarding = useCallback(async () => {
    await Storage.setOnboardingComplete();
    setOnboardingDone(true);
  }, []);

  const setProfile = useCallback(async (p: UserProfile) => {
    setProfileState(p);
    await Storage.saveProfile(p);
  }, []);

  const removeProfile = useCallback(async () => {
    setProfileState(null);
    await Storage.deleteProfile();
  }, []);

  const addOrder = useCallback((item: OrderItem) => {
    setOrders((prev) => {
      const existingIndex = prev.findIndex((o) => o.serviceId === item.serviceId);
      let next: OrderItem[];
      if (existingIndex >= 0) {
        next = [...prev];
        const existing = next[existingIndex];
        next[existingIndex] = {
          ...existing,
          quantity: Math.max(1, (existing.quantity ?? 1) + 1),
        };
      } else {
        next = [...prev, { ...item, quantity: Math.max(1, item.quantity ?? 1) }];
      }
      Storage.saveOrders(next);
      return next;
    });
  }, []);

  const removeOrder = useCallback((index: number) => {
    setOrders((prev) => {
      const next = prev.filter((_, i) => i !== index);
      Storage.saveOrders(next);
      return next;
    });
  }, []);

  const updateOrder = useCallback((index: number, item: OrderItem) => {
    setOrders((prev) => {
      const next = [...prev];
      next[index] = item;
      Storage.saveOrders(next);
      return next;
    });
  }, []);

  const clearAllOrders = useCallback(() => {
    setOrders([]);
    Storage.clearOrders();
  }, []);

  return (
    <AppContext.Provider
      value={{
        isDark,
        toggleTheme,
        onboardingDone,
        completeOnboarding,
        profile,
        setProfile,
        removeProfile,
        orders,
        addOrder,
        removeOrder,
        updateOrder,
        clearAllOrders,
        isLoading,
        drawerOpen,
        setDrawerOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
