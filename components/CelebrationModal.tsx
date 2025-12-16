import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { useTheme } from '@/constants/theme';
import { IslamicContent } from '@/constants/islamicContent';

interface CelebrationModalProps {
  visible: boolean;
  onClose: () => void;
  goalTitle: string;
  streakCount: number;
  goalId?: string;
}

export function CelebrationModal({
  visible,
  onClose,
  goalTitle,
  streakCount,
  goalId,
}: CelebrationModalProps) {
  const theme = useTheme();

  // Get celebration content based on goal
  const celebrationContent = goalId && IslamicContent.celebrations[goalId as keyof typeof IslamicContent.celebrations]
    ? IslamicContent.celebrations[goalId as keyof typeof IslamicContent.celebrations]
    : IslamicContent.celebrations.default;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.modal, { backgroundColor: theme.background }]}>
          <Text style={[styles.title, { color: theme.tint }]}>✓ ALHAMDULILLAH!</Text>

          <Text style={[styles.goalText, { color: theme.text }]}>
            {goalTitle} completed
          </Text>

          {streakCount > 0 && (
            <Text style={[styles.streakText, { color: '#FF6B35' }]}>
              🔥 {streakCount} day streak!
            </Text>
          )}

          <Text style={[styles.quote, { color: theme.text }]}>
            {celebrationContent.quote}
          </Text>

          <Text style={[styles.source, { color: theme.text }]}>
            — {celebrationContent.source}
          </Text>

          <TouchableOpacity
            style={[styles.doneButton, { backgroundColor: theme.tint }]}
            onPress={onClose}
          >
            <Text style={[styles.doneButtonText, { color: '#FFFFFF' }]}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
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
    margin: 20,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  goalText: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
  },
  streakText: {
    fontSize: 16,
    marginBottom: 20,
    fontWeight: '600',
  },
  quote: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  source: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
    opacity: 0.8,
  },
  doneButton: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    minWidth: 120,
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});