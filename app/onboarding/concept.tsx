import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useTheme, Colors } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';

export default function ConceptScreen() {
  const router = useRouter();
  const theme = useTheme();

  const handleNext = () => {
    router.push('/onboarding/goals');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <Image
          source={require('@/assets/images/onboarding-start.png')}
          style={styles.image}
          contentFit="contain"
        />
        <ThemedText style={styles.title}>The Concept of Hisab</ThemedText>
        <ThemedText style={styles.description}>
          Hisab (الحساب) is the Islamic concept of accountability before Allah on the Day of Judgment. Every soul will receive their Book of Deeds - those who receive it in their right hand are the successful believers destined for Paradise.
        </ThemedText>
        <ThemedText style={styles.quote}>
          Those who receive their book in their right hand will have an easy reckoning...
        </ThemedText>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.secondaryButton, { borderColor: theme.tint }]}
            onPress={handleBack}
          >
            <Text style={[styles.secondaryButtonText, { color: theme.tint }]}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: theme.tint }]}
            onPress={handleNext}
          >
            <Text style={[styles.primaryButtonText, { color: Colors.light.background }]}>Continue</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.progressContainer}>
        <View style={[styles.progressDot, { backgroundColor: '#ddd' }]} />
        <View style={[styles.progressDot, { backgroundColor: theme.tint }]} />
        <View style={[styles.progressDot, { backgroundColor: '#ddd' }]} />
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
    flex: 1,
    justifyContent: 'center',
  },
  image: {
    width: 220,
    height: 220,
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  quote: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 40,
    fontStyle: 'italic',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  primaryButton: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
    minWidth: 120,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  secondaryButton: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 2,
    minWidth: 120,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
});