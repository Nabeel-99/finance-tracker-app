import Octicons from "@expo/vector-icons/Octicons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { ScrollView, Text, View } from "react-native";

const settings = () => {
  return (
    <View className="flex-1 gap-2 bg-black pt-10  px-6">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 6, paddingBottom: 100 }}>
        <View className="p-4 py-8 rounded-xl bg-[#1d1d1d] flex-1  items-center justify-center">
          <LinearGradient
            colors={["#667eea", "#764ba2"]}
            style={{ borderRadius: 50, padding: 20 }}>
            <Octicons name="person-fill" size={60} color="white" />
          </LinearGradient>
          <Text className="text-white text-2xl mt-2 font-bold">John Doe</Text>
          <Text className="text-white/60">johndoe@gmail.com</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default settings;
