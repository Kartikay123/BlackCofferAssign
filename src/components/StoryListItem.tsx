import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Story } from '../types';
import { colors, radii, spacing } from '../theme';

type Props = {
  story: Story;
  onPress?: () => void;
};

export function StoryListItem({ story, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.8 }]}
    >
      <Image source={{ uri: story.image }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.category}>{story.category.toUpperCase()}</Text>
        <Text style={styles.title} numberOfLines={3}>
          {story.title}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={13} color={colors.textSubtle} />
          <Text style={styles.metaText}>{story.readTimeMin} min</Text>
          <View style={styles.dot} />
          <Text style={styles.metaText}>{story.publishedAt}</Text>
        </View>
      </View>
      <Pressable hitSlop={10} style={styles.bookmark}>
        <Ionicons name="bookmark-outline" size={18} color={colors.textMuted} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    alignItems: 'flex-start',
  },
  image: {
    width: 96,
    height: 96,
    borderRadius: radii.md,
    backgroundColor: colors.bgMuted,
  },
  body: {
    flex: 1,
    marginLeft: spacing.md,
    marginRight: spacing.sm,
  },
  category: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.brand,
    letterSpacing: 0.6,
    marginBottom: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: colors.textSubtle,
    marginLeft: 4,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: colors.textSubtle,
    marginHorizontal: 8,
  },
  bookmark: {
    paddingTop: 2,
  },
});
