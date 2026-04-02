import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Gradients } from '@/constants/theme';
import { COMPANY_INFO } from '@/constants/data';
import { handleDownloadPdf } from '@/utils/pdf';

export default function OrderSummaryScreen() {
  const { isDark, orders, profile, clearAllOrders } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = isDark ? Colors.dark : Colors.light;
  const [generating, setGenerating] = useState(false);
  const totalItems = orders.reduce((sum, item) => sum + (item.quantity ?? 1), 0);

  const handleConfirm = async () => {
    if (!profile) {
      Alert.alert(
        'Profile Required',
        'Please create a profile to generate your order confirmation PDF.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Create Profile', onPress: () => router.push('/profile') },
        ]
      );
      return;
    }

    if (orders.length === 0) {
      Alert.alert(
        'No services in order',
        'Add at least one haulage service to your order before generating a PDF confirmation.',
      );
      return;
    }

    setGenerating(true);
    try {
      const success = await handleDownloadPdf(orders, profile);
      if (success) {
        clearAllOrders();
        router.replace('/contact');
      }
    } finally {
      setGenerating(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={isDark ? [...Gradients.heroDark] : [...Gradients.hero]}
        style={[styles.hero, { paddingTop: insets.top + 12 }]}
      >
        <View style={styles.heroNav}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.heroTitle}>Order Summary</Text>
          <View style={{ width: 40 }} />
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scrollFlex}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 12) + 88 },
        ]}
      >
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <View style={[styles.companyCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
            <View style={styles.companyIconWrap}>
              <Ionicons name="business-outline" size={28} color={Colors.primary} />
            </View>
            <Text style={[styles.companyName, { color: colors.text }]}>{COMPANY_INFO.name}</Text>
            <Text style={[styles.companyTag, { color: Colors.primary }]}>{COMPANY_INFO.tagline}</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Services Ordered ({totalItems})
          </Text>
          <View style={[styles.itemsCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
            {orders.map((item, i) => (
              <View key={`${item.serviceId}-${i}`} style={[styles.itemRow, i < orders.length - 1 && { borderBottomColor: colors.borderLight, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                <View style={[styles.itemEmojiBox, { backgroundColor: `${item.color}12` }]}>
                  <Ionicons name="bus-outline" size={20} color={item.color} />
                </View>
                <View style={styles.itemInfo}>
                  <Text style={[styles.itemName, { color: colors.text }]}>{item.serviceName}</Text>
                  <Text style={[styles.itemQty, { color: colors.textSecondary }]}>
                    Qty: {item.quantity ?? 1}
                  </Text>
                  <Text style={[styles.itemRoute, { color: colors.textSecondary }]}>
                    {item.pickupLocation} → {item.deliveryLocation}
                  </Text>
                  <Text style={[styles.itemDate, { color: colors.textTertiary }]}>
                    {'\uD83D\uDCC5'} {item.date}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        {profile && (
          <Animated.View entering={FadeInDown.delay(300).duration(500)}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Information</Text>
            <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
              {[
                { icon: 'person-outline' as const, label: 'Name', value: profile.name },
                { icon: 'mail-outline' as const, label: 'Email', value: profile.email },
                { icon: 'call-outline' as const, label: 'Phone', value: profile.phone },
                ...(profile.company ? [{ icon: 'business-outline' as const, label: 'Company', value: profile.company }] : []),
                ...(profile.address ? [{ icon: 'location-outline' as const, label: 'Address', value: profile.address }] : []),
              ].map((item, i) => (
                <View key={i} style={styles.profileRow}>
                  <Ionicons name={item.icon} size={16} color={Colors.primary} />
                  <View style={styles.profileField}>
                    <Text style={[styles.profileLabel, { color: colors.textTertiary }]}>{item.label}</Text>
                    <Text style={[styles.profileValue, { color: colors.text }]}>{item.value}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>
        )}

        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <View style={[styles.noteCard, { backgroundColor: isDark ? '#1C2A1C' : '#F0FFF4', borderColor: isDark ? '#2D4A2D' : '#C6F6D5' }]}>
            <Ionicons name="information-circle-outline" size={20} color={Colors.emerald} />
            <Text style={[styles.noteText, { color: isDark ? '#A3D9A5' : '#22543D' }]}>
              Confirming your order will generate a PDF confirmation document with all your order details.
            </Text>
          </View>
        </Animated.View>
      </ScrollView>

      <Animated.View
        entering={FadeInUp.duration(400)}
        style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border, paddingBottom: Math.max(insets.bottom, 10) + 8 }]}
      >
        <TouchableOpacity
          style={[styles.confirmButton, generating && styles.confirmDisabled]}
          onPress={handleConfirm}
          disabled={generating}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={generating ? ['#94A3B8', '#94A3B8'] : [...Gradients.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.confirmGradient}
          >
            {generating ? (
              <>
                <ActivityIndicator color="#fff" size="small" />
                <Text style={styles.confirmText}>Generating PDF...</Text>
              </>
            ) : (
              <>
                <Ionicons name="document-text-outline" size={22} color="#fff" />
                <Text style={styles.confirmText}>Confirm & Download PDF</Text>
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { paddingBottom: Spacing.xl },
  heroNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: { ...Typography.h3, color: '#F1F5F9' },
  scrollFlex: { flex: 1 },
  scrollContent: { padding: Spacing.xl, flexGrow: 1 },
  companyCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  companyIconWrap: {
    width: 72,
    height: 72,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
    backgroundColor: `${Colors.primary}18`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyName: { ...Typography.h2, marginBottom: 2 },
  companyTag: { ...Typography.captionMedium },
  sectionTitle: { ...Typography.h3, marginBottom: Spacing.md },
  itemsCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: Spacing.xl,
  },
  itemRow: {
    flexDirection: 'row',
    padding: Spacing.lg,
  },
  itemEmojiBox: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemInfo: { flex: 1, marginLeft: Spacing.md },
  itemName: { ...Typography.h4, marginBottom: 2 },
  itemQty: { ...Typography.captionMedium, marginBottom: 2 },
  itemRoute: { ...Typography.caption, marginBottom: 2 },
  itemDate: { ...Typography.small },
  profileCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  profileField: { flex: 1 },
  profileLabel: { ...Typography.label, fontSize: 9, marginBottom: 2 },
  profileValue: { ...Typography.bodySmall },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: Spacing.md,
  },
  noteText: { ...Typography.bodySmall, flex: 1, lineHeight: 22 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    ...Shadows.lg,
  },
  confirmButton: { borderRadius: BorderRadius.lg, overflow: 'hidden' },
  confirmDisabled: { opacity: 0.8 },
  confirmGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 10,
  },
  confirmText: { ...Typography.button, color: '#fff' },
});
