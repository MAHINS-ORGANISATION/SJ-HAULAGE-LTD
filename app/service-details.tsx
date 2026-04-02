import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import { Image } from 'expo-image';
import { services } from '@/constants/data';
import type { OrderItem } from '@/constants/data';

export default function ServiceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isDark, orders, addOrder, updateOrder } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = isDark ? Colors.dark : Colors.light;

  const service = services.find((s) => s.id === id);

  const [pickup, setPickup] = useState('');
  const [delivery, setDelivery] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [showForm, setShowForm] = useState(false);

  const existingOrderIndex = useMemo(
    () => orders.findIndex((item) => item.serviceId === service?.id),
    [orders, service?.id]
  );
  const existingOrder = existingOrderIndex >= 0 ? orders[existingOrderIndex] : null;
  const inCart = !!existingOrder;

  useEffect(() => {
    if (!existingOrder || !showForm) return;
    setPickup(existingOrder.pickupLocation);
    setDelivery(existingOrder.deliveryLocation);
    setDate(existingOrder.date === 'Flexible' ? '' : existingOrder.date);
    setNotes(existingOrder.notes);
  }, [existingOrder, showForm]);

  if (!service) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <View style={[styles.notFoundIcon, { backgroundColor: colors.surfaceVariant }]}>
          <Ionicons name="search-outline" size={48} color={colors.textTertiary} />
        </View>
        <Text style={[styles.notFound, { color: colors.text }]}>Service not found</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: Colors.primary, ...Typography.buttonSmall, marginTop: 12 }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleOrder = () => {
    if (!pickup.trim() || !delivery.trim()) {
      Alert.alert('Required Fields', 'Please enter pickup and delivery locations.');
      return;
    }
    const item: OrderItem = {
      serviceId: service.id,
      serviceName: service.name,
      pickupLocation: pickup.trim(),
      deliveryLocation: delivery.trim(),
      date: date.trim() || 'Flexible',
      notes: notes.trim(),
      color: service.color,
      quantity: existingOrder?.quantity ?? 1,
    };
    if (existingOrderIndex >= 0) {
      updateOrder(existingOrderIndex, item);
      Alert.alert('Order Updated', `${service.name} has been updated in your cart.`, [
        { text: 'View Cart', onPress: () => router.push('/(tabs)/orders') },
        { text: 'Stay Here' },
      ]);
    } else {
      addOrder(item);
      Alert.alert('Added to Cart', `${service.name} has been added to your cart.`, [
        { text: 'View Cart', onPress: () => router.push('/(tabs)/orders') },
        { text: 'Continue Browsing', onPress: () => router.back() },
      ]);
    }
    setShowForm(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top + 4 : 0}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          bounces
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 12) + Spacing.md }}
        >
          <View style={[styles.hero, { paddingTop: insets.top + 12 }]}>
            <Image
              source={service.coverImage}
              style={StyleSheet.absoluteFillObject}
              contentFit="cover"
              transition={300}
            />
            <LinearGradient
              colors={['rgba(0,0,0,0.15)', 'rgba(11,29,53,0.88)', 'rgba(11,29,53,0.95)']}
              style={StyleSheet.absoluteFillObject}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
            />
            <View style={styles.heroNav}>
              <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={22} color="#fff" />
              </TouchableOpacity>
            </View>

            <Animated.View entering={FadeInDown.duration(500)} style={styles.heroContent}>
              <Text style={styles.heroCategory}>{service.category}</Text>
              <Text style={styles.heroTitle}>{service.name}</Text>
              <Text style={styles.heroSubtitle}>{service.subtitle}</Text>
            </Animated.View>

            <View style={styles.heroCurve}>
              <View style={[styles.curveShape, { backgroundColor: colors.background }]} />
            </View>
          </View>

          <View style={styles.body}>
            <Animated.View entering={FadeInDown.delay(100).duration(500)}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>About This Service</Text>
              <Text style={[styles.description, { color: colors.textSecondary }]}>
                {service.longDescription}
              </Text>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(200).duration(500)}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Key Features</Text>
              <View style={[styles.featuresCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
                {service.features.map((feature, i) => (
                  <View key={i} style={[styles.featureRow, i < service.features.length - 1 && { borderBottomColor: colors.borderLight, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                    <View style={[styles.featureIcon, { backgroundColor: `${service.color}15` }]}>
                      <Ionicons name="checkmark" size={16} color={service.color} />
                    </View>
                    <Text style={[styles.featureText, { color: colors.text }]}>{feature}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(300).duration(500)}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Specifications</Text>
              <View style={styles.specsGrid}>
                {Object.entries(service.specifications).map(([key, value], i) => (
                  <View key={key} style={[styles.specCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
                    <Text style={[styles.specLabel, { color: colors.textTertiary }]}>{key}</Text>
                    <Text style={[styles.specValue, { color: colors.text }]}>{value}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>

            {!showForm ? (
              <Animated.View entering={FadeInUp.delay(400).duration(500)}>
                <TouchableOpacity
                  style={[
                    styles.orderButton,
                    { backgroundColor: inCart ? colors.surfaceVariant : service.color, borderColor: inCart ? colors.border : service.color, borderWidth: inCart ? 1 : 0 },
                  ]}
                  onPress={() => {
                    if (inCart) {
                      router.push('/(tabs)/orders');
                      return;
                    }
                    setShowForm(true);
                  }}
                  activeOpacity={0.8}
                >
                  <Ionicons name={inCart ? 'checkmark-circle-outline' : 'add-circle-outline'} size={22} color={inCart ? Colors.emerald : '#fff'} />
                  <Text style={[styles.orderButtonText, inCart && { color: colors.text }]}>
                    {inCart ? 'In Cart' : 'Order This Service'}
                  </Text>
                </TouchableOpacity>

                {inCart ? (
                  <TouchableOpacity
                    style={[styles.editCartButton, { borderColor: service.color }]}
                    onPress={() => setShowForm(true)}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="create-outline" size={18} color={service.color} />
                    <Text style={[styles.editCartButtonText, { color: service.color }]}>Edit Order Details</Text>
                  </TouchableOpacity>
                ) : null}
              </Animated.View>
            ) : (
              <Animated.View entering={FadeInDown.duration(400)}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Order Details</Text>
                <View style={[styles.formCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
                  {[
                    { label: 'Pickup Location *', value: pickup, setter: setPickup, placeholder: 'e.g. London, UK', icon: 'location-outline' as const },
                    { label: 'Delivery Location *', value: delivery, setter: setDelivery, placeholder: 'e.g. Manchester, UK', icon: 'navigate-outline' as const },
                    { label: 'Preferred Date', value: date, setter: setDate, placeholder: 'e.g. 15 Apr 2025', icon: 'calendar-outline' as const },
                  ].map((field, i) => (
                    <View key={i} style={styles.formField}>
                      <Text style={[styles.formLabel, { color: colors.textSecondary }]}>{field.label}</Text>
                      <View style={[styles.inputRow, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
                        <Ionicons name={field.icon} size={18} color={colors.textTertiary} />
                        <TextInput
                          style={[styles.input, { color: colors.text }]}
                          value={field.value}
                          onChangeText={field.setter}
                          placeholder={field.placeholder}
                          placeholderTextColor={colors.placeholder}
                        />
                      </View>
                    </View>
                  ))}

                  <View style={styles.formField}>
                    <Text style={[styles.formLabel, { color: colors.textSecondary }]}>Additional Notes</Text>
                    <TextInput
                      style={[styles.textarea, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder, color: colors.text }]}
                      value={notes}
                      onChangeText={setNotes}
                      placeholder="Any special requirements..."
                      placeholderTextColor={colors.placeholder}
                      multiline
                      numberOfLines={3}
                      textAlignVertical="top"
                    />
                  </View>

                  <View style={styles.formButtons}>
                    <TouchableOpacity
                      style={[styles.cancelButton, { borderColor: colors.border }]}
                      onPress={() => setShowForm(false)}
                    >
                      <Text style={[styles.cancelText, { color: colors.textSecondary }]}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.submitButton, { backgroundColor: service.color }]}
                      onPress={handleOrder}
                      activeOpacity={0.8}
                    >
                      <Ionicons name="cart-outline" size={18} color="#fff" />
                      <Text style={styles.submitText}>{inCart ? 'Update Cart Item' : 'Add to Cart'}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Animated.View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: {
    paddingBottom: 0,
    minHeight: 340,
    overflow: 'hidden',
    position: 'relative',
  },
  heroNav: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroContent: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing['4xl'],
  },
  heroCategory: {
    ...Typography.label,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 6,
  },
  heroTitle: {
    ...Typography.display,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
  },
  heroSubtitle: {
    ...Typography.bodyMedium,
    color: 'rgba(255,255,255,0.8)',
  },
  heroCurve: { height: 24, overflow: 'hidden' },
  curveShape: {
    height: 48,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  body: {
    paddingHorizontal: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
    marginTop: Spacing.xl,
  },
  description: {
    ...Typography.body,
    lineHeight: 26,
  },
  featuresCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  featureIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  featureText: { ...Typography.bodySmall, flex: 1 },
  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  specCard: {
    width: '48%' as any,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  specLabel: { ...Typography.label, fontSize: 9, marginBottom: 4 },
  specValue: { ...Typography.h4 },
  orderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing['2xl'],
    gap: 8,
  },
  orderButtonText: { ...Typography.button, color: '#FFFFFF' },
  editCartButton: {
    marginTop: Spacing.md,
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  editCartButtonText: { ...Typography.buttonSmall },
  formCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.xl,
  },
  formField: { marginBottom: Spacing.lg },
  formLabel: { ...Typography.captionMedium, marginBottom: 6 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  input: { flex: 1, ...Typography.bodySmall, padding: 0 },
  textarea: {
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    padding: Spacing.md,
    ...Typography.bodySmall,
    minHeight: 80,
  },
  formButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: Spacing.sm,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  cancelText: { ...Typography.buttonSmall },
  submitButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: BorderRadius.md,
    gap: 6,
  },
  submitText: { ...Typography.buttonSmall, color: '#fff' },
  notFoundIcon: {
    width: 112,
    height: 112,
    borderRadius: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  notFound: { ...Typography.h3 },
});
