import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SettingsRow } from '../components/SettingsRow';
import { StatPill } from '../components/StatPill';
import { userProfile } from '../data/mockData';
import { colors, radii, shadow, spacing, typography } from '../theme';

export function ProfileScreen() {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.headerRow}>
        <Text style={typography.display}>Profile</Text>
        <Pressable style={styles.iconBtn} hitSlop={6}>
          <Ionicons name="settings-outline" size={20} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: spacing.xxl * 2 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroWrap}>
          <LinearGradient
            colors={['#0F172A', '#1E293B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroBg}
          />
          <View style={styles.heroContent}>
            <Image source={{ uri: userProfile.avatar }} style={styles.avatar} />
            <Text style={styles.name}>{userProfile.name}</Text>
            <Text style={styles.handle}>{userProfile.handle}</Text>
            <Text style={styles.bio}>{userProfile.bio}</Text>
            <View style={styles.heroBtnRow}>
              <Pressable
                style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.85 }]}
                onPress={() => Alert.alert('Edit profile', 'Hook this up to a real form.')}
              >
                <Ionicons name="create-outline" size={16} color="#FFFFFF" />
                <Text style={styles.primaryBtnText}>Edit profile</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.secondaryBtn, pressed && { opacity: 0.7 }]}
                onPress={() => Alert.alert('Share', 'Share profile link.')}
              >
                <Ionicons name="share-outline" size={16} color={colors.text} />
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.statsCard}>
          <StatPill value={userProfile.stats.saved} label="Saved" />
          <View style={styles.statDivider} />
          <StatPill value={userProfile.stats.reading} label="Reading" />
          <View style={styles.statDivider} />
          <StatPill value={userProfile.stats.following} label="Following" />
        </View>

        <Section title="Activity">
          <SettingsRow
            icon="bookmark-outline"
            label="Saved articles"
            value={`${userProfile.stats.saved}`}
            onPress={() => {}}
          />
          <Divider />
          <SettingsRow icon="time-outline" label="Reading history" onPress={() => {}} />
          <Divider />
          <SettingsRow icon="download-outline" label="Downloads" value="3" onPress={() => {}} />
        </Section>

        <Section title="Preferences">
          <SettingsRow
            icon="notifications-outline"
            label="Push notifications"
            toggle
            toggleValue={pushEnabled}
            onToggleChange={setPushEnabled}
          />
          <Divider />
          <SettingsRow
            icon="moon-outline"
            label="Dark mode"
            toggle
            toggleValue={darkMode}
            onToggleChange={setDarkMode}
          />
          <Divider />
          <SettingsRow icon="language-outline" label="Language" value="English" onPress={() => {}} />
          <Divider />
          <SettingsRow
            icon="text-outline"
            label="Reading size"
            value="Medium"
            onPress={() => {}}
          />
        </Section>

        <Section title="Support">
          <SettingsRow
            icon="help-circle-outline"
            label="Help center"
            onPress={() => {}}
          />
          <Divider />
          <SettingsRow
            icon="shield-checkmark-outline"
            label="Privacy policy"
            onPress={() => {}}
          />
          <Divider />
          <SettingsRow
            icon="document-text-outline"
            label="Terms of service"
            onPress={() => {}}
          />
          <Divider />
          <SettingsRow
            icon="information-circle-outline"
            label="About BWStory"
            value="v1.0.0"
            onPress={() => {}}
          />
        </Section>

        <View style={{ height: spacing.lg }} />

        <Section title="">
          <SettingsRow
            icon="log-out-outline"
            label="Log out"
            destructive
            onPress={() =>
              Alert.alert('Log out', 'Are you sure you want to log out?', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Log out', style: 'destructive' },
              ])
            }
          />
        </Section>

        <Text style={styles.footer}>BWStory · v1.0.0 (1)</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      {!!title && <Text style={styles.sectionTitle}>{title}</Text>}
      <View style={styles.card}>{children}</View>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bgMuted,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.bgMuted,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  heroWrap: {
    marginHorizontal: spacing.xl,
    borderRadius: radii.xl,
    overflow: 'hidden',
    ...shadow.card,
  },
  heroBg: {
    ...StyleSheet.absoluteFillObject,
  },
  heroContent: {
    padding: spacing.xl,
    paddingTop: spacing.xxl,
    alignItems: 'center',
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.25)',
    marginBottom: spacing.md,
    backgroundColor: '#1E293B',
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  handle: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
    marginBottom: spacing.sm,
  },
  bio: {
    fontSize: 13,
    color: '#CBD5E1',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  heroBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.brand,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderRadius: radii.pill,
    gap: 6,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  secondaryBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.xl,
    marginTop: spacing.lg,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  section: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: 64,
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: colors.textSubtle,
    marginTop: spacing.xl,
  },
});
