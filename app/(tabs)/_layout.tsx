import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import HomeIcon from "@/assets/icons/home";
import StatsIcon from "@/assets/icons/stats";
import RamadanIcon from "@/assets/icons/ramadan";
import SettingsIcon from "@/assets/icons/settings";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        tabBarLabelPosition: "below-icon",
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarInactiveTintColor: Colors[colorScheme ?? "light"].text,
        tabBarStyle: {
          backgroundColor: Colors[colorScheme ?? "light"].background,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <HomeIcon filled={focused} fill={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: "Stats",
          tabBarIcon: ({ color, focused }) => (
            <StatsIcon filled={focused} fill={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="ramadan"
        options={{
          title: "Ramadan",
          tabBarIcon: ({ color, focused }) => (
            <RamadanIcon filled={focused} fill={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, focused }) => (
            <SettingsIcon filled={focused} fill={color} />
          ),
        }}
      />
    </Tabs>
  );
}
