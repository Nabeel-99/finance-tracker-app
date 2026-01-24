import { ChartLegend } from "@/components/chart-legend";
import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { Expenses } from "@/constants/interface";
import {
  CATEGORY_COLORS,
  formatCurrency,
  mapCategory,
} from "@/constants/utils";
import { useUserData } from "@/context/UserContext";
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

const Index = () => {
  const { userData } = useUserData();
  const [expenses, setExpenses] = useState<Expenses[]>([]);
  const [loading, setLoading] = useState(true);
  const today = new Date().toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const getWeeklySpending = () => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    return expenses
      .filter((expense) => new Date(expense.date) >= weekAgo)
      .reduce((sum, expense) => sum + Number(expense.amount), 0);
  };

  const weeklySpending = getWeeklySpending();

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

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const dailyAvg = total / 31;

  const getCategoryColor = (category: string) => {
    return CATEGORY_COLORS[category] || "#6B7280";
  };

  const chartData = expenses.map((expense) => ({
    value: (expense.amount / total) * 100,
    color: getCategoryColor(expense.category),
  }));

  const legendItems = expenses.map((expense) => ({
    color: getCategoryColor(expense.category),
    label: expense.category,
    value: Math.round((expense.amount / total) * 100),
    amount: expense.amount,
  }));
  const progress = (total / Number(userData.monthlyBudget)) * 100;

  // List header cards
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
              {formatCurrency(total, userData.currency.symbol)}
            </Text>
            <View className="flex flex-row gap-3">
              <View className="p-3 flex items-center justify-center bg-white/50 rounded-2xl">
                <Text className="text-xl">🎯</Text>
              </View>
              <View className="flex-1">
                <Text className="text-white font-medium text-lg">
                  {formatCurrency(
                    Number(userData.monthlyBudget) - total,
                    userData.currency.symbol
                  )}{" "}
                  remaining
                </Text>
                <Text className="text-white/80">
                  of{" "}
                  {formatCurrency(
                    Number(userData.monthlyBudget),
                    userData.currency.symbol
                  )}{" "}
                  budget
                </Text>
              </View>
            </View>
            <Progress
              value={Math.min(progress, 100)}
              size="sm"
              orientation="horizontal">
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
          <Text className="font-bold text-white text-3xl">
            {formatCurrency(weeklySpending, userData.currency.symbol)}
          </Text>
        </View>
        <View className="flex-1 gap-2 border bg-[#1d1d1d] rounded-3xl p-4">
          <Text className="font-bold text-white text-2xl">🔥</Text>
          <Text className="text-white/70 text-sm font-bold">Daily Avg</Text>
          <Text className="font-bold text-white text-3xl">
            {formatCurrency(dailyAvg, userData.currency.symbol)}
          </Text>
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
                <Text className="text-white font-bold text-3xl">
                  {formatCurrency(total, userData.currency.symbol)}
                </Text>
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
                onPress={() => router.push("/add-expense")}
                className="flex items-center justify-center w-20 h-20 rounded-full">
                <AntDesign name="plus" size={24} color="white" />
              </TouchableOpacity>
            </LinearGradient>
          </View>

          <FlatList
            data={expenses}
            contentContainerStyle={{ gap: 9, paddingBottom: 100 }}
            ListHeaderComponent={ListHeader}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={() => (
              <View className="flex w-full bg-[#1d1d1d] rounded-xl  p-4  flex-row gap-2  justify-center">
                <Text className="text-white/70 text-sm">
                  No any recent expenses yet
                </Text>
              </View>
            )}
            keyExtractor={(item) => String(item.date)}
            renderItem={({ item }) => (
              <TouchableOpacity className="flex w-full bg-[#1d1d1d] rounded-xl  p-4  flex-row gap-2  justify-between">
                <View className="flex-row gap-3">
                  <Text className="p-2 bg-[#303030] rounded-xl">
                    {mapCategory[item.category]}
                  </Text>
                  <View>
                    <Text className="text-white font-bold">{item.note}</Text>
                    <Text className="text-white/70 text-sm">
                      {item.date
                        ? new Date(item.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "No date"}
                    </Text>
                  </View>
                </View>
                <View className="flex-1 w-full items-end ">
                  <Text className="text-white font-bold">
                    {formatCurrency(item.amount, userData.currency.symbol)}
                  </Text>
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
