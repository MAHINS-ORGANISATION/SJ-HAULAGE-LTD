import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';

export default function SettingsScreen() {
  const { isDark, toggleTheme } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = isDark ? Colors.dark : Colors.light;

  type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];
  const settingsSections: {
    title: string;
    items: { icon: IoniconsName; label: string; subtitle: string; color: string; action?: () => void; route?: string; toggle?: boolean; toggleValue?: boolean; onToggle?: () => void }[];
  }[] = [
    {
      title: 'Appearance',
      items: [
        {
          icon: isDark ? 'moon' : 'sunny-outline',
          label: 'Dark Mode',
          subtitle: isDark ? 'Dark theme is active' : 'Light theme is active',
          color: isDark ? '#8B5CF6' : '#F59E0B',
          toggle: true,
          toggleValue: isDark,
          onToggle: toggleTheme,
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          icon: 'person-outline',
          label: 'Profile',
          subtitle: 'Manage your profile information',
          color: '#F97316',
          route: '/profile',
        },
      ],
    },
    {
      title: 'About',
      items: [
        {
          icon: 'shield-checkmark-outline',
          label: 'Privacy Policy',
          subtitle: 'Read our privacy policy',
          color: '#10B981',
          route: '/privacy-policy',
        },
        {
          icon: 'information-circle-outline',
          label: 'App Info',
          subtitle: 'Version and app details',
          color: '#0EA5E9',
          route: '/app-info',
        },
      ],
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 12) + Spacing.md }}
      >
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <TouchableOpacity style={[styles.backButton, { backgroundColor: colors.surfaceVariant }]} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.themePreview}>
          <Animated.View entering={FadeInDown.duration(400)}>
            <View style={[styles.previewCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.md]}>
              <View style={styles.previewContent}>
                <View
                  style={[
                    styles.previewIconWrap,
                    { backgroundColor: isDark ? '#312E81' : '#FEF3C7' },
                  ]}
                >
                  <Ionicons
                    name={isDark ? 'moon' : 'sunny'}
                    size={28}
                    color={isDark ? '#C4B5FD' : '#D97706'}
                  />
                </View>
                <View style={styles.previewText}>
                  <Text style={[styles.previewTitle, { color: colors.text }]}>
                    {isDark ? 'Dark Mode' : 'Light Mode'}
                  </Text>
                  <Text style={[styles.previewSubtitle, { color: colors.textSecondary }]}>
                    {isDark ? 'Easy on the eyes at night' : 'Bright and clear for daytime'}
                  </Text>
                </View>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#E2E8F0', true: `${Colors.primary}60` }}
                thumbColor={isDark ? Colors.primary : '#fff'}
              />
            </View>
          </Animated.View>
        </View>

        {settingsSections.map((section, si) => (
          <Animated.View key={section.title} entering={FadeInDown.delay(100 + si * 80).duration(400)}>
            <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>{section.title}</Text>
            <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
              {section.items.map((item, i) => (
                <TouchableOpacity
                  key={item.label}
                  style={[styles.settingItem, i < section.items.length - 1 && { borderBottomColor: colors.borderLight, borderBottomWidth: StyleSheet.hairlineWidth }]}
                  onPress={item.route ? () => router.push(item.route as any) : item.action}
                  activeOpacity={item.toggle ? 1 : 0.6}
                  disabled={item.toggle}
                >
                  <View style={[styles.settingIcon, { backgroundColor: `${item.color}15` }]}>
                    <Ionicons name={item.icon} size={20} color={item.color} />
                  </View>
                  <View style={styles.settingText}>
                    <Text style={[styles.settingLabel, { color: colors.text }]}>{item.label}</Text>
                    <Text style={[styles.settingSub, { color: colors.textSecondary }]}>{item.subtitle}</Text>
                  </View>
                  {item.toggle ? (
                    <Switch
                      value={item.toggleValue}
                      onValueChange={item.onToggle}
                      trackColor={{ false: '#E2E8F0', true: `${Colors.primary}60` }}
                      thumbColor={item.toggleValue ? Colors.primary : '#fff'}
                    />
                  ) : (
                    <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { ...Typography.h2 },
  themePreview: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  previewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
  },
  previewContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  previewIconWrap: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    marginRight: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewText: { flex: 1 },
  previewTitle: { ...Typography.h4, marginBottom: 2 },
  previewSubtitle: { ...Typography.caption },
  sectionTitle: {
    ...Typography.label,
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  sectionCard: {
    marginHorizontal: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingText: { flex: 1, marginLeft: Spacing.md },
  settingLabel: { ...Typography.bodyMedium },
  settingSub: { ...Typography.caption, marginTop: 1 },
});
