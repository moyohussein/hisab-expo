import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme, Colors } from '@/constants/theme';
import { useGoalsStore } from '@/stores/goalsStore';

export function WeeklyCalendar() {
  const theme = useTheme();
  const { goals, dailyLogs } = useGoalsStore();

  const getWeekDays = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday

    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      days.push({
        date: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('en-US', { weekday: 'short' }),
        day: date.getDate(),
        isToday: date.toDateString() === today.toDateString(),
      });
    }
    return days;
  };

  const getDayStatus = (dateString: string) => {
    const dayLogs = dailyLogs.filter(log => log.date === dateString);
    const totalGoals = goals.length;
    const completedGoals = dayLogs.filter(log => log.completed).length;

    if (completedGoals === 0) return 'missed';
    if (completedGoals === totalGoals) return 'done';
    return 'late';
  };

  const getStatusSymbol = (status: string) => {
    switch (status) {
      case 'done': return '█';
      case 'late': return '▓';
      case 'missed': return '░';
      default: return '·';
    }
  };

  const weekDays = getWeekDays();

  return (
    <View style={[styles.container, { backgroundColor: Colors.light.background, borderColor: theme.tint }]}>
      <Text style={[styles.title, { color: theme.text }]}>THIS WEEK&apos;S CONSISTENCY</Text>

      <View style={styles.calendarHeader}>
        {weekDays.map(day => (
          <Text key={day.date} style={[styles.dayLabel, { color: theme.text }]}>
            {day.label}
          </Text>
        ))}
      </View>

      <View style={styles.calendarRow}>
        {weekDays.map(day => {
          const status = getDayStatus(day.date);
          const symbol = getStatusSymbol(status);
          return (
            <View key={day.date} style={styles.dayCell}>
              <Text style={[
                styles.dayNumber,
                { color: day.isToday ? theme.tint : theme.text }
              ]}>
                {day.day}
              </Text>
              <Text style={[
                styles.statusSymbol,
                {
                  color: status === 'done' ? '#4CAF50' :
                         status === 'late' ? '#FF9800' : '#F44336'
                }
              ]}>
                {symbol}
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.legend}>
        <Text style={[styles.legendText, { color: theme.text }]}>
          <Text style={{ color: '#4CAF50' }}>█</Text> Done  {' '}
          <Text style={{ color: '#FF9800' }}>▓</Text> Late  {' '}
          <Text style={{ color: '#F44336' }}>░</Text> Missed
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    textTransform: 'uppercase',
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  dayLabel: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    width: 40,
  },
  calendarRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  dayCell: {
    alignItems: 'center',
    width: 40,
  },
  dayNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statusSymbol: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  legend: {
    alignItems: 'center',
  },
  legendText: {
    fontSize: 12,
    textAlign: 'center',
  },
});