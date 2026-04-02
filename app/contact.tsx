import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Gradients } from '@/constants/theme';
import { COMPANY_INFO } from '@/constants/data';

if (
  Platform.OS === 'android' &&
  !(global as { nativeFabricUIManager?: unknown }).nativeFabricUIManager &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const operatingHours = [
  { day: 'Monday - Friday', hours: '07:00 - 19:00' },
  { day: 'Saturday', hours: '08:00 - 14:00' },
  { day: 'Sunday', hours: 'Closed' },
  { day: 'Bank Holidays', hours: 'By Appointment' },
];

const faqItems = [
  {
    q: 'What areas do you cover?',
    a: 'We provide road freight services across the United Kingdom and can arrange European routes through our partner network. Contact us with your route for availability.',
  },
  {
    q: 'How do I place an order in the app?',
    a: 'Browse Services, open a service, tap Order This Service, and fill in pickup, delivery, and optional notes. Add items to your order, then confirm to generate your PDF summary.',
  },
  {
    q: 'Is my data stored on your servers?',
    a: 'No. Haulix SJ keeps your profile and orders only on your device. Nothing is sent to our servers from this app.',
  },
  {
    q: 'Do you handle hazardous or temperature-controlled cargo?',
    a: 'Yes. We offer ADR-compliant hazmat transport and refrigerated cold-chain options. Select the matching service when ordering and add any special requirements in the notes.',
  },
  {
    q: 'How quickly can you collect?',
    a: 'Standard bookings are often next-day or within 48 hours depending on capacity. Express options may be available—mention your deadline in your order notes.',
  },
  {
    q: 'What is included in the order PDF?',
    a: 'Your PDF includes a welcome message, company details, full order summary, your profile information, and a thank-you message. Create a profile first so it can be included.',
  },
];

export default function ContactScreen() {
  const { isDark } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = isDark ? Colors.dark : Colors.light;
  const [expandedId, setExpandedId] = useState<number | null>(0);

  const toggleFaq = useCallback((index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId((prev) => (prev === index ? null : index));
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 12) + Spacing.md }}
      >
        <LinearGradient
          colors={isDark ? [...Gradients.heroDark] : [...Gradients.hero]}
          style={[styles.hero, { paddingTop: insets.top + 12 }]}
        >
          <View style={styles.heroNav}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              hitSlop={12}
            >
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.heroNavTitle}>Contact</Text>
            <View style={{ width: 40 }} />
          </View>
          <Animated.View entering={FadeInDown.duration(500)} style={styles.heroContent}>
            <Text style={styles.heroTitle}>We are here to help</Text>
            <Text style={styles.heroSubtitle}>
              Email us or check our hours below
            </Text>
          </Animated.View>
        </LinearGradient>

        <View style={styles.content}>
          <Animated.View entering={FadeInDown.delay(80).duration(500)}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Email</Text>
            <TouchableOpacity
              style={[styles.emailCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}
              onPress={() => Linking.openURL(`mailto:${COMPANY_INFO.email}`)}
              activeOpacity={0.75}
            >
              <LinearGradient
                colors={['#3B82F6', '#2563EB']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.emailIconWrap}
              >
                <Ionicons name="mail" size={26} color="#fff" />
              </LinearGradient>
              <View style={styles.emailText}>
                <Text style={[styles.emailLabel, { color: colors.textTertiary }]}>Write to us</Text>
                <Text style={[styles.emailValue, { color: colors.text }]}>{COMPANY_INFO.email}</Text>
              </View>
              <View style={[styles.emailChip, { backgroundColor: `${Colors.primary}18` }]}>
                <Text style={[styles.emailChipText, { color: Colors.primary }]}>Tap to send</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(140).duration(500)}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Working Hours</Text>
            <View style={[styles.hoursCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
              <View style={[styles.hoursAccent, { backgroundColor: Colors.primary }]} />
              {operatingHours.map((item, i) => (
                <View
                  key={item.day}
                  style={[
                    styles.hoursRow,
                    i < operatingHours.length - 1 && { borderBottomColor: colors.borderLight, borderBottomWidth: StyleSheet.hairlineWidth },
                  ]}
                >
                  <View style={styles.hoursDayCol}>
                    <Ionicons name="time-outline" size={16} color={colors.textTertiary} />
                    <Text style={[styles.hoursDay, { color: colors.text }]}>{item.day}</Text>
                  </View>
                  <Text
                    style={[
                      styles.hoursTime,
                      { color: item.hours === 'Closed' ? Colors.rose : Colors.emerald },
                    ]}
                  >
                    {item.hours}
                  </Text>
                </View>
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            <View style={styles.faqHeaderRow}>
              <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 0 }]}>FAQ</Text>
              <View style={[styles.faqBadge, { backgroundColor: `${Colors.accent}18` }]}>
                <Text style={[styles.faqBadgeText, { color: Colors.accent }]}>{faqItems.length} answers</Text>
              </View>
            </View>
            <Text style={[styles.faqIntro, { color: colors.textSecondary }]}>
              Quick answers about orders, coverage, and how the app works.
            </Text>

            {faqItems.map((item, index) => {
              const open = expandedId === index;
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.faqCard,
                    { backgroundColor: colors.card, borderColor: open ? `${Colors.primary}55` : colors.cardBorder },
                    Shadows.sm,
                  ]}
                  onPress={() => toggleFaq(index)}
                  activeOpacity={0.85}
                >
                  <View style={styles.faqQuestionRow}>
                    <View style={[styles.faqNum, { backgroundColor: open ? `${Colors.primary}20` : colors.surfaceVariant }]}>
                      <Text style={[styles.faqNumText, { color: open ? Colors.primary : colors.textTertiary }]}>
                        {String(index + 1).padStart(2, '0')}
                      </Text>
                    </View>
                    <Text style={[styles.faqQuestion, { color: colors.text }]}>{item.q}</Text>
                    <Animated.View style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}>
                      <Ionicons name="chevron-down" size={22} color={open ? Colors.primary : colors.textTertiary} />
                    </Animated.View>
                  </View>
                  {open ? (
                    <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>{item.a}</Text>
                  ) : null}
                </TouchableOpacity>
              );
            })}
          </Animated.View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: {
    paddingBottom: Spacing['2xl'],
    minHeight: 220,
    position: 'relative',
    overflow: 'hidden',
  },
  heroNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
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
  heroContent: { alignItems: 'center', paddingHorizontal: Spacing.xl },
  heroTitle: { ...Typography.h1, color: '#F1F5F9', marginBottom: 6, textAlign: 'center' },
  heroSubtitle: { ...Typography.body, color: '#94A3B8', textAlign: 'center' },
  content: { paddingHorizontal: Spacing.xl, paddingTop: Spacing['2xl'] },
  sectionTitle: { ...Typography.h3, marginBottom: Spacing.md },
  emailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    marginBottom: Spacing['2xl'],
  },
  emailIconWrap: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emailText: { flex: 1, marginLeft: Spacing.md },
  emailLabel: { ...Typography.label, fontSize: 9, marginBottom: 2 },
  emailValue: { ...Typography.bodyMedium },
  emailChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
  },
  emailChipText: { ...Typography.small },
  hoursCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: Spacing['2xl'],
    position: 'relative',
  },
  hoursAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: BorderRadius.xl,
    borderBottomLeftRadius: BorderRadius.xl,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingLeft: Spacing.lg + 6,
  },
  hoursDayCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    marginRight: 12,
  },
  hoursDay: { ...Typography.bodySmall, flex: 1 },
  hoursTime: { ...Typography.captionMedium },
  faqHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  faqBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  faqBadgeText: { ...Typography.small },
  faqIntro: { ...Typography.bodySmall, lineHeight: 22, marginBottom: Spacing.lg },
  faqCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  faqQuestionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  faqNum: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  faqNumText: { ...Typography.label, fontSize: 11 },
  faqQuestion: { ...Typography.h4, flex: 1, fontSize: 15, lineHeight: 22 },
  faqAnswer: {
    ...Typography.bodySmall,
    lineHeight: 22,
    marginTop: Spacing.md,
    marginLeft: 32 + Spacing.md,
  },
});
