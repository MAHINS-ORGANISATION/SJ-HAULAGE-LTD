import { Tabs } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '@/context/AppContext';
import { Colors, Shadows } from '@/constants/theme';

type TabIcon = React.ComponentProps<typeof Ionicons>['name'];

const tabs: { name: string; title: string; icon: TabIcon; iconFocused: TabIcon }[] = [
  { name: 'index', title: 'Home', icon: 'home-outline', iconFocused: 'home' },
  { name: 'services', title: 'Services', icon: 'grid-outline', iconFocused: 'grid' },
  { name: 'orders', title: 'Orders', icon: 'receipt-outline', iconFocused: 'receipt' },
  { name: 'blog', title: 'Blog', icon: 'newspaper-outline', iconFocused: 'newspaper' },
  { name: 'more', title: 'More', icon: 'ellipsis-horizontal-outline', iconFocused: 'ellipsis-horizontal' },
];

export default function TabLayout() {
  const { isDark, orders } = useApp();
  const insets = useSafeAreaInsets();
  const colors = isDark ? Colors.dark : Colors.light;

  const bottomInset = Math.max(insets.bottom, Platform.OS === 'android' ? 10 : 0);
  const tabBarContentHeight = 52;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.tabBarActive,
        tabBarInactiveTintColor: colors.tabBarInactive,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.tabBarBorder,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: tabBarContentHeight + bottomInset,
          paddingTop: 8,
          paddingBottom: bottomInset,
          ...Shadows.sm,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          letterSpacing: 0.2,
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused, color }) => (
              <View>
                <Ionicons
                  name={focused ? tab.iconFocused : tab.icon}
                  size={focused ? 24 : 22}
                  color={color}
                />
                {tab.name === 'orders' && orders.length > 0 && (
                  <View style={[styles.badge, { backgroundColor: Colors.rose }]}>
                    <View style={styles.badgeInner} />
                  </View>
                )}
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -2,
    right: -6,
    width: 10,
    height: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
  },
});
