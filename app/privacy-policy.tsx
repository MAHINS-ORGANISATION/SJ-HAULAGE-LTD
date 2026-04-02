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
import { Colors, Spacing, BorderRadius, Typography, Shadows, Gradients } from '@/constants/theme';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

const sections: { icon: IoniconsName; title: string; content: string; color: string }[] = [
  {
    icon: 'eye-off-outline',
    title: 'No Data Collection',
    content: 'Haulix SJ does NOT collect, store, or transmit any personal data or user information. The app operates entirely on your device.',
    color: '#10B981',
  },
  {
    icon: 'phone-portrait-outline',
    title: 'Local Storage Only',
    content: 'Any information you enter (profile details or order preferences) is stored locally on your device only. It never leaves your device, is never transmitted to any server, and is never shared with third parties.',
    color: '#3B82F6',
  },
  {
    icon: 'lock-closed-outline',
    title: 'No Permissions Required',
    content: 'Haulix SJ does not request any device permissions. We do not access your camera, microphone, location, contacts, files, or any other device features.',
    color: '#8B5CF6',
  },
  {
    icon: 'ban-outline',
    title: 'No Third-Party Services',
    content: 'The app does not integrate with any third-party analytics, advertising, or tracking services. Your usage remains completely private.',
    color: '#F97316',
  },
  {
    icon: 'document-text-outline',
    title: 'PDF Generation',
    content: 'When you generate order confirmation PDFs, these are created and stored locally on your device. The PDF content is based solely on information you have voluntarily entered.',
    color: '#0EA5E9',
  },
  {
    icon: 'people-outline',
    title: "Children's Privacy",
    content: 'Our app does not collect any data from anyone, including children. The app is safe for all ages.',
    color: '#EC4899',
  },
];

export default function PrivacyPolicyScreen() {
  const { isDark } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = isDark ? Colors.dark : Colors.light;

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
            <Text style={styles.heroNavTitle}>Privacy Policy</Text>
            <View style={{ width: 40 }} />
          </View>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Your Privacy Matters</Text>
            <Text style={styles.heroSubtitle}>We believe in complete transparency about how your data is handled.</Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <Animated.View entering={FadeInDown.delay(100).duration(500)}>
            <View style={[styles.highlightCard, { backgroundColor: isDark ? '#1C2A1C' : '#F0FFF4', borderColor: isDark ? '#2D4A2D' : '#C6F6D5' }]}>
              <Ionicons name="shield-checkmark-outline" size={24} color={Colors.emerald} />
              <View style={styles.highlightText}>
                <Text style={[styles.highlightTitle, { color: isDark ? '#A3D9A5' : '#22543D' }]}>
                  Zero Data Collection
                </Text>
                <Text style={[styles.highlightDesc, { color: isDark ? '#6B9E6E' : '#276749' }]}>
                  This app collects absolutely no user data. Everything stays on your device.
                </Text>
              </View>
            </View>
          </Animated.View>

          {sections.map((section, i) => (
            <Animated.View key={i} entering={FadeInDown.delay(150 + i * 60).duration(400)}>
              <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
                <View style={styles.sectionHeader}>
                  <View style={[styles.sectionIconWrap, { backgroundColor: `${section.color}18` }]}>
                    <Ionicons name={section.icon} size={22} color={section.color} />
                  </View>
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
                </View>
                <Text style={[styles.sectionContent, { color: colors.textSecondary }]}>
                  {section.content}
                </Text>
              </View>
            </Animated.View>
          ))}

          <Animated.View entering={FadeInDown.delay(600).duration(400)}>
            <View style={[styles.updateInfo, { backgroundColor: colors.surfaceVariant }]}>
              <Text style={[styles.updateText, { color: colors.textTertiary }]}>
                Last updated: January 2025
              </Text>
              <Text style={[styles.updateText, { color: colors.textTertiary }]}>
                Contact: info@sjhaulage.co.uk
              </Text>
            </View>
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
    minHeight: 200,
    position: 'relative',
    overflow: 'hidden',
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
  heroContent: { alignItems: 'center', paddingHorizontal: Spacing.xl },
  heroTitle: { ...Typography.h1, color: '#F1F5F9', textAlign: 'center', marginBottom: 6 },
  heroSubtitle: { ...Typography.body, color: '#94A3B8', textAlign: 'center' },
  content: { paddingHorizontal: Spacing.xl, paddingTop: Spacing['2xl'] },
  highlightCard: {
    flexDirection: 'row',
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    marginBottom: Spacing['2xl'],
    gap: Spacing.md,
  },
  highlightText: { flex: 1 },
  highlightTitle: { ...Typography.h4, marginBottom: 4 },
  highlightDesc: { ...Typography.bodySmall, lineHeight: 22 },
  sectionCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.xl,
    marginBottom: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    marginRight: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: { ...Typography.h4, flex: 1 },
  sectionContent: { ...Typography.body, lineHeight: 24 },
  updateInfo: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  updateText: { ...Typography.caption, marginBottom: 4 },
});
