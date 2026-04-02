import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';

export default function NotFoundScreen() {
  const { isDark } = useApp();
  const router = useRouter();
  const colors = isDark ? Colors.dark : Colors.light;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.iconWrap, { backgroundColor: colors.surfaceVariant }]}>
        <Ionicons name="compass-outline" size={56} color={colors.textTertiary} />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>Page Not Found</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        The page you are looking for does not exist.
      </Text>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: Colors.primary }]}
        onPress={() => router.replace('/')}
        activeOpacity={0.8}
      >
        <Ionicons name="home-outline" size={18} color="#fff" />
        <Text style={styles.buttonText}>Go Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing['4xl'],
  },
  iconWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  title: { ...Typography.h1, marginBottom: Spacing.sm },
  subtitle: { ...Typography.body, textAlign: 'center', marginBottom: Spacing['2xl'] },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing.md + 2,
    borderRadius: BorderRadius.full,
    gap: 8,
  },
  buttonText: { ...Typography.button, color: '#fff' },
});
