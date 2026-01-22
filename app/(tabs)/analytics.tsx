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
  const chartDataByTab = {
    Week: [
      { value: 18.5, label: "Mon" },
      { value: 22.3, label: "Tue" },
      { value: 15.0, label: "Wed" },
      { value: 27.9, label: "Thu" },
      { value: 31.4, label: "Fri" },
      { value: 9.2, label: "Sat" },
      { value: 5.47, label: "Sun" },
    ],
    Month: [
      { value: 120, label: "Week 1" },
      { value: 145, label: "Week 2" },
      { value: 98, label: "Week 3" },
      { value: 167, label: "Week 4" },
    ],
    "3 Months": [
      { value: 456, label: "Oct" },
      { value: 520, label: "Nov" },
      { value: 489, label: "Dec" },
    ],
    Year: [
      { value: 380, label: "Jan" },
      { value: 420, label: "Feb" },
      { value: 395, label: "Mar" },
      { value: 450, label: "Apr" },
      { value: 510, label: "May" },
      { value: 478, label: "Jun" },
      { value: 502, label: "Jul" },
      { value: 445, label: "Aug" },
      { value: 490, label: "Sep" },
      { value: 456, label: "Oct" },
      { value: 520, label: "Nov" },
      { value: 489, label: "Dec" },
    ],
  };

  const currentChartData =
    chartDataByTab[activeTab as keyof typeof chartDataByTab];

  const insightsByTab = {
    Week: [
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
    ],
    Month: [
      {
        icon: "📊",
        title: "Consistent Spending",
        description: `Your spending has been relatively stable this month, averaging $132.50 per week.`,
      },
      {
        icon: "🚗",
        title: "Transport Costs Rising",
        description: `Transportation expenses increased by 23% this month. Consider carpooling or public transit.`,
      },
      {
        icon: "🎯",
        title: "Budget Goal Achieved",
        description: `Great job! You stayed within your $600 monthly budget with $70 to spare.`,
      },
    ],
    "3 Months": [
      {
        icon: "📉",
        title: "Quarterly Savings",
        description: `You've saved $340 over the last 3 months by cutting unnecessary subscriptions.`,
      },
      {
        icon: "🛍️",
        title: "Shopping Spike in Nov",
        description: `November saw a 28% increase in shopping expenses, likely due to holiday purchases.`,
      },
      {
        icon: "💰",
        title: "Total Spent: $1,465",
        description: `Your quarterly average is $488/month, which is 12% below your annual target.`,
      },
    ],
    Year: [
      {
        icon: "🎉",
        title: "Annual Summary",
        description: `You spent $5,535 this year, staying 8% under your $6,000 annual budget. Excellent!`,
      },
      {
        icon: "📱",
        title: "Top Expense: Subscriptions",
        description: `Subscriptions cost you $840 annually. Review which ones you actually use.`,
      },
      {
        icon: "🌟",
        title: "Best Month: March",
        description: `March had your lowest spending at $395. You focused on home-cooked meals and avoided impulse buys.`,
      },
    ],
  };

  const currentInsights =
    insightsByTab[activeTab as keyof typeof insightsByTab];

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
            data={currentChartData}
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
            animationDuration={600}
            isAnimated
          />
        </View>
        <Text>Insights</Text>
        <View className="flex-1 gap-2">
          {currentInsights.map((insight, index) => (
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
