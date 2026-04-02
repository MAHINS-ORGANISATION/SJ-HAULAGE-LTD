import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import { COMPANY_INFO } from '@/constants/data';
import { useTabScreenBottomPadding } from '@/hooks/useTabScreenBottomPadding';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];
interface MenuItem {
  icon: IoniconsName;
  label: string;
  subtitle: string;
  route: string;
  color: string;
}

const menuSections: { title: string; items: MenuItem[] }[] = [
  {
    title: 'Account',
    items: [
      { icon: 'person-outline', label: 'Profile', subtitle: 'Manage your profile', route: '/profile', color: '#F97316' },
      { icon: 'settings-outline', label: 'Settings', subtitle: 'Dark mode & preferences', route: '/settings', color: '#3B82F6' },
    ],
  },
  {
    title: 'Discover',
    items: [
      { icon: 'newspaper-outline', label: 'Blog', subtitle: 'Industry insights & news', route: '/blog', color: '#8B5CF6' },
      { icon: 'mail-outline', label: 'Contact', subtitle: 'Email & working hours', route: '/contact', color: '#14B8A6' },
      { icon: 'grid-outline', label: 'All Services', subtitle: 'Browse our full range', route: '/services', color: '#F97316' },
    ],
  },
  {
    title: 'Legal & Info',
    items: [
      { icon: 'shield-checkmark-outline', label: 'Privacy Policy', subtitle: 'How we protect your data', route: '/privacy-policy', color: '#10B981' },
      { icon: 'information-circle-outline', label: 'App Info', subtitle: 'Version & app details', route: '/app-info', color: '#0EA5E9' },
    ],
  },
];

export default function MoreScreen() {
  const { isDark, profile } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = isDark ? Colors.dark : Colors.light;
  const tabBottomPad = useTabScreenBottomPadding();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces
        contentContainerStyle={{ paddingBottom: tabBottomPad }}
      >
        <View style={{ paddingTop: insets.top + 12, paddingHorizontal: Spacing.xl }}>
          <Text style={[styles.pageTitle, { color: colors.text }]}>More</Text>
        </View>

        <Animated.View entering={FadeInDown.delay(50).duration(400)}>
          <TouchableOpacity
            style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}
            onPress={() => router.push('/profile')}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={isDark ? ['#162032', '#1E2D42'] : ['#0B1D35', '#1E2D42']}
              style={styles.profileGradient}
            >
              <View style={styles.profileAvatar}>
                <Ionicons name="person" size={26} color="#F1F5F9" />
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{profile?.name || 'Create Profile'}</Text>
                <Text style={styles.profileSub}>
                  {profile?.email || 'Set up your account to get started'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.5)" />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {menuSections.map((section, si) => (
          <Animated.View key={section.title} entering={FadeInDown.delay(100 + si * 80).duration(400)}>
            <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>{section.title}</Text>
            <View style={[styles.menuGroup, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
              {section.items.map((item, i) => (
                <TouchableOpacity
                  key={item.route}
                  style={[styles.menuItem, i < section.items.length - 1 && { borderBottomColor: colors.borderLight, borderBottomWidth: StyleSheet.hairlineWidth }]}
                  onPress={() => router.push(item.route as any)}
                  activeOpacity={0.6}
                >
                  <View style={[styles.menuIcon, { backgroundColor: `${item.color}15` }]}>
                    <Ionicons name={item.icon} size={20} color={item.color} />
                  </View>
                  <View style={styles.menuText}>
                    <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
                    <Text style={[styles.menuSub, { color: colors.textSecondary }]}>{item.subtitle}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        ))}

        <Animated.View entering={FadeInDown.delay(400).duration(400)}>
          <View style={[styles.appBrand, { backgroundColor: colors.surfaceVariant }]}>
            <View style={styles.brandIconWrap}>
              <Ionicons name="cube-outline" size={32} color={Colors.primary} />
            </View>
            <Text style={[styles.brandName, { color: colors.text }]}>{COMPANY_INFO.appName}</Text>
            <Text style={[styles.brandCompany, { color: colors.textSecondary }]}>
              by {COMPANY_INFO.name}
            </Text>
            <Text style={[styles.brandVersion, { color: colors.textTertiary }]}>
              Version {COMPANY_INFO.version}
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  pageTitle: { ...Typography.h1, marginBottom: Spacing.lg },
  profileCard: {
    marginHorizontal: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: Spacing.xl,
  },
  profileGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  profileAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: { flex: 1, marginLeft: Spacing.lg },
  profileName: { ...Typography.h4, color: '#F1F5F9', marginBottom: 2 },
  profileSub: { ...Typography.caption, color: '#94A3B8' },
  sectionTitle: {
    ...Typography.label,
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  menuGroup: {
    marginHorizontal: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuText: { flex: 1, marginLeft: Spacing.md },
  menuLabel: { ...Typography.bodyMedium },
  menuSub: { ...Typography.caption, marginTop: 1 },
  appBrand: {
    marginHorizontal: Spacing.xl,
    padding: Spacing['2xl'],
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  brandIconWrap: {
    width: 72,
    height: 72,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
    backgroundColor: `${Colors.primary}18`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: { ...Typography.h3, marginBottom: 2 },
  brandCompany: { ...Typography.caption, marginBottom: 4 },
  brandVersion: { ...Typography.small },
});
