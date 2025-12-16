import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme, Colors } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { useUserStore } from '@/stores/userStore';

export default function RamadanPrepScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { joinRamadanChallenge } = useUserStore();

  const handleJoinChallenge = () => {
    joinRamadanChallenge();
    router.push('/(tabs)');
  };

  const handleMaybeLater = () => {
    router.push('/(tabs)');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <ThemedText style={styles.title}>Ramadan Preparation</ThemedText>
        <ThemedText style={styles.subtitle}>Ramadan 2026 is ~60 days away!</ThemedText>
        <ThemedText style={styles.description}>
          Would you like to join the Ramadan Preparation Challenge? Build spiritual momentum before Ramadan arrives with guided daily tasks.
        </ThemedText>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: theme.tint }]}
            onPress={handleJoinChallenge}
          >
            <Text style={[styles.primaryButtonText, { color: Colors.light.background }]}>Join Challenge</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.secondaryButton, { borderColor: theme.tint }]}
            onPress={handleMaybeLater}
          >
            <Text style={[styles.secondaryButtonText, { color: theme.tint }]}>Maybe Later</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    maxWidth: 350,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
    color: '#4F7942',
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  primaryButton: {
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 20,
    minWidth: 130,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  secondaryButton: {
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 2,
    minWidth: 130,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});