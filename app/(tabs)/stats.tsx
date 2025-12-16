import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTheme, Colors } from '@/constants/theme';
import { useGoalsStore } from '@/stores/goalsStore';
import { useUserStore } from '@/stores/userStore';

export default function StatsScreen() {
  const theme = useTheme();
  const { goals, dailyLogs, getGoalStreak, getWeeklyConsistency } = useGoalsStore();
  const { user } = useUserStore();

  // Calculate statistics
  const totalGoals = goals.length;
  const activeGoals = goals.filter(g => g.isActive).length;
  const completedToday = dailyLogs.filter(log =>
    log.date === new Date().toISOString().split('T')[0] && log.completed
  ).length;

  const weeklyConsistency = getWeeklyConsistency();
  const bestStreak = Math.max(...goals.map(g => getGoalStreak(g.id)), 0);

  // Calculate overall completion rate (simplified)
  const totalLogs = dailyLogs.length;
  const completedLogs = dailyLogs.filter(log => log.completed).length;
  const overallCompletionRate = totalLogs > 0 ? Math.round((completedLogs / totalLogs) * 100) : 0;

  const renderStatCard = (title: string, value: string | number, subtitle?: string) => (
    <View style={[styles.statCard, { backgroundColor: Colors.light.background, borderColor: theme.tint }]}>
      <Text style={[styles.statValue, { color: theme.tint }]}>{value}</Text>
      <Text style={[styles.statTitle, { color: theme.text }]}>{title}</Text>
      {subtitle && <Text style={[styles.statSubtitle, { color: theme.text }]}>{subtitle}</Text>}
    </View>
  );

  const renderGoalStats = () => (
    goals.map(goal => {
      const streak = getGoalStreak(goal.id);
      const goalLogs = dailyLogs.filter(log => log.goalId === goal.id);
      const goalCompleted = goalLogs.filter(log => log.completed).length;
      const goalRate = goalLogs.length > 0 ? Math.round((goalCompleted / goalLogs.length) * 100) : 0;

      return (
        <View key={goal.id} style={[styles.goalStat, { borderColor: theme.tint }]}>
          <View style={styles.goalHeader}>
            <Text style={[styles.goalName, { color: theme.text }]}>{goal.title}</Text>
            <Text style={[styles.goalRate, { color: theme.tint }]}>{goalRate}%</Text>
          </View>
          <View style={styles.goalDetails}>
            <Text style={[styles.goalDetail, { color: theme.text }]}>
              🔥 {streak} day streak
            </Text>
            <Text style={[styles.goalDetail, { color: theme.text }]}>
              ✓ {goalCompleted} completed
            </Text>
          </View>
        </View>
      );
    })
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.tint }]}>📊 YOUR PROGRESS</Text>
      </View>

      {/* Overall Stats */}
      <View style={styles.statsGrid}>
        {renderStatCard('Weekly Consistency', `${weeklyConsistency}/7`, 'days this week')}
        {renderStatCard('Best Streak', bestStreak, 'days in a row')}
        {renderStatCard('Overall Rate', `${overallCompletionRate}%`, 'completion rate')}
        {renderStatCard('Active Goals', activeGoals, 'currently tracking')}
      </View>

      {/* Today's Summary */}
      <View style={[styles.section, { borderColor: theme.tint }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>TODAY&apos;S SUMMARY</Text>
        <Text style={[styles.todayStats, { color: theme.text }]}>
          Completed: {completedToday}/{totalGoals} goals
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: totalGoals > 0 ? `${(completedToday / totalGoals) * 100}%` : '0%',
                backgroundColor: theme.tint
              }
            ]}
          />
        </View>
      </View>

      {/* Goal Performance */}
      <View style={[styles.section, { borderColor: theme.tint }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>GOAL PERFORMANCE</Text>
        {goals.length > 0 ? renderGoalStats() : (
          <Text style={[styles.emptyText, { color: theme.text }]}>
            No goals yet. Complete onboarding to start tracking!
          </Text>
        )}
      </View>

      {/* Ramadan Challenge Progress */}
      {user?.ramadanChallengeJoined && (
        <View style={[styles.section, { borderColor: theme.tint }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>RAMADAN CHALLENGE</Text>
          <Text style={[styles.ramadanText, { color: theme.text }]}>
            Challenge joined! Track your Ramadan preparation in the Ramadan tab.
          </Text>
        </View>
      )}

      {/* Motivational Quote */}
      <View style={[styles.quoteSection, { backgroundColor: '#E8F5E8' }]}>
        <Text style={[styles.quote, { color: theme.text }]}>
          Take account of yourselves before you are taken to account.
        </Text>
        <Text style={[styles.quoteSource, { color: theme.text }]}>
          — Umar ibn Al-Khattab (RA)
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
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    minWidth: 150,
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  statSubtitle: {
    fontSize: 12,
    opacity: 0.8,
    textAlign: 'center',
    marginTop: 2,
  },
  section: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  todayStats: {
    fontSize: 16,
    marginBottom: 10,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  goalStat: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  goalName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  goalRate: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  goalDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  goalDetail: {
    fontSize: 14,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
  },
  ramadanText: {
    fontSize: 14,
    lineHeight: 20,
  },
  quoteSection: {
    borderRadius: 12,
    padding: 20,
    marginTop: 10,
  },
  quote: {
    fontSize: 16,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 10,
  },
  quoteSource: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.8,
  },
});