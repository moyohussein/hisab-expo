import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useTheme, Colors } from '@/constants/theme';
import { PrayerTimesService, PrayerTimes } from '@/lib/prayerTimes';

export function PrayerTimesCard() {
  const theme = useTheme();
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string; remaining: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPrayerTimes();
  }, []);

  const loadPrayerTimes = async () => {
    try {
      setLoading(true);
      const response = await PrayerTimesService.getPrayerTimes();
      setPrayerTimes(response.data.timings);
      setNextPrayer(PrayerTimesService.getNextPrayer(response.data.timings));
    } catch (error) {
      console.error('Failed to load prayer times:', error);
      Alert.alert('Error', 'Could not load prayer times. Please check your location permissions.');
    } finally {
      setLoading(false);
    }
  };

  const formatRemainingTime = (minutes: number): string => {
    if (minutes < 60) {
      return `${minutes}m`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.loadingText, { color: theme.text }]}>Loading prayer times...</Text>
      </View>
    );
  }

  if (!prayerTimes || !nextPrayer) {
    return (
      <View style={[styles.container, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.errorText, { color: theme.text }]}>Prayer times unavailable</Text>
        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: theme.tint }]}
          onPress={loadPrayerTimes}
        >
          <Text style={[styles.retryButtonText, { color: Colors.light.background }]}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.card, borderColor: theme.border }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.tint }]}>🕌 Prayer Times</Text>
        <TouchableOpacity onPress={loadPrayerTimes}>
          <Text style={[styles.refreshText, { color: theme.tint }]}>↻</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.nextPrayer}>
        <Text style={[styles.nextPrayerLabel, { color: theme.text }]}>Next Prayer:</Text>
        <Text style={[styles.nextPrayerName, { color: theme.tint, fontWeight: 'bold' }]}>
          {nextPrayer.name}
        </Text>
        <Text style={[styles.nextPrayerTime, { color: theme.text }]}>
          {nextPrayer.time}
        </Text>
        <Text style={[styles.remainingTime, { color: theme.success }]}>
          in {formatRemainingTime(nextPrayer.remaining)}
        </Text>
      </View>

      <View style={styles.timesGrid}>
        {Object.entries(prayerTimes).map(([prayer, time]) => (
          <View key={prayer} style={styles.timeRow}>
            <Text style={[styles.prayerName, { color: theme.text }]}>{prayer}</Text>
            <Text style={[styles.prayerTime, { color: theme.tint }]}>
              {PrayerTimesService.formatPrayerTime(time)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  refreshText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    opacity: 0.7,
  },
  errorText: {
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 10,
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'center',
  },
  retryButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  nextPrayer: {
    alignItems: 'center',
    marginBottom: 15,
    padding: 10,
    backgroundColor: 'rgba(79, 121, 66, 0.1)',
    borderRadius: 8,
  },
  nextPrayerLabel: {
    fontSize: 12,
    opacity: 0.8,
  },
  nextPrayerName: {
    fontSize: 20,
    marginVertical: 2,
  },
  nextPrayerTime: {
    fontSize: 16,
  },
  remainingTime: {
    fontSize: 14,
    marginTop: 2,
  },
  timesGrid: {
    gap: 8,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  prayerName: {
    fontSize: 16,
    fontWeight: '500',
  },
  prayerTime: {
    fontSize: 16,
    fontWeight: '600',
  },
});