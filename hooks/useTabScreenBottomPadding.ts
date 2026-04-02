import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Spacing } from '@/constants/theme';

/** Bottom inset for ScrollView content inside tab screens — clears the tab bar + home indicator. */
export function useTabScreenBottomPadding(extra: number = Spacing.sm) {
  return useBottomTabBarHeight() + extra;
}
