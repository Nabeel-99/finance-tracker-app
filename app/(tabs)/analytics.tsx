import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";

const analytics = () => {
  const tabs = ["Week", "Month", "3 Months", "Year"];
  const [activeTab, setActiveTab] = useState("Week");
  const weeklySpending = [
    { day: "Mon", spent: 18.5 },
    { day: "Tue", spent: 22.3 },
    { day: "Wed", spent: 15.0 },
    { day: "Thu", spent: 27.9 },
    { day: "Fri", spent: 31.4 },
    { day: "Sat", spent: 9.2 },
    { day: "Sun", spent: 5.47 },
  ];
  const weekData = weeklySpending.map((item) => ({
    value: Number(item.spent.toFixed(2)),
    label: item.day,
  }));

  const insights = [
    {
      icon: "📈",
      title: "Spending Up 15%",
      description: `You spent 15% more this week compared to last week. Consider reviewing your budget.`,
    },
    {
      icon: "🍔",
      title: "Top Category: Food",
      description: `Food is your highest spending category at $456 this month. That's 36% of your total.`,
    },
    {
      icon: "💡",
      title: "Save $200",
      description: `You could save $200 monthly by reducing food expenses by just $6.50 per day.`,
    },
  ];
  return (
    <View className="flex-1 gap-2 bg-black pt-10  px-6">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 6, paddingBottom: 100 }}>
        <Text className="text-white text-4xl font-bold">Analytics</Text>
        <Text className="text-white/70">Track your spending patterns</Text>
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
        <View className="flex-1 mt-4 bg-[#1d1d1d] rounded-3xl p-6  gap-4">
          <Text className="text-white text-2xl font-bold">Spending Trend</Text>
          <BarChart
            data={weekData}
            showLine={false}
            // barWidth={18}
            spacing={12}
            roundedTop
            // roundedBottom
            hideRules
            xAxisThickness={0}
            yAxisThickness={0}
            hideYAxisText
            xAxisLabelTextStyle={{ color: "#9ca3af", fontSize: 12 }}
            frontColor="#764ba2"
            gradientColor="#667eea"
            showGradient
            animationDuration={600}
            isAnimated
          />
        </View>
        <Text>Insights</Text>
        <View className="flex-1 gap-2">
          {insights.map((insight, index) => (
            <View
              key={index}
              className="bg-[#1d1d1d] rounded-3xl border-l-4 border-l-[#667eea] border py-4 px-6 flex-1 gap-1">
              <Text className="font-bold text-white text-sm">
                {insight.icon} {insight.title}
              </Text>
              <Text className="text-white/40 text-sm">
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
