import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CategoryChip } from '../components/CategoryChip';
import { FeaturedStoryCard } from '../components/FeaturedStoryCard';
import { SectionHeader } from '../components/SectionHeader';
import { StoryListItem } from '../components/StoryListItem';
import { TrendingCard } from '../components/TrendingCard';
import { categories, stories } from '../data/mockData';
import { colors, radii, spacing, typography } from '../theme';

export function DiscoverScreen() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const featured = stories.find((s) => s.featured) ?? stories[0];
  const trending = useMemo(() => stories.filter((s) => s.trending), []);
  const latest = useMemo(() => {
    const pool = stories.filter((s) => s.id !== featured.id);
    if (activeCategory === 'all') return pool;
    return pool.filter((s) => s.category.toLowerCase() === activeCategory);
  }, [activeCategory, featured.id]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.greeting}>Good morning</Text>
          <Text style={typography.display}>Discover</Text>
        </View>
        <View style={styles.headerActions}>
          <Pressable style={styles.iconBtn} hitSlop={6}>
            <Ionicons name="notifications-outline" size={20} color={colors.text} />
            <View style={styles.dot} />
          </Pressable>
        </View>
      </View>

      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color={colors.textSubtle} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search stories, topics, authors..."
          placeholderTextColor={colors.textSubtle}
          style={styles.searchInput}
        />
        <Pressable hitSlop={6} style={styles.tuneBtn}>
          <Ionicons name="options-outline" size={18} color="#FFFFFF" />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: spacing.xxl * 2 }}
        showsVerticalScrollIndicator={false}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {categories.map((cat) => (
            <CategoryChip
              key={cat.id}
              label={cat.label}
              active={cat.id === activeCategory}
              onPress={() => setActiveCategory(cat.id)}
            />
          ))}
        </ScrollView>

        <SectionHeader title="Featured" actionLabel="See all" onActionPress={() => {}} />
        <FeaturedStoryCard story={featured} />

        <SectionHeader title="Trending now" actionLabel="See all" onActionPress={() => {}} />
        <FlatList
          data={trending}
          keyExtractor={(it) => it.id}
          renderItem={({ item, index }) => <TrendingCard story={item} rank={index + 1} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trendingRow}
        />

        <SectionHeader
          title={activeCategory === 'all' ? 'Latest stories' : `In ${labelFor(activeCategory)}`}
          actionLabel="See all"
          onActionPress={() => {}}
        />
        {latest.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="newspaper-outline" size={28} color={colors.textSubtle} />
            <Text style={styles.emptyText}>No stories in this category yet.</Text>
          </View>
        ) : (
          latest.map((s, idx) => (
            <View key={s.id}>
              <StoryListItem story={s} />
              {idx < latest.length - 1 && <View style={styles.divider} />}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function labelFor(id: string): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  greeting: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 2,
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    backgroundColor: colors.bgMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    top: 9,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.brand,
    borderWidth: 1.5,
    borderColor: colors.bg,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgMuted,
    marginHorizontal: spacing.xl,
    paddingHorizontal: spacing.md,
    borderRadius: radii.lg,
    height: 46,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: spacing.sm,
    fontSize: 14,
    color: colors.text,
  },
  tuneBtn: {
    width: 32,
    height: 32,
    borderRadius: radii.sm,
    backgroundColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  chipsRow: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
  },
  trendingRow: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.xl,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    marginTop: spacing.sm,
    fontSize: 13,
    color: colors.textSubtle,
  },
});
