import { ChartLegend } from "@/components/chart-legend";
import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { Expenses } from "@/constants/interface";
import { Ionicons } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { PieChart } from "react-native-gifted-charts";

const expensesData: Expenses[] = [
  { category: "Food", amount: 456, color: "#0EA5E9" },
  { category: "Transport", amount: 320, color: "#06B6D4" },
  { category: "Shopping", amount: 280, color: "#A78BFA" },
  { category: "Other", amount: 192, color: "#1f1f1f" },
];

const recentData = [
  {
    category: "Food",
    title: "Lunch at Chipotle",
    date: "Today, 2:30 PM",
    amount: 12.99,
  },
  {
    category: "Transport",
    title: "Uber to Office",
    date: "Today, 9:15 PM",
    amount: 18.2,
  },
];
const Index = () => {
  const [expenses, setExpenses] = useState<Expenses[]>(expensesData);
  const [loading, setLoading] = useState(true);
  const today = new Date().toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    const getExpenses = async () => {
      try {
        setLoading(true);
        const savedExpenses = await AsyncStorage.getItem("expenses");
        if (savedExpenses !== null) {
          console.log("expenses", JSON.parse(savedExpenses));
          setExpenses(JSON.parse(savedExpenses));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    console.log("expenses", expenses);
    getExpenses();
  }, []);

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const chartData = expenses.map((expense) => ({
    value: (expense.amount / total) * 100,
    color: expense.color,
  }));

  const legendItems = expenses.map((expense) => ({
    color: expense.color || "#000",
    label: expense.category,
    value: Math.round((expense.amount / total) * 100),
    amount: expense.amount,
  }));

  const mapCategory: Record<string, string> = {
    Food: "🍔",
    Transport: "🚗",
    Gaming: "🎮",
    Health: "💊",
    Clothing: "👕",
    Utilities: "🏠",
  };

  const ListHeader = () => (
    <View style={{ gap: 10 }}>
      {/* Welcome card */}
      <View className="flex flex-col items-start justify-start">
        <Text className="text-lg rounded-full text-[#7a7dd6] bg-[#181e36] p-2 px-6 font-bold">
          👋 Welcome back
        </Text>
      </View>

      <Text className="text-4xl font-bold text-white">Overview</Text>
      <Text className="text-white/80 mb-6">{today}</Text>

      {/* Total Card */}
      <View
        style={{
          shadowColor: "#667eea",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.2,
          shadowRadius: 20,
          elevation: 10,
        }}>
        <LinearGradient
          colors={["#667eea", "#764ba2"]}
          style={{ borderRadius: 14 }}>
          <View className="items-start gap-4 p-6">
            <Text className="text-white/80 w-full uppercase font-medium text-lg">
              Total Spent
            </Text>
            <Text className="text-white/90 text-6xl font-bold">
              {expenses[0]?.currency || "$"}
              {total.toFixed(2)}
            </Text>
            <View className="flex flex-row gap-3">
              <View className="p-3 flex items-center justify-center bg-white/50 rounded-2xl">
                <Text className="text-xl">🎯</Text>
              </View>
              <View className="flex-1">
                <Text className="text-white font-medium text-lg">
                  $650 remaining
                </Text>
                <Text className="text-white/80">of $1,000 budget</Text>
              </View>
            </View>
            <Progress value={70} size="sm" orientation="horizontal">
              <ProgressFilledTrack />
            </Progress>
          </View>
        </LinearGradient>
      </View>

      {/* summary metrics */}
      <View className="flex-row gap-4">
        <View className="flex-1 gap-2 border bg-[#1d1d1d] rounded-3xl p-4">
          <Text className="font-bold text-white text-2xl">📊</Text>
          <Text className="text-white/70 text-sm font-bold">This Week</Text>
          <Text className="font-bold text-white text-3xl">$342</Text>
        </View>
        <View className="flex-1 gap-2 border bg-[#1d1d1d] rounded-3xl p-4">
          <Text className="font-bold text-white text-2xl">🔥</Text>
          <Text className="text-white/70 text-sm font-bold">Daily Avg</Text>
          <Text className="font-bold text-white text-3xl">$48</Text>
        </View>
      </View>

      {/* chart */}
      <View className="flex-1 gap-2">
        <View className="flex-row justify-between items-center">
          <Text className="text-white font-bold text-2xl">By Category</Text>
          <TouchableOpacity>
            <Text className="text-sm text-indigo-500 font-bold">
              View All <Ionicons name="chevron-forward" size={14} />
            </Text>
          </TouchableOpacity>
        </View>
        <View className="flex-1 bg-[#1d1d1d] rounded-3xl p-6 items-center justify-center gap-4">
          <PieChart
            data={chartData}
            donut
            radius={120}
            innerRadius={80}
            innerCircleColor="#1d1d1d"
            isAnimated
            centerLabelComponent={() => (
              <View className="flex-1 items-center justify-center">
                <Text className="text-white/70 text-sm">Total</Text>
                <Text className="text-white font-bold text-3xl">$1.2K</Text>
              </View>
            )}
          />
          <ChartLegend items={legendItems} columns={2} />
        </View>
      </View>

      {/* Recent transactions header */}
      <View className="flex-row justify-between items-center">
        <Text className="text-white font-bold text-2xl">Recent</Text>
        <TouchableOpacity>
          <Text className="text-sm text-indigo-500 font-bold">
            See All <Ionicons name="chevron-forward" size={14} />
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  return (
    <View className="flex-1 bg-black pt-10  px-6">
      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#667eea" />
        </View>
      ) : (
        <>
          {/* Add Expense Button */}
          <View
            className="absolute bottom-10 right-8 z-20"
            style={{
              shadowColor: "#667eea",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.5,
              shadowRadius: 20,
              elevation: 10,
            }}>
            <LinearGradient
              colors={["#667eea", "#764ba2"]}
              style={{ borderRadius: 100 }}
              className="items-center justify-center flex">
              <TouchableOpacity
                onPress={() => router.replace("/onboarding")}
                className="flex items-center justify-center w-20 h-20 rounded-full">
                <AntDesign name="plus" size={24} color="white" />
              </TouchableOpacity>
            </LinearGradient>
          </View>

          <FlatList
            data={recentData}
            contentContainerStyle={{ gap: 9, paddingBottom: 100 }}
            ListHeaderComponent={ListHeader}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => item.date + index}
            renderItem={({ item }) => (
              <TouchableOpacity className="flex w-full bg-[#1d1d1d] rounded-xl  p-4  flex-row gap-2  justify-between">
                <View className="flex-row gap-3">
                  <Text className="p-2 bg-[#303030] rounded-xl">
                    {mapCategory[item.category]}
                  </Text>
                  <View>
                    <Text className="text-white font-bold">{item.title}</Text>
                    <Text className="text-white/70 text-sm">{item.date}</Text>
                  </View>
                </View>
                <View className="flex-1 w-full items-end ">
                  <Text className="text-white font-bold">${item.amount}</Text>
                  <Text className="text-sm  text-indigo-500">
                    {item.category}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </>
      )}
    </View>
  );
};

export default Index;
