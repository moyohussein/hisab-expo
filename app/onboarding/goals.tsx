import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useTheme, Colors } from "@/constants/theme";
import { ThemedText } from "@/components/themed-text";
import { useGoalsStore } from "@/stores/goalsStore";

const GOALS = [
  {
    id: "fajr",
    title: "Pray Fajr on time",
    description: "Mark when prayed before sunrise",
  },
  {
    id: "prayers",
    title: "Pray all 5 daily prayers",
    description: "Track each of the 5 fardh prayers",
  },
  {
    id: "morning-adhkar",
    title: "Morning Adhkar",
    description: "After Fajr remembrances",
  },
  {
    id: "evening-adhkar",
    title: "Evening Adhkar",
    description: "Before Maghrib remembrances",
  },
  { id: "quran", title: "Read Quran daily", description: "Any amount" },
  {
    id: "tahajjud",
    title: "Pray Tahajjud",
    description: "Night prayer before Fajr",
  },
  {
    id: "fasting",
    title: "Fast Mondays & Thursdays",
    description: "Sunnah fasts",
  },
  { id: "sadaqah", title: "Give daily Sadaqah", description: "Any amount" },
];

export default function GoalsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { addGoal } = useGoalsStore();
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const toggleGoal = (goalId: string) => {
    if (selectedGoals.includes(goalId)) {
      setSelectedGoals((prev) => prev.filter((id) => id !== goalId));
    } else if (selectedGoals.length < 2) {
      setSelectedGoals((prev) => [...prev, goalId]);
    }
  };

  const handleNext = async () => {
    if (selectedGoals.length > 0) {
      try {
        await AsyncStorage.setItem("onboardingCompleted", "true");

        // Save selected goals to store
        selectedGoals.forEach((goalId) => {
          const goalData = GOALS.find((g) => g.id === goalId);
          if (goalData) {
            addGoal({
              userId: "user1", // TODO: get from user store
              type: "predefined",
              predefinedId: goalId,
              title: goalData.title,
              description: goalData.description,
              isActive: true,
            });
          }
        });

        router.push("/onboarding/ramadan");
      } catch (error) {
        console.error("Failed to save onboarding status:", error);
        // Still proceed
        router.push("/onboarding/ramadan");
      }
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image
            source={require("@/assets/images/onboarding-tracker.png")}
            style={styles.image}
            contentFit="contain"
          />
          <ThemedText style={styles.title}>Start with Focus</ThemedText>
          <ThemedText style={styles.subtitle}>
            The Prophet ﷺ said: The most beloved deeds to Allah are those done
            consistently, even if small.
          </ThemedText>
          <ThemedText style={styles.instruction}>
            You can choose UP TO 2 goals to start. Build consistency to unlock
            more.
          </ThemedText>
          <Text style={[styles.selectionCount, { color: theme.tint }]}>
            Selected: {selectedGoals.length}/2
          </Text>
        </View>

        <View style={styles.goalsContainer}>
          {GOALS.map((goal) => {
            const isSelected = selectedGoals.includes(goal.id);
            const isDisabled = !isSelected && selectedGoals.length >= 2;

            return (
              <TouchableOpacity
                key={goal.id}
                style={[
                  styles.goalCard,
                  {
                    backgroundColor: isSelected ? theme.tint : theme.background,
                    borderColor: theme.tint,
                    opacity: isDisabled ? 0.5 : 1,
                  },
                ]}
                onPress={() => toggleGoal(goal.id)}
                disabled={isDisabled}
              >
                <Text
                  style={[
                    styles.goalTitle,
                    {
                      color: isSelected ? Colors.light.background : theme.text,
                    },
                  ]}
                >
                  {goal.title}
                </Text>
                <Text
                  style={[
                    styles.goalDescription,
                    {
                      color: isSelected ? Colors.light.background : theme.text,
                    },
                  ]}
                >
                  {goal.description}
                </Text>
                {isSelected && (
                  <View style={styles.checkmark}>
                    <Text style={styles.checkmarkText}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.secondaryButton, { borderColor: theme.tint }]}
            onPress={handleBack}
          >
            <Text style={[styles.secondaryButtonText, { color: theme.tint }]}>
              Back
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.primaryButton,
              {
                backgroundColor: selectedGoals.length > 0 ? theme.tint : "#ccc",
              },
            ]}
            onPress={handleNext}
            disabled={selectedGoals.length === 0}
          >
            <Text
              style={[
                styles.primaryButtonText,
                { color: Colors.light.background },
              ]}
            >
              Start My Journey
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <View style={styles.progressContainer}>
        <View style={[styles.progressDot, { backgroundColor: "#ddd" }]} />
        <View style={[styles.progressDot, { backgroundColor: "#ddd" }]} />
        <View style={[styles.progressDot, { backgroundColor: theme.tint }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 15,
    fontStyle: "italic",
  },
  instruction: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 15,
    lineHeight: 22,
  },
  selectionCount: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 20,
  },
  goalsContainer: {
    width: "100%",
    marginBottom: 30,
  },
  goalCard: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    position: "relative",
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
  },
  goalDescription: {
    fontSize: 14,
    opacity: 0.8,
  },
  checkmark: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  checkmarkText: {
    color: "#4F7942",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 15,
    marginTop: 20,
  },
  primaryButton: {
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 20,
    minWidth: 140,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  secondaryButton: {
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 2,
    minWidth: 140,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
});
