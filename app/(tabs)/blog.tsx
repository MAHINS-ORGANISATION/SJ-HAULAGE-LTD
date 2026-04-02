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
import { Image } from 'expo-image';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '@/constants/theme';
import { blogPosts } from '@/constants/data';
import { useTabScreenBottomPadding } from '@/hooks/useTabScreenBottomPadding';

export default function BlogTabScreen() {
  const { isDark, setDrawerOpen } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tabBottomPad = useTabScreenBottomPadding();
  const colors = isDark ? Colors.dark : Colors.light;

  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces
        contentContainerStyle={{ paddingBottom: tabBottomPad }}
      >
        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <TouchableOpacity
            style={[styles.menuButton, { backgroundColor: colors.surfaceVariant }]}
            onPress={() => setDrawerOpen(true)}
            accessibilityLabel="Open menu"
          >
            <Ionicons name="menu" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Blog</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.content}>
          <Animated.View entering={FadeInDown.delay(50).duration(500)}>
            <Text style={[styles.sectionLabel, { color: colors.textTertiary }]}>FEATURED</Text>
            <TouchableOpacity
              style={[styles.featuredCard, Shadows.md]}
              onPress={() => router.push({ pathname: '/blog-details', params: { id: featuredPost.id } })}
              activeOpacity={0.85}
            >
              <View style={styles.featuredGradient}>
                <Image
                  source={featuredPost.coverImage}
                  style={StyleSheet.absoluteFillObject}
                  contentFit="cover"
                  transition={300}
                />
                <LinearGradient
                  colors={['rgba(0,0,0,0.15)', 'rgba(15,23,42,0.92)']}
                  style={StyleSheet.absoluteFillObject}
                  start={{ x: 0.5, y: 0 }}
                  end={{ x: 0.5, y: 1 }}
                />
                <View style={styles.featuredBadge}>
                  <Ionicons name="star" size={12} color="#F59E0B" />
                  <Text style={styles.featuredBadgeText}>Featured</Text>
                </View>
                <Text style={styles.featuredCategory}>{featuredPost.category}</Text>
                <Text style={styles.featuredTitle}>{featuredPost.title}</Text>
                <Text style={styles.featuredExcerpt} numberOfLines={2}>
                  {featuredPost.excerpt}
                </Text>
                <View style={styles.featuredMeta}>
                  <Text style={styles.featuredMetaText}>{featuredPost.readTime}</Text>
                  <View style={styles.metaDot} />
                  <Text style={styles.featuredMetaText}>{featuredPost.date}</Text>
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(150).duration(500)}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>All Articles</Text>
          </Animated.View>

          {otherPosts.map((post, i) => (
            <Animated.View key={post.id} entering={FadeInDown.delay(200 + i * 70).duration(400)}>
              <TouchableOpacity
                style={[styles.postCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}
                onPress={() => router.push({ pathname: '/blog-details', params: { id: post.id } })}
                activeOpacity={0.7}
              >
                <View style={styles.postThumbWrap}>
                  <Image source={post.coverImage} style={styles.postThumb} contentFit="cover" />
                  <LinearGradient colors={['transparent', 'rgba(0,0,0,0.2)']} style={StyleSheet.absoluteFillObject} />
                </View>
                <View style={styles.postContent}>
                  <View style={styles.postCategoryRow}>
                    <View style={[styles.categoryChip, { backgroundColor: `${post.gradient[0]}15` }]}>
                      <Text style={[styles.categoryChipText, { color: post.gradient[0] }]}>{post.category}</Text>
                    </View>
                  </View>
                  <Text style={[styles.postTitle, { color: colors.text }]} numberOfLines={2}>
                    {post.title}
                  </Text>
                  <Text style={[styles.postExcerpt, { color: colors.textSecondary }]} numberOfLines={2}>
                    {post.excerpt}
                  </Text>
                  <View style={styles.postMeta}>
                    <Ionicons name="time-outline" size={12} color={colors.textTertiary} />
                    <Text style={[styles.postMetaText, { color: colors.textTertiary }]}>{post.readTime}</Text>
                    <View style={[styles.metaDotSmall, { backgroundColor: colors.textTertiary }]} />
                    <Text style={[styles.postMetaText, { color: colors.textTertiary }]}>{post.date}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { ...Typography.h2 },
  content: { paddingHorizontal: Spacing.xl },
  sectionLabel: { ...Typography.label, marginBottom: Spacing.sm },
  featuredCard: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: Spacing['2xl'],
  },
  featuredGradient: {
    padding: Spacing['2xl'],
    minHeight: 260,
    justifyContent: 'flex-end',
    position: 'relative',
    overflow: 'hidden',
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    gap: 4,
    marginBottom: Spacing.md,
  },
  featuredBadgeText: { ...Typography.small, color: '#fff' },
  featuredCategory: { ...Typography.label, color: 'rgba(255,255,255,0.7)', marginBottom: 6 },
  featuredTitle: { ...Typography.h2, color: '#fff', marginBottom: Spacing.sm },
  featuredExcerpt: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.85)', marginBottom: Spacing.md },
  featuredMeta: { flexDirection: 'row', alignItems: 'center' },
  featuredMetaText: { ...Typography.small, color: 'rgba(255,255,255,0.6)' },
  metaDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.4)', marginHorizontal: 8 },
  sectionTitle: { ...Typography.h3, marginBottom: Spacing.lg },
  postCard: {
    flexDirection: 'row',
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  postThumbWrap: {
    width: 72,
    height: 72,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  postThumb: { width: 72, height: 72 },
  postContent: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  postCategoryRow: { flexDirection: 'row', marginBottom: 4 },
  categoryChip: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  categoryChipText: { ...Typography.label, fontSize: 9 },
  postTitle: { ...Typography.h4, fontSize: 15, marginBottom: 4 },
  postExcerpt: { ...Typography.caption, lineHeight: 18, marginBottom: 6 },
  postMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  postMetaText: { ...Typography.small },
  metaDotSmall: { width: 3, height: 3, borderRadius: 2, marginHorizontal: 4 },
});
