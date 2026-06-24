import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { palette, spacing, motion } from '../../theme/tokens';

const TAB_META: Record<
  string,
  { label: string; icon: keyof typeof Ionicons.glyphMap }
> = {
  index: { label: 'Home', icon: 'home' },
  vault: { label: 'Vault', icon: 'folder-open' },
  timeline: { label: 'Timeline', icon: 'time' },
  insights: { label: 'Insights', icon: 'analytics' },
  profile: { label: 'Profile', icon: 'person' },
};

export function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const barHeight = 60 + Math.max(insets.bottom, 8);

  return (
    <View
      style={[
        styles.bar,
        {
          height: barHeight,
          paddingBottom: Math.max(insets.bottom, 8),
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const meta =
          TAB_META[route.name] ?? { label: route.name, icon: 'ellipse' };

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tab}
            onPress={onPress}
            activeOpacity={motion.pressOpacity}
          >
            <Ionicons
              name={focused ? meta.icon : (`${meta.icon}-outline` as any) || meta.icon}
              size={24}
              color={focused ? palette.primary : palette.textLight}
            />
            <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
              {meta.label}
            </Text>
            {focused ? <View style={styles.activeDot} /> : <View style={styles.inactiveDotPlaceholder} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: palette.white,
    borderTopWidth: 1,
    borderTopColor: palette.grey,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.sm,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingTop: spacing.xs,
    gap: 4,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: palette.textLight,
    marginTop: 2,
  },
  tabLabelActive: {
    color: palette.primary,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: palette.primary,
    marginTop: 2,
  },
  inactiveDotPlaceholder: {
    width: 4,
    height: 4,
    marginTop: 2,
  }
});
