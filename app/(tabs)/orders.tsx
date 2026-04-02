import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp, SlideOutRight } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import { useTabScreenBottomPadding } from '@/hooks/useTabScreenBottomPadding';

export default function OrdersScreen() {
  const { isDark, orders, removeOrder, updateOrder, clearAllOrders, profile } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tabBottomPad = useTabScreenBottomPadding(0);
  const colors = isDark ? Colors.dark : Colors.light;
  const totalItems = orders.reduce((sum, item) => sum + (item.quantity ?? 1), 0);

  const handleConfirmOrder = () => {
    if (orders.length === 0) {
      Alert.alert('No Orders', 'Please add services to your order first.');
      return;
    }
    if (!profile) {
      Alert.alert(
        'Profile Required',
        'Please create a profile first to generate your order confirmation PDF.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Create Profile', onPress: () => router.push('/profile') },
        ]
      );
      return;
    }
    router.push('/order-summary');
  };

  const handleRemoveItem = (index: number) => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const ok = window.confirm('Are you sure you want to remove this item?');
      if (ok) removeOrder(index);
      return;
    }
    Alert.alert('Remove Item', 'Are you sure you want to remove this item?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeOrder(index) },
    ]);
  };

  const handleClearAll = () => {
    Alert.alert('Clear All Orders', 'This will remove all items from your order.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear All', style: 'destructive', onPress: clearAllOrders },
    ]);
  };

  const changeQuantity = (index: number, delta: number) => {
    const item = orders[index];
    const nextQty = (item.quantity ?? 1) + delta;
    if (nextQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    updateOrder(index, { ...item, quantity: nextQty });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 12, backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Your Orders</Text>
            <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
              {totalItems} {totalItems === 1 ? 'item' : 'items'} in cart
            </Text>
          </View>
          {orders.length > 0 && (
            <TouchableOpacity onPress={handleClearAll} style={styles.clearButton}>
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {orders.length === 0 ? (
        <View style={[styles.empty, { paddingBottom: tabBottomPad }]}>
          <Animated.View entering={FadeInDown.duration(500)} style={styles.emptyContent}>
            <View style={[styles.emptyIconWrap, { backgroundColor: colors.surfaceVariant }]}>
              <Ionicons name="cube-outline" size={56} color={colors.textTertiary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No Orders Yet</Text>
            <Text style={[styles.emptyDesc, { color: colors.textSecondary }]}>
              Browse our services and add items to your order to get started.
            </Text>
            <TouchableOpacity
              style={[styles.browseButton, { backgroundColor: Colors.primary }]}
              onPress={() => router.push('/services')}
              activeOpacity={0.8}
            >
              <Ionicons name="grid-outline" size={18} color="#fff" />
              <Text style={styles.browseText}>Browse Services</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      ) : (
        <ScrollView
          style={styles.listScroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.list,
            {
              /* Clear absolute footer (confirm row) so last cards stay scrollable */
              paddingBottom: 112 + Spacing.md,
            },
          ]}
        >
          {orders.map((item, index) => (
            <Animated.View
              key={`${item.serviceId}-${index}`}
              entering={FadeInDown.delay(index * 80).duration(400)}
              exiting={SlideOutRight.duration(300)}
            >
              <View style={[styles.orderCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
                <View style={styles.orderTop}>
                  <View style={[styles.orderEmojiBg, { backgroundColor: `${item.color}12` }]}>
                    <Ionicons name="bus-outline" size={22} color={item.color} />
                  </View>
                  <View style={styles.orderInfo}>
                    <Text style={[styles.orderName, { color: colors.text }]}>{item.serviceName}</Text>
                    <Text style={[styles.orderDate, { color: colors.textTertiary }]}>
                      {'\uD83D\uDCC5'} {item.date}
                    </Text>
                  </View>
                  <View style={styles.qtyControls}>
                    <TouchableOpacity
                      onPress={() => changeQuantity(index, -1)}
                      style={[styles.qtyBtn, { backgroundColor: colors.surfaceVariant }]}
                      accessibilityLabel="Decrease quantity"
                    >
                      <Ionicons name="remove" size={16} color={colors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.qtyText, { color: colors.text }]}>{item.quantity ?? 1}</Text>
                    <TouchableOpacity
                      onPress={() => changeQuantity(index, 1)}
                      style={[styles.qtyBtn, { backgroundColor: colors.surfaceVariant }]}
                      accessibilityLabel="Increase quantity"
                    >
                      <Ionicons name="add" size={16} color={colors.text} />
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    onPress={() => handleRemoveItem(index)}
                    style={[styles.removeBtn, { backgroundColor: `${Colors.rose}15` }]}
                  >
                    <Ionicons name="trash-outline" size={16} color={Colors.rose} />
                  </TouchableOpacity>
                </View>

                <View style={[styles.routeRow, { backgroundColor: colors.surfaceVariant }]}>
                  <View style={styles.routePoint}>
                    <View style={[styles.routeDot, { backgroundColor: Colors.emerald }]} />
                    <Text style={[styles.routeText, { color: colors.text }]} numberOfLines={1}>
                      {item.pickupLocation}
                    </Text>
                  </View>
                  <Ionicons name="arrow-forward" size={14} color={colors.textTertiary} style={{ marginHorizontal: 8 }} />
                  <View style={styles.routePoint}>
                    <View style={[styles.routeDot, { backgroundColor: Colors.primary }]} />
                    <Text style={[styles.routeText, { color: colors.text }]} numberOfLines={1}>
                      {item.deliveryLocation}
                    </Text>
                  </View>
                </View>

                {item.notes ? (
                  <Text style={[styles.orderNotes, { color: colors.textSecondary }]} numberOfLines={2}>
                    {'\uD83D\uDCDD'} {item.notes}
                  </Text>
                ) : null}
              </View>
            </Animated.View>
          ))}

          <Animated.View entering={FadeInUp.delay(300).duration(400)}>
            <TouchableOpacity
              style={[styles.addMoreButton, { borderColor: Colors.primary }]}
              onPress={() => router.push('/services')}
              activeOpacity={0.7}
            >
              <Ionicons name="add" size={20} color={Colors.primary} />
              <Text style={[styles.addMoreText, { color: Colors.primary }]}>Add More Services</Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      )}

      {orders.length > 0 && (
        <Animated.View
          entering={FadeInUp.duration(400)}
          style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border, paddingBottom: Math.max(insets.bottom, 10) + 8 }]}
        >
          <View style={styles.footerInfo}>
            <Text style={[styles.footerLabel, { color: colors.textSecondary }]}>Total Services</Text>
            <Text style={[styles.footerValue, { color: colors.text }]}>{totalItems} items</Text>
          </View>
          <TouchableOpacity
            style={[styles.confirmButton, { backgroundColor: Colors.primary }]}
            onPress={handleConfirmOrder}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
            <Text style={styles.confirmText}>Confirm Order</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerTitle: { ...Typography.h1, marginBottom: 2 },
  headerSubtitle: { ...Typography.caption },
  clearButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  clearText: { ...Typography.captionMedium, color: Colors.rose },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyContent: { alignItems: 'center', paddingHorizontal: Spacing['4xl'] },
  emptyIconWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { ...Typography.h2, marginBottom: Spacing.sm },
  emptyDesc: { ...Typography.body, textAlign: 'center', lineHeight: 24, marginBottom: Spacing['2xl'] },
  browseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing.md + 2,
    borderRadius: BorderRadius.full,
    gap: 8,
  },
  browseText: { ...Typography.button, color: '#fff' },
  listScroll: { flex: 1 },
  list: {
    padding: Spacing.xl,
    flexGrow: 1,
  },
  orderCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  orderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  orderEmojiBg: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderInfo: { flex: 1, marginLeft: Spacing.md },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.sm,
    gap: 8,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    ...Typography.bodyMedium,
    minWidth: 16,
    textAlign: 'center',
  },
  orderName: { ...Typography.h4 },
  orderDate: { ...Typography.small, marginTop: 2 },
  removeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  routePoint: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  routeDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  routeText: { ...Typography.captionMedium, flex: 1 },
  orderNotes: { ...Typography.caption, paddingLeft: 4 },
  addMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    gap: 6,
    marginTop: Spacing.sm,
  },
  addMoreText: { ...Typography.buttonSmall },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    ...Shadows.lg,
  },
  footerInfo: { flex: 1 },
  footerLabel: { ...Typography.small },
  footerValue: { ...Typography.h4 },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing.md + 2,
    borderRadius: BorderRadius.full,
    gap: 6,
  },
  confirmText: { ...Typography.button, color: '#fff' },
});
