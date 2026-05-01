import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { colors, radii, spacing } from '../theme';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  badge?: string;
  toggle?: boolean;
  toggleValue?: boolean;
  onToggleChange?: (v: boolean) => void;
  onPress?: () => void;
  destructive?: boolean;
};

export function SettingsRow({
  icon,
  label,
  value,
  badge,
  toggle,
  toggleValue,
  onToggleChange,
  onPress,
  destructive,
}: Props) {
  const tint = destructive ? colors.brand : colors.text;
  return (
    <Pressable
      onPress={onPress}
      disabled={toggle}
      style={({ pressed }) => [styles.row, pressed && !toggle && styles.pressed]}
    >
      <View style={[styles.iconWrap, destructive && styles.iconWrapDestructive]}>
        <Ionicons name={icon} size={18} color={destructive ? colors.brand : colors.textMuted} />
      </View>
      <Text style={[styles.label, { color: tint }]}>{label}</Text>
      <View style={styles.right}>
        {badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
        {value && <Text style={styles.value}>{value}</Text>}
        {toggle ? (
          <Switch
            value={!!toggleValue}
            onValueChange={onToggleChange}
            trackColor={{ false: colors.border, true: colors.brand }}
            thumbColor="#FFFFFF"
          />
        ) : (
          !destructive && (
            <Ionicons name="chevron-forward" size={18} color={colors.textSubtle} />
          )
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: 14,
  },
  pressed: {
    backgroundColor: colors.bgMuted,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radii.md,
    backgroundColor: colors.bgMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  iconWrapDestructive: {
    backgroundColor: '#FEE2E2',
  },
  label: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: colors.brand,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radii.pill,
    marginRight: spacing.sm,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  value: {
    fontSize: 13,
    color: colors.textSubtle,
    marginRight: spacing.sm,
  },
});
