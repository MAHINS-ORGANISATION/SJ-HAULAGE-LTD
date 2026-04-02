import { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SplashScreen, Stack, useRouter, useSegments } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from '@/context/AppContext';
import CustomDrawer from '@/components/CustomDrawer';
import { Colors } from '@/constants/theme';

void SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { isDark, onboardingDone, isLoading } = useApp();
  const router = useRouter();
  const segments = useSegments();
  const colors = isDark ? Colors.dark : Colors.light;

  useEffect(() => {
    if (isLoading) return;
    SplashScreen.hideAsync();

    const inOnboarding = segments[0] === 'onboarding';
    if (!onboardingDone && !inOnboarding) {
      router.replace('/onboarding');
    } else if (onboardingDone && inOnboarding) {
      router.replace('/');
    }
  }, [isLoading, onboardingDone, segments, router]);

  if (isLoading) return null;

  return (
    <View style={styles.root}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="service-details" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="order-summary" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="profile" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="privacy-policy" />
        <Stack.Screen name="app-info" />
        <Stack.Screen name="contact" />
        <Stack.Screen name="blog-details" />
      </Stack>
      <CustomDrawer />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProvider>
          <RootNavigator />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
