import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Image } from 'expo-image';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Gradients } from '@/constants/theme';
import { services, blogPosts, quickActions, COMPANY_INFO } from '@/constants/data';
import { useTabScreenBottomPadding } from '@/hooks/useTabScreenBottomPadding';

export default function HomeScreen() {
  const { isDark, profile, setDrawerOpen } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const CARD_WIDTH = Math.min(width * 0.72, 520);
  const tabBottomPad = useTabScreenBottomPadding();
  const colors = isDark ? Colors.dark : Colors.light;
  const featuredServices = services.slice(0, 5);
  const featuredBlogs = blogPosts.slice(0, 3);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={true}
        contentContainerStyle={{ paddingBottom: tabBottomPad }}
      >
        <LinearGradient
          colors={isDark ? [...Gradients.heroDark] : [...Gradients.hero]}
          style={[styles.hero, { paddingTop: insets.top + 12 }]}
        >
          <View style={styles.heroHeader}>
            <TouchableOpacity
              style={styles.menuButton}
              onPress={() => setDrawerOpen(true)}
              activeOpacity={0.7}
            >
              <Ionicons name="menu" size={24} color="#F1F5F9" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => router.push('/profile')}
              activeOpacity={0.7}
            >
              <Ionicons name="person" size={22} color="#F1F5F9" />
            </TouchableOpacity>
          </View>

          <Animated.View entering={FadeInDown.delay(100).duration(500)}>
            <Text style={styles.greeting}>{greeting()}</Text>
            <Text style={styles.heroName}>{profile?.name || 'Welcome'}</Text>
            <Text style={styles.heroTagline}>{COMPANY_INFO.tagline}</Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.statsRow}>
            {(
              [
                { label: 'Services', value: '12+', icon: 'grid-outline' as const },
                { label: 'UK Wide', value: '100%', icon: 'map-outline' as const },
                { label: 'Support', value: '24/7', icon: 'headset-outline' as const },
              ] as const
            ).map((stat) => (
              <View key={stat.label} style={styles.statItem}>
                <View style={styles.statIconWrap}>
                  <Ionicons name={stat.icon} size={20} color={Colors.primary} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </Animated.View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Quick Actions */}
          <Animated.View entering={FadeInDown.delay(250).duration(500)}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              {quickActions.map((action) => (
                <TouchableOpacity
                  key={action.id}
                  style={[
                    styles.actionCard,
                    { width: (width - 40 - 36) / 4, backgroundColor: colors.card, borderColor: colors.cardBorder },
                    Shadows.sm,
                  ]}
                  onPress={() => router.push(action.route as any)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.actionIcon, { backgroundColor: `${action.color}15` }]}>
                    <Ionicons name={action.icon as any} size={22} color={action.color} />
                  </View>
                  <Text style={[styles.actionLabel, { color: colors.text }]}>{action.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>

          {/* Featured Services */}
          <Animated.View entering={FadeInDown.delay(350).duration(500)}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Services</Text>
              <TouchableOpacity onPress={() => router.push('/services')}>
                <Text style={[styles.seeAll, { color: Colors.primary }]}>See All</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
            decelerationRate="fast"
            snapToInterval={CARD_WIDTH + 16}
          >
            {featuredServices.map((service, i) => (
              <Animated.View key={service.id} entering={FadeInRight.delay(400 + i * 80).duration(500)}>
                <TouchableOpacity
                  style={[styles.serviceCard, { width: CARD_WIDTH }]}
                  onPress={() => router.push({ pathname: '/service-details', params: { id: service.id } })}
                  activeOpacity={0.85}
                >
                  <View style={styles.serviceGradient}>
                    <Image
                      source={service.coverImage}
                      style={StyleSheet.absoluteFillObject}
                      contentFit="cover"
                      transition={300}
                    />
                    <LinearGradient
                      colors={['rgba(0,0,0,0.1)', 'rgba(11,29,53,0.88)']}
                      style={StyleSheet.absoluteFillObject}
                      start={{ x: 0.5, y: 0 }}
                      end={{ x: 0.5, y: 1 }}
                    />
                    <View style={styles.serviceCardContent}>
                      <Text style={styles.serviceCategory}>{service.category}</Text>
                      <Text style={styles.serviceName}>{service.name}</Text>
                      <Text style={styles.serviceDesc} numberOfLines={2}>
                        {service.description}
                      </Text>
                      <View style={styles.serviceFooter}>
                        <Text style={styles.serviceLink}>Learn More</Text>
                        <Ionicons name="arrow-forward" size={14} color="#FFFFFF" />
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </ScrollView>

          {/* Why Choose Us */}
          <Animated.View entering={FadeInDown.delay(500).duration(500)}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Why Choose Us</Text>
            <View style={[styles.whyCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
              {(
                [
                  { title: 'Fully Insured', desc: 'Complete goods-in-transit coverage', icon: 'shield-checkmark-outline' as const },
                  { title: 'On-Time Delivery', desc: 'Punctuality is our commitment', icon: 'time-outline' as const },
                  { title: 'Live Tracking', desc: 'Real-time shipment visibility', icon: 'navigate-outline' as const },
                  { title: 'Premium Service', desc: 'Dedicated account management', icon: 'star-outline' as const },
                ] as const
              ).map((item, i) => (
                <View
                  key={item.title}
                  style={[styles.whyItem, i < 3 && { borderBottomColor: colors.borderLight, borderBottomWidth: StyleSheet.hairlineWidth }]}
                >
                  <View style={[styles.whyIconWrap, { backgroundColor: `${Colors.primary}12` }]}>
                    <Ionicons name={item.icon} size={22} color={Colors.primary} />
                  </View>
                  <View style={styles.whyText}>
                    <Text style={[styles.whyTitle, { color: colors.text }]}>{item.title}</Text>
                    <Text style={[styles.whyDesc, { color: colors.textSecondary }]}>{item.desc}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Blog Posts */}
          <Animated.View entering={FadeInDown.delay(600).duration(500)}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Latest Insights</Text>
              <TouchableOpacity onPress={() => router.push('/blog')}>
                <Text style={[styles.seeAll, { color: Colors.primary }]}>View All</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {featuredBlogs.map((post, i) => (
            <Animated.View key={post.id} entering={FadeInDown.delay(650 + i * 80).duration(500)}>
              <TouchableOpacity
                style={[styles.blogCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}
                onPress={() => router.push({ pathname: '/blog-details', params: { id: post.id } })}
                activeOpacity={0.7}
              >
                <View style={styles.blogThumbWrap}>
                  <Image source={post.coverImage} style={styles.blogThumb} contentFit="cover" />
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.25)']}
                    style={StyleSheet.absoluteFillObject}
                  />
                </View>
                <View style={styles.blogContent}>
                  <Text style={[styles.blogCategory, { color: post.gradient[0] }]}>{post.category}</Text>
                  <Text style={[styles.blogTitle, { color: colors.text }]} numberOfLines={2}>
                    {post.title}
                  </Text>
                  <Text style={[styles.blogMeta, { color: colors.textTertiary }]}>
                    {post.readTime} \u00B7 {post.date}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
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
  hero: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing['3xl'],
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    ...Typography.captionMedium,
    color: '#94A3B8',
    marginBottom: 2,
  },
  heroName: {
    ...Typography.h1,
    color: '#F1F5F9',
    marginBottom: 4,
  },
  heroTagline: {
    ...Typography.bodySmall,
    color: Colors.primary,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing['2xl'],
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  statItem: { alignItems: 'center', flex: 1 },
  statIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginBottom: 6,
    backgroundColor: 'rgba(249,115,22,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: { ...Typography.h4, color: '#F1F5F9' },
  statLabel: { ...Typography.small, color: '#64748B' },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing['2xl'],
    width: '100%' as const,
    maxWidth: 720,
    alignSelf: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.lg,
  },
  seeAll: {
    ...Typography.buttonSmall,
    marginBottom: Spacing.lg,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: Spacing['2xl'],
  },
  actionCard: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  actionLabel: {
    ...Typography.small,
    textAlign: 'center',
  },
  horizontalList: {
    paddingRight: Spacing.xl,
    gap: 16,
    marginBottom: Spacing['2xl'],
  },
  serviceCard: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },
  serviceGradient: {
    borderRadius: BorderRadius.xl,
    minHeight: 200,
    overflow: 'hidden',
    position: 'relative',
  },
  serviceCardContent: {
    padding: Spacing.xl,
    minHeight: 200,
    justifyContent: 'flex-end',
    zIndex: 1,
  },
  serviceCategory: {
    ...Typography.label,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 4,
  },
  serviceName: {
    ...Typography.h2,
    color: '#FFFFFF',
    marginBottom: 6,
  },
  serviceDesc: {
    ...Typography.bodySmall,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: Spacing.md,
  },
  serviceFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  serviceLink: {
    ...Typography.buttonSmall,
    color: '#FFFFFF',
  },
  whyCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: Spacing['2xl'],
  },
  whyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  whyIconWrap: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  whyText: { flex: 1 },
  whyTitle: { ...Typography.h4, marginBottom: 2 },
  whyDesc: { ...Typography.caption },
  blogCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  blogThumbWrap: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  blogThumb: { width: 56, height: 56 },
  blogContent: {
    flex: 1,
    marginLeft: Spacing.md,
    marginRight: Spacing.sm,
  },
  blogCategory: {
    ...Typography.label,
    fontSize: 10,
    marginBottom: 2,
  },
  blogTitle: {
    ...Typography.bodyMedium,
    marginBottom: 2,
  },
  blogMeta: {
    ...Typography.small,
  },
});
