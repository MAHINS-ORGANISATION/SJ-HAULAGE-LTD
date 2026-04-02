import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import { services, categories } from '@/constants/data';
import { useTabScreenBottomPadding } from '@/hooks/useTabScreenBottomPadding';

export default function ServicesScreen() {
  const { isDark } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const horizontalPad = Spacing.xl * 2;
  const gap = 12;
  const CARD_WIDTH = Math.max((width - horizontalPad - gap) / 2, 140);
  const tabBottomPad = useTabScreenBottomPadding();
  const colors = isDark ? Colors.dark : Colors.light;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let result = services;
    if (selectedCategory !== 'All') {
      result = result.filter((s) => s.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [selectedCategory, search]);

  const navigateToService = (serviceId: string) => {
    // Web accessibility: blur active tab/card element before route transition so
    // hidden ancestors don't retain focus and trigger aria-hidden warnings.
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const active = document.activeElement as HTMLElement | null;
      if (active?.blur) active.blur();
    }
    router.push({ pathname: '/service-details', params: { id: serviceId } });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 12, backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Our Services</Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          {services.length} professional freight solutions
        </Text>

        <View style={[styles.searchBar, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
          <Ionicons name="search" size={18} color={colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search services..."
            placeholderTextColor={colors.placeholder}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={colors.textTertiary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ paddingBottom: tabBottomPad }}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipList}
        >
          {categories.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.chip,
                  active
                    ? { backgroundColor: Colors.primary }
                    : { backgroundColor: colors.surfaceVariant, borderColor: colors.border, borderWidth: 1 },
                ]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.7}
              >
                <Text style={[styles.chipText, { color: active ? '#fff' : colors.textSecondary }]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.grid}>
          {filtered.map((service, i) => (
            <Animated.View key={service.id} entering={FadeInDown.delay(i * 60).duration(400)}>
              <TouchableOpacity
                style={[styles.card, { width: CARD_WIDTH, backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}
                onPress={() => navigateToService(service.id)}
                activeOpacity={0.8}
              >
                <View style={styles.cardGradient}>
                  <Image
                    source={service.coverImage}
                    style={StyleSheet.absoluteFillObject}
                    contentFit="cover"
                    transition={200}
                  />
                  <LinearGradient
                    colors={['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.45)']}
                    style={StyleSheet.absoluteFillObject}
                  />
                </View>
                <View style={styles.cardBody}>
                  <Text style={[styles.cardCategory, { color: service.color }]}>{service.category}</Text>
                  <Text style={[styles.cardName, { color: colors.text }]} numberOfLines={1}>
                    {service.name}
                  </Text>
                  <Text style={[styles.cardDesc, { color: colors.textSecondary }]} numberOfLines={2}>
                    {service.description}
                  </Text>
                  <View style={styles.cardFooter}>
                    <Text style={[styles.cardLink, { color: service.color }]}>View Details</Text>
                    <Ionicons name="arrow-forward" size={12} color={service.color} />
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        {filtered.length === 0 && (
          <View style={styles.empty}>
            <View style={[styles.emptyIconWrap, { backgroundColor: colors.surfaceVariant }]}>
              <Ionicons name="search-outline" size={48} color={colors.textTertiary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No services found</Text>
            <Text style={[styles.emptyDesc, { color: colors.textSecondary }]}>
              Try adjusting your search or category filter
            </Text>
          </View>
        )}
      </ScrollView>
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
  headerTitle: { ...Typography.h1, marginBottom: 2 },
  headerSubtitle: { ...Typography.caption, marginBottom: Spacing.md },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...Typography.bodySmall,
    padding: 0,
  },
  chipList: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    gap: 8,
  },
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  chipText: {
    ...Typography.captionMedium,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.xl,
    gap: 12,
  },
  card: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardGradient: {
    height: 100,
    overflow: 'hidden',
    position: 'relative',
  },
  emptyIconWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    padding: Spacing.md,
  },
  cardCategory: {
    ...Typography.label,
    fontSize: 9,
    marginBottom: 4,
  },
  cardName: {
    ...Typography.h4,
    fontSize: 15,
    marginBottom: 4,
  },
  cardDesc: {
    ...Typography.small,
    lineHeight: 16,
    marginBottom: Spacing.sm,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardLink: {
    ...Typography.label,
    fontSize: 10,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: Spacing['6xl'],
  },
  emptyTitle: { ...Typography.h3, marginBottom: 4 },
  emptyDesc: { ...Typography.bodySmall, textAlign: 'center', paddingHorizontal: Spacing['4xl'] },
});
