import React, { useState, useEffect } from 'react';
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
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useApp } from '@/context/AppContext';
import { Colors, Spacing, BorderRadius, Typography, Shadows, Gradients } from '@/constants/theme';
import type { UserProfile } from '@/constants/data';

export default function ProfileScreen() {
  const { isDark, profile, setProfile, removeProfile } = useApp();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = isDark ? Colors.dark : Colors.light;

  const [editing, setEditing] = useState(!profile);
  const [form, setForm] = useState<UserProfile>({
    name: profile?.name || '',
    email: profile?.email || '',
    phone: profile?.phone || '',
    company: profile?.company || '',
    address: profile?.address || '',
  });

  useEffect(() => {
    if (profile) {
      setForm(profile);
    }
  }, [profile]);

  const handleSave = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      Alert.alert('Required Fields', 'Please fill in your name, email, and phone number.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    await setProfile({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      address: form.address.trim(),
    });
    setEditing(false);
    Alert.alert('Success', 'Your profile has been saved.');
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Profile',
      'Are you sure you want to delete your profile? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await removeProfile();
            setForm({ name: '', email: '', phone: '', company: '', address: '' });
            setEditing(true);
            Alert.alert('Deleted', 'Your profile has been removed.');
          },
        },
      ]
    );
  };

  const fields = [
    { key: 'name' as const, label: 'Full Name *', placeholder: 'John Smith', icon: 'person-outline' as const },
    { key: 'email' as const, label: 'Email Address *', placeholder: 'john@example.com', icon: 'mail-outline' as const, keyboard: 'email-address' as const },
    { key: 'phone' as const, label: 'Phone Number *', placeholder: '+44 7700 900000', icon: 'call-outline' as const, keyboard: 'phone-pad' as const },
    { key: 'company' as const, label: 'Company (Optional)', placeholder: 'Your company name', icon: 'business-outline' as const },
    { key: 'address' as const, label: 'Address (Optional)', placeholder: 'Your address', icon: 'location-outline' as const },
  ];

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
          keyboardDismissMode="on-drag"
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
              <Text style={styles.heroTitle}>Profile</Text>
              <View style={{ width: 40 }} />
            </View>

            <Animated.View entering={FadeInDown.duration(500)} style={styles.avatarSection}>
              <View style={styles.avatarCircle}>
                <Ionicons name="person" size={44} color="#F1F5F9" />
              </View>
              {profile && !editing && (
                <>
                  <Text style={styles.avatarName}>{profile.name}</Text>
                  <Text style={styles.avatarEmail}>{profile.email}</Text>
                </>
              )}
            </Animated.View>
          </LinearGradient>

          <View style={styles.body}>
            {editing ? (
              <Animated.View entering={FadeInDown.delay(100).duration(500)}>
                <Text style={[styles.formTitle, { color: colors.text }]}>
                  {profile ? 'Edit Your Profile' : 'Create Your Profile'}
                </Text>
                <View style={[styles.formCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
                  {fields.map((field, i) => (
                    <View key={field.key} style={styles.field}>
                      <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>{field.label}</Text>
                      <View style={[styles.inputRow, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
                        <Ionicons name={field.icon} size={18} color={colors.textTertiary} />
                        <TextInput
                          style={[styles.input, { color: colors.text }]}
                          value={form[field.key]}
                          onChangeText={(text) => setForm((prev) => ({ ...prev, [field.key]: text }))}
                          placeholder={field.placeholder}
                          placeholderTextColor={colors.placeholder}
                          keyboardType={field.keyboard || 'default'}
                          autoCapitalize={field.key === 'email' ? 'none' : 'words'}
                        />
                      </View>
                    </View>
                  ))}

                  <TouchableOpacity
                    style={[styles.saveButton, { backgroundColor: Colors.primary }]}
                    onPress={handleSave}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
                    <Text style={styles.saveText}>Save Profile</Text>
                  </TouchableOpacity>

                  {profile && (
                    <TouchableOpacity
                      style={[styles.cancelEditButton, { borderColor: colors.border }]}
                      onPress={() => {
                        setForm(profile);
                        setEditing(false);
                      }}
                    >
                      <Text style={[styles.cancelEditText, { color: colors.textSecondary }]}>Cancel</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </Animated.View>
            ) : profile ? (
              <>
                <Animated.View entering={FadeInDown.delay(100).duration(500)}>
                  <Text style={[styles.formTitle, { color: colors.text }]}>Your Information</Text>
                  <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }, Shadows.sm]}>
                    {fields.map((field) => {
                      const value = profile[field.key];
                      if (!value) return null;
                      return (
                        <View key={field.key} style={styles.infoRow}>
                          <View style={[styles.infoIcon, { backgroundColor: `${Colors.primary}15` }]}>
                            <Ionicons name={field.icon} size={18} color={Colors.primary} />
                          </View>
                          <View style={styles.infoContent}>
                            <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>
                              {field.label.replace(' *', '').replace(' (Optional)', '')}
                            </Text>
                            <Text style={[styles.infoValue, { color: colors.text }]}>{value}</Text>
                          </View>
                        </View>
                      );
                    })}
                  </View>
                </Animated.View>

                <Animated.View entering={FadeInUp.delay(200).duration(500)} style={styles.actions}>
                  <TouchableOpacity
                    style={[styles.editButton, { backgroundColor: Colors.primary }]}
                    onPress={() => setEditing(true)}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="create-outline" size={20} color="#fff" />
                    <Text style={styles.editText}>Edit Profile</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.deleteButton, { backgroundColor: `${Colors.rose}15`, borderColor: `${Colors.rose}30` }]}
                    onPress={handleDelete}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="trash-outline" size={20} color={Colors.rose} />
                    <Text style={[styles.deleteText, { color: Colors.rose }]}>Delete Profile</Text>
                  </TouchableOpacity>
                </Animated.View>
              </>
            ) : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { paddingBottom: Spacing['2xl'] },
  heroNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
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
  avatarSection: { alignItems: 'center' },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatarName: { ...Typography.h2, color: '#F1F5F9', marginBottom: 2 },
  avatarEmail: { ...Typography.caption, color: '#94A3B8' },
  body: { paddingHorizontal: Spacing.xl, paddingTop: Spacing['2xl'] },
  formTitle: { ...Typography.h3, marginBottom: Spacing.lg },
  formCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.xl,
  },
  field: { marginBottom: Spacing.lg },
  fieldLabel: { ...Typography.captionMedium, marginBottom: 6 },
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
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: BorderRadius.lg,
    gap: 8,
    marginTop: Spacing.sm,
  },
  saveText: { ...Typography.button, color: '#fff' },
  cancelEditButton: {
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    marginTop: Spacing.md,
  },
  cancelEditText: { ...Typography.buttonSmall },
  infoCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContent: { flex: 1, marginLeft: Spacing.md },
  infoLabel: { ...Typography.label, fontSize: 9, marginBottom: 2 },
  infoValue: { ...Typography.body },
  actions: { marginTop: Spacing.xl, gap: Spacing.md },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: BorderRadius.lg,
    gap: 8,
  },
  editText: { ...Typography.button, color: '#fff' },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: 8,
  },
  deleteText: { ...Typography.buttonSmall },
});
