import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const budget = () => {
  const tabs = ["Weekly", "Monthly", "Yearly"];
  const [activeTab, setActiveTab] = useState("Weekly");
  const categoryBudgets = [
    {
      category: "Food",
      amount: 456,
      limit: 600,
    },
    {
      category: "Transport",
      amount: 320,
      limit: 400,
    },
    {
      category: "Shopping",
      amount: 280,
      limit: 500,
    },
  ];

  const mapCategory: Record<string, string> = {
    Food: "🍔",
    Transport: "🚗",
    Shopping: "🛍️",
  };

  return (
    <View className="flex-1 gap-2 bg-black pt-10  px-6">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 6, paddingBottom: 100 }}>
        <Text className="text-4xl text-white font-bold">Set Your Budget</Text>
        <Text className="text-white/70">Stay on track with your goals</Text>
        {/* monthly budget */}
        <View className="mt-2 rounded-3xl bg-[#1d1d1d] p-6">
          <Text className="text-white font-bold uppercase text-lg">
            Monthly Budget
          </Text>
          <View className="flex-row items-center justify-between mt-2">
            <View className="flex-row justify-center border w-full py-5  rounded-xl border-white/10 bg-[#080808] items-center gap-2">
              <TextInput
                value="$2,000"
                className="text-white font-bold text-4xl "
              />
            </View>
          </View>
        </View>
        {/* Budget period */}
        <View className="mt-2 rounded-3xl bg-[#1d1d1d] p-6">
          <Text className="text-white font-bold uppercase text-lg">
            Budget Period
          </Text>
          <View className="flex-row items-center justify-between mt-2">
            {tabs.map((tab, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setActiveTab(tab)}
                className="">
                <LinearGradient
                  colors={
                    activeTab === tab
                      ? ["#667eea", "#764ba2"]
                      : ["#111111", "#111111"]
                  }
                  style={{ borderRadius: 14 }}>
                  <Text className="text-white text-lg rounded-[14px] border border-white/10 text-center font-medium py-3 px-6">
                    {tab}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View className="mt-2 rounded-3xl bg-[#1d1d1d] p-6">
          <Text className="text-white font-bold uppercase text-lg">
            Category Budgets
          </Text>
          {categoryBudgets.map((budget, index) => (
            <View
              key={index}
              className="flex-row items-center my-4 justify-between">
              <View className="flex-row items-center gap-2">
                <Text className="text-2xl">{mapCategory[budget.category]}</Text>
                <View className="flex flex-col gap-2">
                  <Text className="text-white font-bold text-lg">
                    {budget.category}
                  </Text>
                  <Progress
                    className="w-32"
                    value={(budget.amount / budget.limit) * 100}
                    size="sm"
                    orientation="horizontal">
                    <ProgressFilledTrack className="bg-[#667eea]" />
                  </Progress>
                </View>
              </View>
              <Text className="text-white/80 font-bold ">
                ${budget.amount}/${budget.limit}
              </Text>
            </View>
          ))}
        </View>
        <TouchableOpacity
          className="mt-4"
          activeOpacity={0.7}
          style={{ width: "100%" }}>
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
                Save Budget
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default budget;
