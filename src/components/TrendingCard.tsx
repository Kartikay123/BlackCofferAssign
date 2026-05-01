import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Story } from '../types';
import { colors, radii, spacing } from '../theme';

type Props = {
  story: Story;
  rank: number;
  onPress?: () => void;
};

export function TrendingCard({ story, rank, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <Image source={{ uri: story.image }} style={styles.image} />
      <View style={styles.rankBadge}>
        <Text style={styles.rankText}>#{rank}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.category}>{story.category}</Text>
        <Text style={styles.title} numberOfLines={3}>
          {story.title}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="eye-outline" size={12} color={colors.textSubtle} />
          <Text style={styles.metaText}>{formatViews(story.views)}</Text>
          <View style={styles.dot} />
          <Text style={styles.metaText}>{story.publishedAt}</Text>
        </View>
      </View>
    </Pressable>
  );
}

function formatViews(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k views`;
  return `${n} views`;
}

const styles = StyleSheet.create({
  card: {
    width: 220,
    marginRight: spacing.md,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    width: '100%',
    height: 120,
    backgroundColor: colors.bgMuted,
  },
  rankBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.bg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radii.sm,
  },
  rankText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.brand,
  },
  body: {
    padding: spacing.md,
  },
  category: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.brand,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    lineHeight: 19,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 11,
    color: colors.textSubtle,
    marginLeft: 4,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.textSubtle,
    marginHorizontal: 6,
  },
});
