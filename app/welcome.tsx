import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
const WelcomeScreen = () => {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const hasSeenOnboarding =
          await AsyncStorage.getItem("hasSeenOnboarding");
        if (hasSeenOnboarding === "true") {
          router.replace("/(tabs)");
        } else {
          setIsChecking(false);
        }
      } catch (error) {
        console.log("error", error);
      }
    };

    checkUser();
  }, []);

  const handleNavigation = async () => {
    try {
      await AsyncStorage.setItem("hasSeenOnboarding", "true");
      router.replace("/onboarding");
    } catch (error) {
      console.log("error", error);
    }
  };
  if (isChecking) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="#667eea" />
      </View>
    );
  }

  return (
    <View className="flex-1 gap-6 py-8 items-center justify-between text-white bg-black">
      <View className="flex-1"></View>
      <View
        className="flex-1 justify-center items-center gap-4"
        style={{
          shadowColor: "#667eea",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.5,
          shadowRadius: 20,
          elevation: 10,
        }}
      >
        <LinearGradient
          colors={["#667eea", "#764ba2"]}
          style={{
            padding: 25,
            borderRadius: 20,
          }}
        >
          <Text className="text-5xl">💰</Text>
        </LinearGradient>
        <Text className="text-white font-bold text-4xl">Finance Tracker</Text>
        <Text className="text-white/80 text-center  text-lg max-w-[250px] mx-auto">
          Take control of your spending and reach your financial goals
        </Text>
      </View>

      <View className="flex-1 gap-6 justify-end items-center ">
        <TouchableOpacity
          className=""
          activeOpacity={0.7}
          style={{ width: "100%" }}
          onPress={handleNavigation}
        >
          <View
            style={{
              shadowColor: "#667eea",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.5,
              shadowRadius: 20,
              elevation: 10,
            }}
            className="w-[250px]"
          >
            <LinearGradient
              colors={["#667eea", "#764ba2"]}
              style={{ borderRadius: 100 }}
            >
              <Text className="text-white text-xl text-center font-bold p-5">
                Get Started
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text className="text-white/70 font-medium text-lg">
            I already have an account
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default WelcomeScreen;
