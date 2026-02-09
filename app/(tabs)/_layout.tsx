import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

const _layout = () => {
  const { theme } = useTheme();
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: theme === "dark" ? "#111111" : "#e1e1e1",
          borderTopColor: theme === "dark" ? "#ffffff40" : "#00000040",
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarActiveTintColor: theme === "dark" ? "white" : "black",
          tabBarIcon: ({ size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={
                focused
                  ? theme === "dark"
                    ? "white"
                    : "black"
                  : theme === "dark"
                    ? "#ffffff80"
                    : "#00000080"
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          headerShown: false,
          title: "Analytics",
          tabBarActiveTintColor: theme === "dark" ? "white" : "black",
          tabBarIcon: ({ size, focused }) => (
            <Ionicons
              name={focused ? "stats-chart" : "stats-chart-outline"}
              size={size}
              color={
                focused
                  ? theme === "dark"
                    ? "white"
                    : "black"
                  : theme === "dark"
                    ? "#ffffff80"
                    : "#00000080"
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name="budget"
        options={{
          headerShown: false,
          title: "Budget",
          tabBarActiveTintColor: theme === "dark" ? "white" : "black",
          tabBarIcon: ({ size, focused }) => (
            <Ionicons
              name={focused ? "wallet" : "wallet-outline"}
              size={size}
              color={
                focused
                  ? theme === "dark"
                    ? "white"
                    : "black"
                  : theme === "dark"
                    ? "#ffffff80"
                    : "#00000080"
              }
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          headerShown: false,
          title: "Settings",
          tabBarActiveTintColor: theme === "dark" ? "white" : "black",
          tabBarIcon: ({ size, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={size}
              color={
                focused
                  ? theme === "dark"
                    ? "white"
                    : "black"
                  : theme === "dark"
                    ? "#ffffff80"
                    : "#00000080"
              }
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
