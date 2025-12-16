import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Switch } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useTheme, Colors } from '@/constants/theme';
import { useGoalsStore } from '@/stores/goalsStore';
import { useUserStore } from '@/stores/userStore';
import { NotificationService } from '@/lib/notifications';

export default function SettingsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { goals, dailyLogs } = useGoalsStore();
  const { user } = useUserStore();

  const [goalRemindersEnabled, setGoalRemindersEnabled] = useState(false);
  const [fridayReflectionsEnabled, setFridayReflectionsEnabled] = useState(false);

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data',
      'This will permanently delete all your goals, progress, and settings. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            try {
              // Clear all stores
              useGoalsStore.getState().goals = [];
              useGoalsStore.getState().dailyLogs = [];
              useUserStore.getState().user = null;

              // Clear AsyncStorage
              await AsyncStorage.clear();

              // Reset onboarding
              router.replace('/onboarding/welcome');
            } catch {
              Alert.alert('Error', 'Failed to reset data. Please try again.');
            }
          }
        }
      ]
    );
  };

  useEffect(() => {
    loadNotificationSettings();
  }, []);

  const loadNotificationSettings = async () => {
    try {
      const [goalReminders, fridayReflections] = await Promise.all([
        AsyncStorage.getItem('goalRemindersEnabled'),
        AsyncStorage.getItem('fridayReflectionsEnabled'),
      ]);

      setGoalRemindersEnabled(goalReminders === 'true');
      setFridayReflectionsEnabled(fridayReflections === 'true');
    } catch {
      console.error('Failed to load notification settings');
    }
  };

  const toggleGoalReminders = async (enabled: boolean) => {
    try {
      if (enabled) {
        await NotificationService.requestPermissions();
        // Schedule reminders for active goals
        for (const goal of goals.filter(g => g.isActive)) {
          await NotificationService.scheduleGoalReminder(goal.title);
        }
      } else {
        // Cancel all goal reminders
        for (const goal of goals) {
          await NotificationService.cancelGoalReminder(goal.title);
        }
      }

      await AsyncStorage.setItem('goalRemindersEnabled', enabled.toString());
      setGoalRemindersEnabled(enabled);
    } catch {
      Alert.alert('Error', 'Failed to update goal reminders. Please check notification permissions.');
      setGoalRemindersEnabled(!enabled);
    }
  };

  const toggleFridayReflections = async (enabled: boolean) => {
    try {
      if (enabled) {
        await NotificationService.requestPermissions();
        await NotificationService.scheduleFridayReflection();
      } else {
        await NotificationService.cancelFridayReflection();
      }

      await AsyncStorage.setItem('fridayReflectionsEnabled', enabled.toString());
      setFridayReflectionsEnabled(enabled);
    } catch {
      Alert.alert('Error', 'Failed to update Friday reflections. Please check notification permissions.');
      setFridayReflectionsEnabled(!enabled);
    }
  };

  const handleRestartOnboarding = () => {
    Alert.alert(
      'Restart Onboarding',
      'This will take you back to the beginning of the app setup.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Restart',
          onPress: () => {
            router.replace('/onboarding/welcome');
          }
        }
      ]
    );
  };

  const renderSettingSection = (title: string, children: React.ReactNode) => (
    <View style={[styles.section, { borderColor: theme.tint }]}>
      <Text style={[styles.sectionTitle, { color: theme.text }]}>{title}</Text>
      {children}
    </View>
  );

  const renderSettingItem = (
    title: string,
    subtitle?: string,
    onPress?: () => void,
    destructive?: boolean
  ) => (
    <TouchableOpacity
      style={styles.settingItem}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.settingContent}>
        <Text style={[styles.settingTitle, { color: destructive ? '#F44336' : theme.text }]}>
          {title}
        </Text>
        {subtitle && (
          <Text style={[styles.settingSubtitle, { color: theme.text }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {onPress && <Text style={[styles.settingArrow, { color: theme.text }]}>›</Text>}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.tint }]}>⚙️ SETTINGS</Text>
      </View>

      {/* App Preferences */}
      {renderSettingSection('PREFERENCES', (
        <>
          <View style={styles.settingItem}>
            <View style={styles.settingContent}>
              <Text style={[styles.settingTitle, { color: theme.text }]}>
                Goal Reminders
              </Text>
              <Text style={[styles.settingSubtitle, { color: theme.text }]}>
                Daily reminders for active goals
              </Text>
            </View>
            <Switch
              value={goalRemindersEnabled}
              onValueChange={toggleGoalReminders}
              trackColor={{ false: theme.border, true: theme.tint }}
              thumbColor={goalRemindersEnabled ? Colors.light.background : theme.text}
            />
          </View>
          <View style={styles.settingItem}>
            <View style={styles.settingContent}>
              <Text style={[styles.settingTitle, { color: theme.text }]}>
                Friday Reflections
              </Text>
              <Text style={[styles.settingSubtitle, { color: theme.text }]}>
                Weekly spiritual reflection prompts
              </Text>
            </View>
            <Switch
              value={fridayReflectionsEnabled}
              onValueChange={toggleFridayReflections}
              trackColor={{ false: theme.border, true: theme.tint }}
              thumbColor={fridayReflectionsEnabled ? Colors.light.background : theme.text}
            />
          </View>
          {renderSettingItem(
            'Theme',
            'Light mode (Dark mode coming soon)',
            () => Alert.alert('Coming Soon', 'Theme customization will be available in a future update.')
          )}
          {renderSettingItem(
            'Language',
            'English (العربية coming soon)',
            () => Alert.alert('Coming Soon', 'Arabic language support will be available in a future update.')
          )}
        </>
      ))}

      {/* Data Management */}
      {renderSettingSection('DATA MANAGEMENT', (
        <>
          {renderSettingItem(
            'Export Data',
            'Download your progress as JSON',
            () => Alert.alert('Coming Soon', 'Data export will be available in a future update.')
          )}
          {renderSettingItem(
            'Backup to Cloud',
            'Sync progress across devices',
            () => Alert.alert('Coming Soon', 'Cloud backup will be available in the premium version.')
          )}
          {renderSettingItem(
            'Restart Onboarding',
            'Go through setup again',
            handleRestartOnboarding
          )}
          {renderSettingItem(
            'Reset All Data',
            'Permanently delete everything',
            handleResetData,
            true
          )}
        </>
      ))}

      {/* Statistics */}
      {renderSettingSection('YOUR JOURNEY', (
        <>
          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: theme.text }]}>Active Goals:</Text>
            <Text style={[styles.statValue, { color: theme.tint }]}>{goals.filter(g => g.isActive).length}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: theme.text }]}>Total Logs:</Text>
            <Text style={[styles.statValue, { color: theme.tint }]}>{dailyLogs.length}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: theme.text }]}>Max Goal Slots:</Text>
            <Text style={[styles.statValue, { color: theme.tint }]}>{user?.maxGoalSlots || 2}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={[styles.statLabel, { color: theme.text }]}>Ramadan Challenge:</Text>
            <Text style={[styles.statValue, { color: theme.tint }]}>
              {user?.ramadanChallengeJoined ? 'Joined' : 'Not Joined'}
            </Text>
          </View>
        </>
      ))}

      {/* About */}
      {renderSettingSection('ABOUT HISAB', (
        <>
          <View style={styles.aboutContent}>
            <Text style={[styles.aboutTitle, { color: theme.tint }]}>Hisab - Islamic Habit Tracker</Text>
            <Text style={[styles.aboutText, { color: theme.text }]}>
              Helping Muslims build consistent Islamic habits through daily accountability and spiritual reflection.
            </Text>
            <Text style={[styles.aboutQuote, { color: theme.text }]}>
              As for those who are given their record in their right hand, they will have an easy reckoning.
            </Text>
            <Text style={[styles.aboutSource, { color: theme.text }]}>
              — Surah Al-Inshiqaq (84:7-9)
            </Text>
          </View>
          {renderSettingItem(
            'Version',
            '1.0.0 (Beta)'
          )}
          {renderSettingItem(
            'Privacy Policy',
            'How we protect your data',
            () => Alert.alert('Privacy Policy', 'Your data is stored locally on your device. We do not collect or share personal information.')
          )}
          {renderSettingItem(
            'Terms of Service',
            'App usage guidelines',
            () => Alert.alert('Terms of Service', 'By using Hisab, you agree to build positive Islamic habits and maintain spiritual consistency.')
          )}
          {renderSettingItem(
            'Contact Support',
            'Get help or send feedback',
            () => Alert.alert('Support', 'For support, please email: support@hisab.app (coming soon)')
          )}
        </>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  section: {
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    padding: 15,
    paddingBottom: 10,
    backgroundColor: '#F5F5F5',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  settingSubtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 2,
  },
  settingArrow: {
    fontSize: 20,
    opacity: 0.5,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  statLabel: {
    fontSize: 16,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  aboutContent: {
    padding: 15,
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 15,
  },
  aboutQuote: {
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 5,
  },
  aboutSource: {
    fontSize: 12,
    textAlign: 'center',
    opacity: 0.8,
  },
});