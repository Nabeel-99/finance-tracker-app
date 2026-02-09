import { Expenses } from "@/constants/interface";
import { formatCurrency, mapCategory } from "@/constants/utils";
import { useUserData } from "@/context/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";

const analytics = () => {
  const tabs = ["Week", "Month", "3 Months", "Year"];
  const [activeTab, setActiveTab] = useState("Week");
  const [expenses, setExpenses] = useState<Expenses[]>([]);
  const { userData } = useUserData();
  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      const saved = await AsyncStorage.getItem("expenses");
      if (saved) {
        setExpenses(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Error loading expenses:", error);
    }
  };

  // Helper: Filter expenses by time period
  const getExpensesByPeriod = (period: string) => {
    const now = new Date();

    if (period === "Week") {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return expenses.filter((exp) => new Date(exp.date) >= weekAgo);
    }

    if (period === "Month") {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      return expenses.filter((exp) => new Date(exp.date) >= monthAgo);
    }

    if (period === "3 Months") {
      const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      return expenses.filter((exp) => new Date(exp.date) >= threeMonthsAgo);
    }

    if (period === "Year") {
      const yearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      return expenses.filter((exp) => new Date(exp.date) >= yearAgo);
    }

    return expenses;
  };

  // Build chart data dynamically - memoized to prevent unnecessary recalculations
  const chartData = useMemo(() => {
    const periodExpenses = getExpensesByPeriod(activeTab);

    if (activeTab === "Week") {
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      return days.map((day) => {
        const dayExpenses = periodExpenses.filter((exp) => {
          const expDay = new Date(exp.date).toLocaleDateString("en-US", {
            weekday: "short",
          });
          return expDay === day;
        });
        const total = dayExpenses.reduce((sum, exp) => sum + exp.amount, 0);
        return { value: total || 0, label: day };
      });
    }

    if (activeTab === "Year") {
      const months = [];
      const now = new Date();
      for (let i = 11; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthExpenses = periodExpenses.filter((exp) => {
          const expDate = new Date(exp.date);
          return (
            expDate.getMonth() === date.getMonth() &&
            expDate.getFullYear() === date.getFullYear()
          );
        });
        const total = monthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
        months.push({
          value: total || 0,
          label: date.toLocaleDateString("en-US", { month: "short" }),
        });
      }
      return months;
    }

    // Default for Month and 3 Months (simplified)
    return [
      { value: 0, label: "Week 1" },
      { value: 0, label: "Week 2" },
      { value: 0, label: "Week 3" },
      { value: 0, label: "Week 4" },
    ];
  }, [activeTab, expenses]);

  // Generate insights dynamically - memoized
  const insights = useMemo(() => {
    const periodExpenses = getExpensesByPeriod(activeTab);

    if (periodExpenses.length === 0) {
      return [
        {
          icon: "📊",
          title: "No Data Yet",
          description: "Add some expenses to see your spending insights here.",
        },
      ];
    }

    const total = periodExpenses.reduce(
      (sum, exp) => sum + Number(exp.amount),
      0
    );

    // Find top category
    const categoryTotals: { [key: string]: number } = {};
    periodExpenses.forEach((exp) => {
      categoryTotals[exp.category] =
        (categoryTotals[exp.category] || 0) + exp.amount;
    });

    const sortedCategories = Object.entries(categoryTotals).sort(
      (a, b) => b[1] - a[1]
    );

    if (sortedCategories.length === 0) {
      return [
        {
          icon: "📊",
          title: "No Categories",
          description: "Start tracking to see insights.",
        },
      ];
    }

    const topCategory = sortedCategories[0];
    const topCategoryIcon = mapCategory[topCategory[0]] || "📊";

    return [
      {
        icon: "💰",
        title: `Total Spent: ${formatCurrency(total, `${userData.currency.symbol}`)}`,
        description: `You've spent ${formatCurrency(total, `${userData.currency.symbol}`)} during this ${activeTab.toLowerCase()}.`,
      },
      {
        icon: topCategoryIcon,
        title: `Top Category: ${topCategory[0]}`,
        description: `${topCategory[0]} is your highest spending at ${formatCurrency(topCategory[1], `${userData.currency.symbol}`)}.`,
      },
    ];
  }, [activeTab, expenses]);

  return (
    <View className="flex-1 gap-2 bg-white dark:bg-black pt-10 px-6">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 6, paddingBottom: 100 }}>
        <Text className=" dark:text-white text-4xl font-bold">Analytics</Text>
        <Text className="dark:text-white/70">Track your spending patterns</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10, marginTop: 14 }}>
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
                style={{ borderRadius: 20 }}>
                <Text className="text-white text-lg rounded-[20px] border border-white/10 text-center font-medium p-2 px-6">
                  {tab}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View className="flex-1 mt-4 bg-gray-100 dark:bg-[#1d1d1d] rounded-3xl p-6  gap-4">
          <Text className="dark:text-white text-2xl font-bold">
            Spending Trend
          </Text>
          <BarChart
            key={activeTab}
            data={chartData}
            showLine={false}
            roundedTop
            noOfSections={4}
            barWidth={
              activeTab === "Year" ? 20 : activeTab === "Month" ? 40 : 30
            }
            spacing={
              activeTab === "Year" ? 12 : activeTab === "Month" ? 20 : 12
            }
            maxValue={
              activeTab === "Year" ? 600 : activeTab === "Month" ? 200 : 35
            }
            hideRules
            xAxisThickness={0}
            yAxisThickness={0}
            hideYAxisText
            xAxisLabelTextStyle={{ color: "#9ca3af", fontSize: 12 }}
            frontColor="#764ba2"
            gradientColor="#667eea"
            showGradient
            isAnimated
          />
        </View>
        <Text className="dark:text-white text-2xl font-bold mt-2">
          Insights
        </Text>
        <View className="flex-1 gap-2">
          {insights.map((insight, index) => (
            <View
              key={index}
              className="bg-gray-100 dark:bg-[#1d1d1d] rounded-3xl border-l-4 border-l-[#667eea] dark:border py-4 px-6 flex-1 gap-1">
              <Text className="font-bold dark:text-white text-sm">
                {insight.icon} {insight.title}
              </Text>
              <Text className="dark:text-white/40 text-sm">
                {insight.description}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default analytics;
