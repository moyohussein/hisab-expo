import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme } from '@/constants/theme';
import { useUserStore } from '@/stores/userStore';

export default function RamadanScreen() {
  const theme = useTheme();
  const { user } = useUserStore();

  // Mock Ramadan date - in real app, calculate Islamic calendar
  const ramadanStart = new Date('2026-03-01'); // Approximate
  const today = new Date();
  const daysUntilRamadan = Math.max(0, Math.ceil((ramadanStart.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));

  const getChallengePhase = () => {
    if (!user?.ramadanChallengeJoined) return null;

    const challengeStart = user.ramadanChallengeStartDate || new Date();
    const daysSinceJoin = Math.floor((today.getTime() - challengeStart.getTime()) / (1000 * 60 * 60 * 24));

    if (daysSinceJoin <= 14) return { phase: 1, name: 'Foundation', focus: 'Prayer consistency', goal: 'Pray 5 daily on time' };
    if (daysSinceJoin <= 35) return { phase: 2, name: 'Building', focus: 'Add Quran & Adhkar', goal: 'Daily Quran + Adhkar' };
    return { phase: 3, name: 'Intensity', focus: 'Night prayers + Fasting', goal: 'Qiyam + Monday/Thu fasts' };
  };

  const phase = getChallengePhase();

  if (!user?.ramadanChallengeJoined) {
    return (
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.notJoined}>
          <Text style={[styles.title, { color: theme.tint }]}>RAMADAN PREPARATION</Text>
          <Text style={[styles.message, { color: theme.text }]}>
            You haven&apos;t joined the Ramadan challenge yet.{'\n'}
            Complete onboarding to join!
          </Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.tint }]}>RAMADAN PREPARATION 2026</Text>
        <Text style={[styles.countdown, { color: theme.text }]}>
          ⏱ {daysUntilRamadan} days until Ramadan
        </Text>
      </View>

      {phase && (
        <View style={[styles.phaseCard, { borderColor: theme.tint }]}>
          <Text style={[styles.phaseTitle, { color: theme.tint }]}>
            PHASE {phase.phase}: {phase.name.toUpperCase()}
          </Text>
          <Text style={[styles.phaseFocus, { color: theme.text }]}>
            ├─ Focus: {phase.focus}
          </Text>
          <Text style={[styles.phaseGoal, { color: theme.text }]}>
            └─ Goal: {phase.goal}
          </Text>
        </View>
      )}

      <View style={styles.progressSection}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>YOUR PROGRESS</Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: '24%', backgroundColor: theme.tint } // Mock progress
            ]}
          />
        </View>
        <Text style={[styles.progressText, { color: theme.text }]}>
          Day 14 of 58
        </Text>
      </View>

      <View style={[styles.tasksSection, { borderColor: theme.tint }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>TODAY&apos;S CHALLENGE TASKS</Text>
        <View style={styles.taskList}>
          <View style={styles.task}>
            <Text style={[styles.taskText, { color: theme.text }]}>☑ Pray Fajr on time</Text>
          </View>
          <View style={styles.task}>
            <Text style={[styles.taskText, { color: theme.text }]}>☑ Pray Dhuhr on time</Text>
          </View>
          <View style={styles.task}>
            <Text style={[styles.taskText, { color: theme.text }]}>☐ Pray Asr on time</Text>
          </View>
          <View style={styles.task}>
            <Text style={[styles.taskText, { color: theme.text }]}>☐ Pray Maghrib on time</Text>
          </View>
          <View style={styles.task}>
            <Text style={[styles.taskText, { color: theme.text }]}>☐ Pray Isha on time</Text>
          </View>
        </View>
      </View>

      <View style={styles.tipsSection}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>💡 TIP OF THE DAY</Text>
        <Text style={[styles.tipText, { color: theme.text }]}>
          Set an alarm 10 min before each prayer to prepare
        </Text>
      </View>

      <View style={styles.reflectionSection}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>📖 DAILY REFLECTION</Text>
        <Text style={[styles.reflectionText, { color: theme.text }]}>
          The prayer is the pillar of the religion — Tirmidhi
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  notJoined: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  countdown: {
    fontSize: 16,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  phaseCard: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 15,
    marginBottom: 30,
  },
  phaseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  phaseFocus: {
    fontSize: 14,
    marginBottom: 5,
  },
  phaseGoal: {
    fontSize: 14,
  },
  progressSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    textAlign: 'center',
  },
  tasksSection: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    marginBottom: 30,
  },
  taskList: {
    gap: 10,
  },
  task: {
    paddingVertical: 5,
  },
  taskText: {
    fontSize: 16,
  },
  tipsSection: {
    marginBottom: 20,
  },
  tipText: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  reflectionSection: {
    marginBottom: 30,
  },
  reflectionText: {
    fontSize: 14,
    fontStyle: 'italic',
  },
});