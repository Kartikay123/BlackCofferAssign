import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Story } from '../types';
import { colors, radii, shadow, spacing } from '../theme';

type Props = {
  story: Story;
  onPress?: () => void;
};

export function FeaturedStoryCard({ story, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.92 }]}>
      <Image source={{ uri: story.image }} style={styles.image} />
      <LinearGradient
        colors={['transparent', 'rgba(15,23,42,0.15)', 'rgba(15,23,42,0.92)']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{story.category}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={3}>
          {story.title}
        </Text>
        <View style={styles.metaRow}>
          <Image source={{ uri: story.authorAvatar }} style={styles.avatar} />
          <Text style={styles.author}>{story.author}</Text>
          <View style={styles.dot} />
          <Ionicons name="time-outline" size={13} color="#E2E8F0" />
          <Text style={styles.metaText}>{story.readTimeMin} min read</Text>
          <View style={styles.dot} />
          <Text style={styles.metaText}>{story.publishedAt}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 280,
    borderRadius: radii.xl,
    overflow: 'hidden',
    marginHorizontal: spacing.xl,
    backgroundColor: colors.bgMuted,
    ...shadow.card,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    backgroundColor: colors.brand,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.sm,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  content: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
  },
  title: {
    fontSize: 19,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 25,
    marginBottom: spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    marginRight: 8,
    backgroundColor: '#1E293B',
  },
  author: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#94A3B8',
    marginHorizontal: 8,
  },
  metaText: {
    fontSize: 12,
    color: '#E2E8F0',
    marginLeft: 4,
  },
});
