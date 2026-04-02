import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Gradients } from '@/constants/theme';
import { COMPANY_INFO } from '@/constants/data';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

export default function AppInfoScreen() {
  const { isDark } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = isDark ? Colors.dark : Colors.light;

  const features: { icon: IoniconsName; title: string; desc: string }[] = [
    { icon: 'bus-outline', title: '12 Freight Services', desc: 'Comprehensive transport solutions' },
    { icon: 'document-text-outline', title: 'PDF Confirmations', desc: 'Instant order documentation' },
    { icon: 'moon-outline', title: 'Dark Mode', desc: 'Comfortable viewing anytime' },
    { icon: 'shield-checkmark-outline', title: 'Zero Data Collection', desc: 'Complete privacy guaranteed' },
    { icon: 'newspaper-outline', title: 'Industry Blog', desc: 'Latest freight insights' },
    { icon: 'flash-outline', title: 'Fast & Smooth', desc: 'Optimised performance' },
  ];

  const techInfo = [
    { label: 'App Name', value: COMPANY_INFO.appName },
    { label: 'Version', value: COMPANY_INFO.version },
    { label: 'Platform', value: 'React Native (Expo)' },
    { label: 'Developer', value: COMPANY_INFO.name },
    { label: 'Data Collection', value: 'None' },
    { label: 'Permissions', value: 'None required' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 12) + Spacing.md }}
      >
        <LinearGradient
          colors={isDark ? [...Gradients.heroDark] : [...Gradients.hero]}
          style={[styles.hero, { paddingTop: insets.top + 12 }]}
        >
          <View style={styles.heroNav}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.heroNavTitle}>App Info</Text>
            <View style={{ width: 40 }} />
          </View>
          <Animated.View entering={FadeInDown.duration(500)} style={styles.heroContent}>
            <View style={styles.logoCircle}>
              <Ionicons name="bus-outline" size={40} color="#F1F5F9" />
            </View>
            <Text style={styles.heroAppName}>{COMPANY_INFO.appName}</Text>
            <Text style={styles.heroCompany}>by {COMPANY_INFO.name}</Text>
            <View style={styles.versionBadge}>
              <Text style={styles.versionText}>v{COMPANY_INFO.version}</Text>
            </View>
          </Animated.View>
        </LinearGradient>

        <View style={styles.content}>
          <Animated.View entering={FadeInDown.delay(100).duration(500)}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>About the App</Text>
            <View style={[styles.aboutCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
              <Text style={[styles.aboutText, { color: colors.textSecondary }]}>
                {COMPANY_INFO.appName} is the official mobile application for {COMPANY_INFO.name}.
                It provides a seamless way to explore our freight transport services, place orders,
                and generate professional PDF confirmations — all from your mobile device.
              </Text>
            </View>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Features</Text>
            <View style={styles.featuresGrid}>
              {features.map((feat, i) => (
                <View key={i} style={[styles.featureCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
                  <View style={styles.featureIconWrap}>
                    <Ionicons name={feat.icon} size={24} color={Colors.primary} />
                  </View>
                  <Text style={[styles.featureTitle, { color: colors.text }]}>{feat.title}</Text>
                  <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>{feat.desc}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(300).duration(500)}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Technical Information</Text>
            <View style={[styles.techCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
              {techInfo.map((info, i) => (
                <View key={i} style={[styles.techRow, i < techInfo.length - 1 && { borderBottomColor: colors.borderLight, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                  <Text style={[styles.techLabel, { color: colors.textTertiary }]}>{info.label}</Text>
                  <Text style={[styles.techValue, { color: colors.text }]}>{info.value}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(400).duration(500)}>
            <LinearGradient
              colors={[...Gradients.primary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.contactCard}
            >
              <View style={styles.contactGradient}>
                <Ionicons name="mail-outline" size={32} color="rgba(255,255,255,0.95)" style={{ marginBottom: Spacing.md }} />
                <Text style={styles.contactTitle}>Get in Touch</Text>
                <Text style={styles.contactDesc}>
                  Have feedback or questions? We would love to hear from you.
                </Text>
                <TouchableOpacity
                  style={styles.contactButton}
                  onPress={() => Linking.openURL(`mailto:${COMPANY_INFO.email}`)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="mail-outline" size={16} color={Colors.primary} />
                  <Text style={styles.contactButtonText}>Email Us</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </Animated.View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textTertiary }]}>
              {'\u00A9'} {new Date().getFullYear()} {COMPANY_INFO.name}
            </Text>
            <Text style={[styles.footerText, { color: colors.textTertiary }]}>All rights reserved.</Text>
          </View>

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: {
    paddingBottom: Spacing['2xl'],
    overflow: 'hidden',
    minHeight: 260,
  },
  heroNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing['2xl'],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroNavTitle: { ...Typography.h4, color: '#F1F5F9' },
  heroContent: { alignItems: 'center' },
  logoCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  heroAppName: { ...Typography.h1, color: '#F1F5F9', marginBottom: 2 },
  heroCompany: { ...Typography.caption, color: '#94A3B8', marginBottom: Spacing.md },
  versionBadge: {
    backgroundColor: 'rgba(249,115,22,0.2)',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  versionText: { ...Typography.captionMedium, color: Colors.primary },
  content: { paddingHorizontal: Spacing.xl, paddingTop: Spacing['2xl'] },
  sectionTitle: { ...Typography.h3, marginBottom: Spacing.md },
  aboutCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.xl,
    marginBottom: Spacing['2xl'],
  },
  aboutText: { ...Typography.body, lineHeight: 26 },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: Spacing['2xl'],
  },
  featureCard: {
    width: '48%' as any,
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
  },
  featureIconWrap: {
    width: '100%',
    height: 56,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
    backgroundColor: `${Colors.primary}14`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: { ...Typography.h4, fontSize: 14, marginBottom: 2 },
  featureDesc: { ...Typography.small, lineHeight: 16 },
  techCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: Spacing['2xl'],
  },
  techRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  techLabel: { ...Typography.captionMedium },
  techValue: { ...Typography.bodyMedium },
  contactCard: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: Spacing['2xl'],
  },
  contactGradient: {
    padding: Spacing['2xl'],
    alignItems: 'center',
  },
  contactTitle: { ...Typography.h2, color: '#fff', marginBottom: 6 },
  contactDesc: { ...Typography.body, color: 'rgba(255,255,255,0.85)', textAlign: 'center', marginBottom: Spacing.xl },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
    gap: 6,
  },
  contactButtonText: { ...Typography.buttonSmall, color: Colors.primary },
  footer: { alignItems: 'center', marginTop: Spacing.md },
  footerText: { ...Typography.small, marginBottom: 2 },
});
