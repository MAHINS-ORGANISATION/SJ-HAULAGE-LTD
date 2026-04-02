import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Pressable,
  useWindowDimensions,
  type ListRenderItemInfo,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  interpolate,
  Extrapolation,
  type SharedValue,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/AppContext';
import { ONBOARDING_IMAGES } from '@/constants/images';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';

const { heroes, decor } = ONBOARDING_IMAGES;

const pages = [
  {
    title: 'Welcome to\nHaulix SJ',
    subtitle: 'Your trusted partner for reliable road freight transport across the United Kingdom.',
    accent: Colors.primary,
    gradient: ['#0B1D35', '#162032'] as const,
    hero: heroes[0],
    decor: [decor[0], decor[1], decor[2]] as const,
  },
  {
    title: 'Order Services\nWith Ease',
    subtitle: 'Browse our comprehensive range of haulage services and place orders in just a few taps.',
    accent: '#3B82F6',
    gradient: ['#1E1B4B', '#312E81'] as const,
    hero: heroes[1],
    decor: [decor[3], decor[4], decor[5]] as const,
  },
  {
    title: 'Professional\n& Premium',
    subtitle: 'Get instant PDF confirmations, manage your profile, and access everything you need on the go.',
    accent: '#8B5CF6',
    gradient: ['#1A0B2E', '#2D1B69'] as const,
    hero: heroes[2],
    decor: [decor[6], decor[7], decor[8]] as const,
  },
];

function OnboardingDot({
  index,
  scrollX,
  accent,
  pageWidth,
}: {
  index: number;
  scrollX: SharedValue<number>;
  accent: string;
  pageWidth: number;
}) {
  const style = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * pageWidth, index * pageWidth, (index + 1) * pageWidth];
    const dotWidth = interpolate(scrollX.value, inputRange, [8, 28, 8], Extrapolation.CLAMP);
    const opacity = interpolate(scrollX.value, inputRange, [0.4, 1, 0.4], Extrapolation.CLAMP);
    return { width: withSpring(dotWidth), opacity };
  });
  return <Animated.View style={[styles.dot, { backgroundColor: accent }, style]} />;
}

export default function OnboardingScreen() {
  const { completeOnboarding } = useApp();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList<(typeof pages)[0]>>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const scrollX = useSharedValue(0);

  const footerClearance = Math.max(insets.bottom, 12) + 128;

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: width,
      offset: width * index,
      index,
    }),
    [width],
  );

  const onScrollToIndexFailed = useCallback(
    (info: { index: number; averageItemLength: number }) => {
      const { index } = info;
      setTimeout(() => {
        flatListRef.current?.scrollToOffset({ offset: index * width, animated: true });
      }, 120);
    },
    [width],
  );

  useEffect(() => {
    if (width <= 0) return;
    flatListRef.current?.scrollToOffset({ offset: currentIndex * width, animated: false });
  }, [width, currentIndex]);

  const handleNext = async () => {
    if (isSubmitting || width <= 0) return;
    if (currentIndex < pages.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToOffset({ offset: nextIndex * width, animated: true });
    } else {
      setIsSubmitting(true);
      await completeOnboarding();
    }
  };

  const handleSkip = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    await completeOnboarding();
  };

  const renderPage = useCallback(
    ({ item }: ListRenderItemInfo<(typeof pages)[0]>) => (
      <View style={[styles.page, { width }]}>
        <Image source={item.hero} style={StyleSheet.absoluteFillObject} contentFit="cover" />
        <LinearGradient
          colors={['rgba(11,29,53,0.45)', 'rgba(11,29,53,0.92)', item.gradient[1]]}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={[styles.pageContent, { paddingTop: insets.top + 12, paddingBottom: footerClearance }]}>
          <View style={styles.decorContainer}>
            {item.decor.map((src, i) => (
              <View
                key={`d-${i}`}
                style={[
                  styles.decorBubble,
                  {
                    borderColor: `${item.accent}55`,
                    top: 20 + i * 50,
                    left: i % 2 === 0 ? 30 + i * 40 : undefined,
                    right: i % 2 !== 0 ? 30 + i * 20 : undefined,
                  },
                ]}
              >
                <Image source={src} style={styles.decorImage} contentFit="cover" />
              </View>
            ))}
          </View>

          <Text style={styles.title} maxFontSizeMultiplier={1.35}>
            {item.title}
          </Text>
          <Text style={styles.subtitle} maxFontSizeMultiplier={1.4}>
            {item.subtitle}
          </Text>

          <View style={styles.pageIndicator}>
            <View style={[styles.accentLine, { backgroundColor: item.accent }]} />
          </View>
        </View>
      </View>
    ),
    [width, insets.top, footerClearance],
  );

  const onMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const rawIndex = Math.round(e.nativeEvent.contentOffset.x / width);
      const clamped = Math.max(0, Math.min(rawIndex, pages.length - 1));
      setCurrentIndex(clamped);
    },
    [width],
  );

  const safeIndex = Math.max(0, Math.min(currentIndex, pages.length - 1));

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <FlatList
        ref={flatListRef}
        data={pages}
        renderItem={renderPage}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => String(i)}
        getItemLayout={getItemLayout}
        onScrollToIndexFailed={onScrollToIndexFailed}
        initialNumToRender={pages.length}
        windowSize={3}
        onScroll={(e) => {
          scrollX.value = e.nativeEvent.contentOffset.x;
        }}
        onMomentumScrollEnd={onMomentumScrollEnd}
        scrollEventThrottle={16}
      />

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) + 12 }]}>
        <View style={styles.dotsRow}>
          {pages.map((_, i) => (
            <OnboardingDot
              key={i}
              index={i}
              scrollX={scrollX}
              accent={pages[safeIndex].accent}
              pageWidth={width}
            />
          ))}
        </View>

        <View style={styles.buttonsRow}>
          {currentIndex < pages.length - 1 ? (
            <Pressable
              onPress={handleSkip}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Skip onboarding"
            >
              <Text style={styles.skipText}>Skip</Text>
            </Pressable>
          ) : (
            <View />
          )}

          <TouchableOpacity
            style={[
              styles.nextButton,
              { backgroundColor: pages[safeIndex].accent },
              isSubmitting && styles.nextButtonDisabled,
            ]}
            onPress={handleNext}
            activeOpacity={0.8}
            disabled={isSubmitting}
            accessibilityRole="button"
            accessibilityLabel={safeIndex === pages.length - 1 ? 'Get started' : 'Next slide'}
          >
            <Text style={styles.nextButtonText} maxFontSizeMultiplier={1.3}>
              {safeIndex === pages.length - 1 ? 'Get Started' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B1D35' },
  page: { flex: 1, justifyContent: 'center' },
  pageContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing['4xl'],
  },
  decorContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  decorBubble: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    borderWidth: 2,
  },
  decorImage: { width: '100%', height: '100%' },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#F1F5F9',
    textAlign: 'center',
    letterSpacing: -0.5,
    lineHeight: 42,
    marginBottom: Spacing.lg,
    marginTop: Spacing['2xl'],
  },
  subtitle: {
    ...Typography.body,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 26,
    maxWidth: 300,
  },
  pageIndicator: {
    marginTop: Spacing['2xl'],
    alignItems: 'center',
  },
  accentLine: {
    height: 3,
    width: 40,
    borderRadius: 2,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing['2xl'],
    zIndex: 2,
    elevation: 2,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing['2xl'],
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skipText: {
    ...Typography.bodyMedium,
    color: '#64748B',
  },
  nextButton: {
    paddingHorizontal: Spacing['3xl'],
    paddingVertical: Spacing.md + 2,
    borderRadius: BorderRadius.full,
  },
  nextButtonDisabled: {
    opacity: 0.75,
  },
  nextButtonText: {
    ...Typography.button,
    color: '#FFFFFF',
  },
});
