import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "#111111",
          borderTopColor: "#ffffff40",
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarActiveTintColor: "white",
          tabBarIcon: ({ size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={focused ? "white" : "#ffffff80"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          headerShown: false,
          title: "Analytics",
          tabBarActiveTintColor: "white",
          tabBarIcon: ({ size, focused }) => (
            <Ionicons
              name={focused ? "stats-chart" : "stats-chart-outline"}
              size={size}
              color={focused ? "white" : "#ffffff80"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="budget"
        options={{
          headerShown: false,
          title: "Budget",
          tabBarActiveTintColor: "white",
          tabBarIcon: ({ size, focused }) => (
            <Ionicons
              name={focused ? "wallet" : "wallet-outline"}
              size={size}
              color={focused ? "white" : "#ffffff80"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          headerShown: false,
          title: "Settings",
          tabBarActiveTintColor: "white",
          tabBarIcon: ({ size, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={size}
              color={focused ? "white" : "#ffffff80"}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
