import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import { Image } from 'expo-image';
import { blogPosts, COMPANY_INFO } from '@/constants/data';

export default function BlogDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isDark } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = isDark ? Colors.dark : Colors.light;

  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <View style={[styles.notFoundIcon, { backgroundColor: colors.surfaceVariant }]}>
          <Ionicons name="document-text-outline" size={48} color={colors.textTertiary} />
        </View>
        <Text style={[Typography.h3, { color: colors.text }]}>Article not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 16 }}>
          <Text style={{ color: Colors.primary, ...Typography.buttonSmall }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.id !== id).slice(0, 3);
  const paragraphs = post.content.split('\n\n');

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 12) + Spacing.md }}
      >
        <View style={[styles.hero, { paddingTop: insets.top + 12 }]}>
          <Image
            source={post.coverImage}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
            transition={300}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.2)', 'rgba(15,23,42,0.9)']}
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
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{post.category}</Text>
            </View>
            <Text style={styles.heroTitle}>{post.title}</Text>
            <View style={styles.metaRow}>
              <Ionicons name="time-outline" size={14} color="rgba(255,255,255,0.7)" />
              <Text style={styles.metaText}>{post.readTime}</Text>
              <View style={styles.metaDot} />
              <Ionicons name="calendar-outline" size={14} color="rgba(255,255,255,0.7)" />
              <Text style={styles.metaText}>{post.date}</Text>
            </View>
          </Animated.View>

          <View style={styles.heroCurve}>
            <View style={[styles.curveShape, { backgroundColor: colors.background }]} />
          </View>
        </View>

        <View style={styles.body}>
          <Animated.View entering={FadeInDown.delay(100).duration(500)}>
            <View style={[styles.excerptCard, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
              <Text style={[styles.excerptText, { color: colors.text }]}>{post.excerpt}</Text>
            </View>
          </Animated.View>

          {paragraphs.map((paragraph, i) => (
            <Animated.View key={i} entering={FadeInDown.delay(150 + i * 50).duration(400)}>
              <Text style={[styles.paragraph, { color: colors.textSecondary }]}>{paragraph}</Text>
            </Animated.View>
          ))}

          <Animated.View entering={FadeInDown.delay(400).duration(500)}>
            <View style={[styles.authorCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
              <View style={[styles.authorAvatar, { backgroundColor: `${Colors.primary}18` }]}>
                <Ionicons name="business-outline" size={24} color={Colors.primary} />
              </View>
              <View style={styles.authorInfo}>
                <Text style={[styles.authorName, { color: colors.text }]}>{COMPANY_INFO.name}</Text>
                <Text style={[styles.authorBio, { color: colors.textSecondary }]}>
                  {COMPANY_INFO.tagline}
                </Text>
              </View>
            </View>
          </Animated.View>

          {relatedPosts.length > 0 && (
            <Animated.View entering={FadeInDown.delay(500).duration(500)}>
              <Text style={[styles.relatedTitle, { color: colors.text }]}>Related Articles</Text>
              {relatedPosts.map((related) => (
                <TouchableOpacity
                  key={related.id}
                  style={[styles.relatedCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}
                  onPress={() => router.push({ pathname: '/blog-details', params: { id: related.id } })}
                  activeOpacity={0.7}
                >
                  <View style={styles.relatedThumbWrap}>
                    <Image source={related.coverImage} style={styles.relatedThumb} contentFit="cover" />
                  </View>
                  <View style={styles.relatedContent}>
                    <Text style={[styles.relatedPostTitle, { color: colors.text }]} numberOfLines={2}>
                      {related.title}
                    </Text>
                    <Text style={[styles.relatedMeta, { color: colors.textTertiary }]}>
                      {related.readTime} \u00B7 {related.date}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />
                </TouchableOpacity>
              ))}
            </Animated.View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: {
    paddingBottom: 0,
    minHeight: 320,
    overflow: 'hidden',
    position: 'relative',
  },
  heroNav: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing['2xl'],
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
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing['4xl'],
  },
  categoryBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
  },
  categoryText: { ...Typography.label, color: '#fff' },
  heroTitle: {
    ...Typography.h1,
    color: '#fff',
    marginBottom: Spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: { ...Typography.caption, color: 'rgba(255,255,255,0.7)' },
  metaDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.4)', marginHorizontal: 4 },
  heroCurve: { height: 24, overflow: 'hidden' },
  curveShape: {
    height: 48,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  body: { paddingHorizontal: Spacing.xl },
  excerptCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
    marginBottom: Spacing['2xl'],
    borderWidth: 1,
  },
  excerptText: { ...Typography.bodyMedium, lineHeight: 24, fontStyle: 'italic' },
  paragraph: {
    ...Typography.body,
    lineHeight: 28,
    marginBottom: Spacing.xl,
  },
  authorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    marginBottom: Spacing['2xl'],
    marginTop: Spacing.md,
  },
  authorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  authorInfo: { flex: 1, marginLeft: Spacing.md },
  authorName: { ...Typography.h4 },
  authorBio: { ...Typography.caption, marginTop: 2 },
  relatedTitle: { ...Typography.h3, marginBottom: Spacing.lg },
  relatedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  relatedThumbWrap: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  relatedThumb: { width: 52, height: 52 },
  relatedContent: { flex: 1, marginLeft: Spacing.md, marginRight: Spacing.sm },
  relatedPostTitle: { ...Typography.bodyMedium, marginBottom: 4 },
  relatedMeta: { ...Typography.small },
});
