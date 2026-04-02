import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  ScrollView,
  useWindowDimensions,
  Platform,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import { COMPANY_INFO } from '@/constants/data';
import { LinearGradient } from 'expo-linear-gradient';

const drawerItems = [
  { icon: 'person-outline' as const, label: 'Profile', route: '/profile' },
  { icon: 'settings-outline' as const, label: 'Settings', route: '/settings' },
  { icon: 'mail-outline' as const, label: 'Contact', route: '/contact' },
  { icon: 'shield-checkmark-outline' as const, label: 'Privacy Policy', route: '/privacy-policy' },
  { icon: 'information-circle-outline' as const, label: 'App Info', route: '/app-info' },
];

export default function CustomDrawer() {
  const { isDark, profile, drawerOpen, setDrawerOpen } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const drawerWidth = windowWidth * 0.82;
  const colors = isDark ? Colors.dark : Colors.light;

  const openProgress = useSharedValue(0);

  useEffect(() => {
    openProgress.value = withTiming(drawerOpen ? 1 : 0, {
      duration: 320,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    });
  }, [drawerOpen, openProgress]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(openProgress.value, [0, 1], [0, 0.55], Extrapolation.CLAMP),
  }));

  const drawerStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      openProgress.value,
      [0, 1],
      [-drawerWidth - 24, 0],
      Extrapolation.CLAMP
    );
    return { transform: [{ translateX }] };
  }, [drawerWidth]);

  const navigate = (route: string) => {
    setDrawerOpen(false);
    setTimeout(() => router.push(route as any), 280);
  };

  return (
    <View
      style={[styles.overlayRoot, { pointerEvents: drawerOpen ? 'auto' : 'none' }]}
      collapsable={false}
    >
      {/* Full-screen tap target behind drawer; dimming layer must not steal touches */}
      <Pressable
        style={styles.backdropPressable}
        onPress={() => setDrawerOpen(false)}
        accessibilityRole="button"
        accessibilityLabel="Close menu"
      >
        <Animated.View style={[styles.backdropDim, backdropStyle, { pointerEvents: 'none' }]} />
      </Pressable>

      <Animated.View
        style={[
          styles.drawer,
          drawerStyle,
          {
            width: drawerWidth,
            backgroundColor: colors.surface,
            paddingTop: insets.top,
            elevation: Platform.OS === 'android' ? 24 : 0,
          },
        ]}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces={false}
          contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 12) }}
        >
          <LinearGradient
            colors={isDark ? ['#162032', '#1E2D42'] : ['#0B1D35', '#1E2D42']}
            style={styles.header}
          >
            <View style={styles.avatarContainer}>
              <Ionicons name="person" size={32} color="#F1F5F9" />
            </View>
            <Text style={styles.headerName}>
              {profile?.name || 'Welcome, Guest'}
            </Text>
            <Text style={styles.headerEmail}>
              {profile?.email || 'Tap Profile to get started'}
            </Text>
          </LinearGradient>

          <View style={styles.menuSection}>
            {drawerItems.map((item) => (
              <TouchableOpacity
                key={item.route}
                style={[styles.menuItem, { borderBottomColor: colors.borderLight }]}
                onPress={() => navigate(item.route)}
                activeOpacity={0.6}
              >
                <View style={[styles.menuIconBg, { backgroundColor: colors.surfaceVariant }]}>
                  <Ionicons name={item.icon} size={20} color={Colors.primary} />
                </View>
                <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
              </TouchableOpacity>
            ))}
          </View>

          <View style={[styles.footerCard, { backgroundColor: colors.surfaceVariant }]}>
            <Text style={[styles.footerBrand, { color: colors.text }]}>{COMPANY_INFO.appName}</Text>
            <Text style={[styles.footerCompany, { color: colors.textSecondary }]}>
              by {COMPANY_INFO.name}
            </Text>
            <Text style={[styles.footerVersion, { color: colors.textTertiary }]}>
              Version {COMPANY_INFO.version}
            </Text>
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlayRoot: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100000,
    elevation: 100,
  },
  backdropPressable: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  backdropDim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  drawer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 1,
    ...Shadows.xl,
  },
  header: {
    padding: Spacing['2xl'],
    paddingTop: Spacing['3xl'],
    paddingBottom: Spacing['3xl'],
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  headerName: {
    ...Typography.h3,
    color: '#F1F5F9',
    marginBottom: 2,
  },
  headerEmail: {
    ...Typography.caption,
    color: '#94A3B8',
  },
  menuSection: {
    paddingVertical: Spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  menuIconBg: {
    width: 38,
    height: 38,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.lg,
  },
  menuLabel: {
    ...Typography.bodyMedium,
    flex: 1,
  },
  footerCard: {
    margin: Spacing.xl,
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  footerBrand: {
    ...Typography.h4,
    marginBottom: 2,
  },
  footerCompany: {
    ...Typography.caption,
    marginBottom: 4,
  },
  footerVersion: {
    ...Typography.small,
  },
});
