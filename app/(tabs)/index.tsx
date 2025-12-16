import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useTheme, Colors } from '@/constants/theme';
import { useGoalsStore } from '@/stores/goalsStore';
import { useUserStore } from '@/stores/userStore';
import { CelebrationModal } from '@/components/CelebrationModal';
import { WeeklyCalendar } from '@/components/WeeklyCalendar';
import { PrayerTimesCard } from '@/components/PrayerTimesCard';
import { ReflectionModal } from '@/components/ReflectionModal';

export default function HomeScreen() {
  const theme = useTheme();
  const { goals, addGoal, toggleGoalCompletion, getGoalStreak, getWeeklyConsistency } = useGoalsStore();
  const { user } = useUserStore();
  const [celebrationModal, setCelebrationModal] = useState<{
    visible: boolean;
    goalTitle: string;
    streakCount: number;
    goalId: string;
  } | null>(null);
  const [showReflection, setShowReflection] = useState(false);
  const weeklyConsistency = getWeeklyConsistency();

  const today = new Date();
  const dateString = today.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
  const todayString = today.toISOString().split('T')[0];

  useEffect(() => {
    // Initialize user if not exists
    if (!user) {
      useUserStore.getState().setUser({
        id: 'user1',
        createdAt: new Date(),
        currentGoalSlots: 2,
        maxGoalSlots: 2,
        consecutiveConsistentWeeks: 0,
      });
    }

    // Initialize with mock goals if none exist
    if (goals.length === 0) {
      addGoal({
        userId: 'user1',
        type: 'predefined',
        predefinedId: 'fajr',
        title: 'Pray Fajr on time',
        description: 'Mark when prayed before sunrise',
        isActive: true,
      });
      addGoal({
        userId: 'user1',
        type: 'predefined',
        predefinedId: 'morning-adhkar',
        title: 'Morning Adhkar',
        description: 'After Fajr remembrances',
        isActive: true,
      });
    }

    // Check if today is Friday and show reflection
    const today = new Date();
    if (today.getDay() === 5) { // Friday
      // TODO: Check if reflection was already done this week
      setTimeout(() => setShowReflection(true), 1000); // Delay to show after load
    }
  }, [goals.length, addGoal, user]);

  const handleToggleGoal = (goalId: string) => {
    const wasCompleted = getTodaysCompletion(goalId);
    toggleGoalCompletion(goalId, todayString);
    const nowCompleted = !wasCompleted;

    if (nowCompleted) {
      // Show celebration modal
      const goal = goals.find(g => g.id === goalId);
      const streak = getGoalStreak(goalId);
      if (goal) {
        setCelebrationModal({
          visible: true,
          goalTitle: goal.title,
          streakCount: streak,
          goalId: goal.predefinedId || goalId,
        });
      }
    }
  };

  const getTodaysCompletion = (goalId: string) => {
    const todaysLogs = useGoalsStore.getState().getTodaysLogs();
    const log = todaysLogs.find(l => l.goalId === goalId);
    return log?.completed || false;
  };

  const renderGoalCard = (goal: any) => {
    const completed = getTodaysCompletion(goal.id);
    const streak = getGoalStreak(goal.id);

    return (
      <TouchableOpacity
        key={goal.id}
        style={[styles.goalCard, { backgroundColor: completed ? '#E8F5E8' : Colors.light.background }]}
        onPress={() => handleToggleGoal(goal.id)}
      >
        <View style={styles.goalHeader}>
          <Text style={[styles.goalTitle, { color: completed ? '#4F7942' : theme.text }]}>
            {goal.title}
          </Text>
          <TouchableOpacity style={styles.checkbox}>
            <Text style={styles.checkmark}>{completed ? '✓' : '○'}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.streakContainer}>
          <Text style={styles.streakText}>
            {'● '.repeat(streak)}
            {completed ? '●' : '○'}
            {' ○ ○ ○ ○ ○ ○ ○'.slice(streak + 1)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.tint }]}>☪ HISAB</Text>
        <Text style={[styles.headerDate, { color: theme.text }]}>{dateString}</Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>TODAY&apos;S DEEDS</Text>
        {goals.map(renderGoalCard)}
      </View>

      <View style={styles.section}>
        <Text style={[styles.consistencyText, { color: theme.text }]}>
          THIS WEEK: {weeklyConsistency}/7 days consistent
        </Text>
        <View style={styles.consistencyBar}>
          <View
            style={[
              styles.consistencyFill,
              { width: `${(weeklyConsistency / 7) * 100}%`, backgroundColor: theme.tint }
            ]}
          />
        </View>
      </View>

      <WeeklyCalendar />

      <PrayerTimesCard />

      {celebrationModal && (
        <CelebrationModal
          visible={celebrationModal.visible}
          onClose={() => setCelebrationModal(null)}
          goalTitle={celebrationModal.goalTitle}
          streakCount={celebrationModal.streakCount}
          goalId={celebrationModal.goalId}
        />
      )}

      <ReflectionModal
        visible={showReflection}
        onClose={() => setShowReflection(false)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerDate: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  goalCard: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#FFF',
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4F7942',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    fontSize: 16,
    color: '#4F7942',
    fontWeight: 'bold',
  },
  streakContainer: {
    marginTop: 5,
  },
  streakText: {
    fontSize: 12,
    color: '#666',
    fontFamily: 'monospace',
  },
  consistencyText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  consistencyBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  consistencyFill: {
    height: '100%',
    borderRadius: 4,
  },
  unlockSection: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 15,
    marginTop: 20,
  },
  unlockText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#F57C00',
  },
  unlockQuote: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
  unlockSource: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 15,
    opacity: 0.8,
  },
  unlockButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  unlockButtonText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});