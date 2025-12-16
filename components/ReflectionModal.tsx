import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ScrollView } from 'react-native';
import { useTheme, Colors } from '@/constants/theme';
import { useGoalsStore } from '@/stores/goalsStore';

interface ReflectionModalProps {
  visible: boolean;
  onClose: () => void;
}

export function ReflectionModal({ visible, onClose }: ReflectionModalProps) {
  const theme = useTheme();
  const { goals, getWeeklyConsistency, getGoalStreak } = useGoalsStore();
  const [whatHelped, setWhatHelped] = useState('');
  const [biggestChallenge, setBiggestChallenge] = useState('');

  const weeklyConsistency = getWeeklyConsistency();
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay() - 6); // Previous Monday
  const weekEnd = new Date(today);
  weekEnd.setDate(today.getDate() - today.getDay()); // Previous Sunday

  const formatWeekRange = () => {
    const startMonth = weekStart.toLocaleDateString('en-US', { month: 'short' });
    const startDay = weekStart.getDate();
    const endMonth = weekEnd.toLocaleDateString('en-US', { month: 'short' });
    const endDay = weekEnd.getDate();
    return `${startMonth} ${startDay} - ${endMonth} ${endDay}`;
  };

  const handleSave = () => {
    // TODO: Save reflection to storage
    console.log('Reflection saved:', { whatHelped, biggestChallenge });
    onClose();
  };

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <View style={[styles.modal, { backgroundColor: theme.background }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={[styles.title, { color: theme.tint }]}>JUMU&apos;AH REFLECTION</Text>
          <Text style={[styles.subtitle, { color: theme.text }]}>
            Week of {formatWeekRange()}
          </Text>

          <Text style={[styles.sectionTitle, { color: theme.text }]}>YOUR WEEK IN DEEDS</Text>

          {goals.map(goal => {
            const completedDays = Math.floor((weeklyConsistency / 7) * 7); // Approximate
            return (
              <View key={goal.id} style={styles.goalRow}>
                <Text style={[styles.goalName, { color: theme.text }]}>{goal.title}</Text>
                <Text style={[styles.goalProgress, { color: theme.tint }]}>
                  {'█'.repeat(completedDays)}{'░'.repeat(7 - completedDays)} {completedDays}/7
                </Text>
              </View>
            );
          })}

          <Text style={[styles.consistencySummary, { color: theme.text }]}>
            Overall: {Math.round((weeklyConsistency / 7) * 100)}% consistency
          </Text>

          <Text style={[styles.streakSummary, { color: '#FF6B35' }]}>
            🔥 Best Streak: {Math.max(...goals.map(g => getGoalStreak(g.id)))} days
          </Text>

          <Text style={[styles.sectionTitle, { color: theme.text }]}>📝 WEEKLY MUHASABA</Text>

          <Text style={[styles.question, { color: theme.text }]}>
            What helped you stay consistent this week?
          </Text>
          <TextInput
            style={[styles.input, { borderColor: theme.tint, color: theme.text }]}
            value={whatHelped}
            onChangeText={setWhatHelped}
            multiline
            placeholder="Share what worked for you..."
            placeholderTextColor={theme.text + '80'}
          />

          <Text style={[styles.question, { color: theme.text }]}>
            What was your biggest challenge?
          </Text>
          <TextInput
            style={[styles.input, { borderColor: theme.tint, color: theme.text }]}
            value={biggestChallenge}
            onChangeText={setBiggestChallenge}
            multiline
            placeholder="What made it difficult..."
            placeholderTextColor={theme.text + '80'}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.secondaryButton, { borderColor: theme.tint }]}
              onPress={onClose}
            >
              <Text style={[styles.secondaryButtonText, { color: theme.tint }]}>Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.primaryButton, { backgroundColor: theme.tint }]}
              onPress={handleSave}
            >
              <Text style={[styles.primaryButtonText, { color: Colors.light.background }]}>
                Save Reflection
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: 20,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  goalName: {
    fontSize: 14,
    flex: 1,
  },
  goalProgress: {
    fontSize: 12,
    fontFamily: 'monospace',
  },
  consistencySummary: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '600',
  },
  streakSummary: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '600',
  },
  question: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 2,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});