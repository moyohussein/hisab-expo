import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useTheme, Colors } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';

export default function WelcomeScreen() {
  const router = useRouter();
  const theme = useTheme();

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const completed = await AsyncStorage.getItem('onboardingCompleted');
        if (completed === 'true') {
          router.replace('/(tabs)');
        }
      } catch (error) {
        console.error('Failed to check onboarding status:', error);
      }
    };

    checkOnboarding();
  }, [router]);

  const handleNext = () => {
    router.push('/onboarding/concept');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <Image
          source={require('@/assets/images/onboarding-welcome.png')}
          style={styles.image}
          contentFit="contain"
        />
        <ThemedText style={styles.title}>Welcome to Hisab</ThemedText>
        <ThemedText style={styles.subtitle}>As for those who are given their record in their right hand, they will have an easy reckoning.</ThemedText>
        <ThemedText style={styles.quote}>— Surah Al-Inshiqaq (84:7-9)</ThemedText>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.tint }]}
          onPress={handleNext}
        >
          <Text style={[styles.buttonText, { color: Colors.light.background }]}>Bismillah, Begin</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.progressContainer}>
        <View style={[styles.progressDot, { backgroundColor: theme.tint }]} />
        <View style={[styles.progressDot, { backgroundColor: '#ddd' }]} />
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
    maxWidth: 300,
    flex: 1,
    justifyContent: 'center',
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 24,
  },
  quote: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 40,
    fontStyle: 'italic',
  },
  button: {
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 200,
  },
  buttonText: {
    fontSize: 18,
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