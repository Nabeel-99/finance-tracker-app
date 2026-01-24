import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const AllSet = () => {
  const data = [
    {
      icon: "📝",
      title: "Quick Expense Entry",
      description: "Add expenses in seconds with our simple form",
    },
    {
      icon: "📊",
      title: "Visual Analytics",
      description: "See your spending with beautiful charts and graphs",
    },
    {
      icon: "🎯",
      title: "Budget Tracking",
      description: "Set limits and get notified when you're overspending",
    },
    {
      icon: "🔒",
      title: "100% Private",
      description: "All your data stays on your device, completely offline",
    },
  ];

  const startTracking = async () => {
    try {
      await AsyncStorage.setItem("hasSeenOnboarding", "true");
      router.replace("/(tabs)");
    } catch (error) {
      console.log("error", error);
    }
  };
  return (
    <View className="flex-1 gap-3 bg-black pt-14 px-6">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 9 }}>
        <Text className="text-white font-bold text-5xl">
          You're All Set! 🎉
        </Text>
        <Text className="text-white/90 text-xl">
          Here's what you can do with Finance Tracker
        </Text>
        <View className="flex-1 gap-4 mt-10">
          {data.map((item, index) => (
            <View key={index} className="flex-row items-start gap-3">
              <View className="p-4 rounded-2xl bg-[#1F1F1F]">
                <Text className="text-white text-2xl">{item.icon}</Text>
              </View>
              <View className="flex-1 gap-1">
                <Text className="text-white text-xl font-bold">
                  {item.title}
                </Text>
                <Text className="text-white/80 text-lg">
                  {item.description}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity
          className="mt-24  "
          activeOpacity={0.7}
          style={{ width: "100%" }}
          onPress={startTracking}>
          <View
            style={{
              shadowColor: "#667eea",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.3,
              shadowRadius: 20,
              elevation: 10,
            }}>
            <LinearGradient
              colors={["#667eea", "#764ba2"]}
              style={{ borderRadius: 20 }}>
              <Text className="text-white text-xl text-center font-bold p-5">
                Start Tracking
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default AllSet;
