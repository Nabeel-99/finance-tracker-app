import { mapCategory } from "@/constants/utils";
import { useTheme } from "@/context/ThemeContext";
import { useUserData } from "@/context/UserContext";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const categories = [
  "All",
  "Food",
  "Transport",
  "Gaming",
  "Health",
  "Clothing",
  "Utilities",
];
const timeFilters = ["All", "Today", "This Week", "This Month"];

const AllExpenses = () => {
  const { theme } = useTheme();
  const { userData } = useUserData();
  const [expenses, setExpenses] = useState<any[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTimeFilter, setSelectedTimeFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExpenses();
  }, []);

  useEffect(() => {
    filterExpenses();
  }, [expenses, searchQuery, selectedCategory, selectedTimeFilter]);

  const loadExpenses = async () => {
    try {
      setLoading(true);
      const savedExpenses = await AsyncStorage.getItem("expenses");
      if (savedExpenses !== null) {
        const parsedExpenses = JSON.parse(savedExpenses);
        setExpenses(parsedExpenses);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filterExpenses = () => {
    let filtered = [...expenses];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((expense) =>
        expense.note.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (expense) => expense.category === selectedCategory
      );
    }

    // Time filter
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (selectedTimeFilter === "Today") {
      filtered = filtered.filter((expense) => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= today;
      });
    } else if (selectedTimeFilter === "This Week") {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay());
      filtered = filtered.filter((expense) => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= weekStart;
      });
    } else if (selectedTimeFilter === "This Month") {
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      filtered = filtered.filter((expense) => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= monthStart;
      });
    }

    // Sort by date (newest first)
    filtered.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    setFilteredExpenses(filtered);
  };

  const formatCurrency = (amount: number, symbol: string) => {
    return `${symbol}${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const groupExpensesByDate = () => {
    const groups: { [key: string]: any[] } = {};
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    filteredExpenses.forEach((expense) => {
      const expenseDate = new Date(expense.date);
      const expenseDateOnly = new Date(
        expenseDate.getFullYear(),
        expenseDate.getMonth(),
        expenseDate.getDate()
      );

      let label: string;
      if (expenseDateOnly.getTime() === today.getTime()) {
        label = "Today";
      } else if (expenseDateOnly.getTime() === yesterday.getTime()) {
        label = "Yesterday";
      } else {
        label = expenseDateOnly.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year:
            expenseDate.getFullYear() !== now.getFullYear()
              ? "numeric"
              : undefined,
        });
      }

      if (!groups[label]) {
        groups[label] = [];
      }
      groups[label].push(expense);
    });

    return groups;
  };

  const handleExpensePress = (expense: any) => {
    router.push({
      pathname: "/add-expense",
      params: { expense: JSON.stringify(expense) },
    });
  };

  const groupedExpenses = groupExpensesByDate();
  const expenseGroups = Object.entries(groupedExpenses);

  const renderHeader = () => (
    <>
      {/* Header */}
      <View className="flex-row items-center mb-6">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons
            name="arrow-back"
            size={24}
            color={theme === "dark" ? "white" : "black"}
          />
        </TouchableOpacity>
        <Text
          className={`${
            theme === "dark" ? "text-white" : "text-black"
          } font-bold text-3xl`}>
          All Expenses
        </Text>
      </View>

      {/* Search Bar */}
      <View className="mb-4">
        <TextInput
          className={`text-base ${
            theme === "dark"
              ? "text-white border-[#ffffff50] bg-[#111111]"
              : "text-black border-gray-300 bg-gray-50"
          } border p-4 rounded-xl`}
          placeholder="Search expenses..."
          placeholderTextColor={theme === "dark" ? "#ffffff50" : "#999"}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* All Filters in One ScrollView */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-4"
        contentContainerStyle={{ gap: 8 }}>
        {/* Time Filters */}
        {timeFilters.map((filter, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              setSelectedTimeFilter(filter);
              if (filter !== "All") setSelectedCategory("All");
            }}>
            <LinearGradient
              colors={
                selectedTimeFilter === filter
                  ? ["#667eea", "#764ba2"]
                  : ["#111111", "#111111"]
              }
              style={{ borderRadius: 20 }}>
              <Text className="text-white text-lg rounded-[20px] border border-white/10 text-center font-medium p-2 px-6">
                {filter}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        {/* Category Filters */}
        {categories
          .filter((cat) => cat !== "All")
          .map((category) => (
            <TouchableOpacity
              key={`category-${category}`}
              onPress={() => {
                setSelectedCategory(category);
                setSelectedTimeFilter("All");
              }}>
              <LinearGradient
                colors={
                  selectedCategory === category
                    ? ["#667eea", "#764ba2"]
                    : ["#111111", "#111111"]
                }
                style={{ borderRadius: 20 }}>
                <Text className="text-white text-lg rounded-[20px] border border-white/10 text-center font-medium p-2 px-6">
                  {mapCategory[category]} {category}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
      </ScrollView>
    </>
  );

  const renderDateGroup = ({ item }: { item: [string, any[]] }) => {
    const [date, exps] = item;
    return (
      <View className="mb-6">
        <Text
          className={`${
            theme === "dark" ? "text-white/80" : "text-gray-600"
          } font-bold text-lg mb-3`}>
          {date}
        </Text>
        {exps.map((expense, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleExpensePress(expense)}
            className={`flex w-full ${
              theme === "dark" ? "bg-[#1d1d1d]" : "bg-gray-100"
            } rounded-xl p-4 flex-row gap-2 justify-between mb-3`}>
            <View className="flex-row gap-3">
              <Text
                className={`p-2 ${
                  theme === "dark" ? "bg-[#2d2d2d]" : "bg-gray-200"
                } rounded-xl`}>
                {mapCategory[expense.category]}
              </Text>
              <View>
                <Text
                  className={`${
                    theme === "dark" ? "text-white" : "text-black"
                  } font-bold`}>
                  {expense.note}
                </Text>
                <Text
                  className={`${
                    theme === "dark" ? "text-white/70" : "text-gray-600"
                  } text-sm`}>
                  {new Date(expense.date).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Text>
              </View>
            </View>
            <View className="flex-1 w-full items-end">
              <Text
                className={`${
                  theme === "dark" ? "text-white" : "text-black"
                } font-bold`}>
                {formatCurrency(expense.amount, userData.currency.symbol)}
              </Text>
              <Text className="text-sm text-indigo-500">
                {expense.category}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderEmpty = () => (
    <View
      className={`${
        theme === "dark" ? "bg-[#1d1d1d]" : "bg-gray-100"
      } rounded-xl p-4 flex-row gap-2 justify-center`}>
      <Text
        className={`${
          theme === "dark" ? "text-white/70" : "text-gray-600"
        } text-sm`}>
        No expenses found
      </Text>
    </View>
  );

  return (
    <View
      className={`flex-1 ${
        theme === "dark" ? "bg-black" : "bg-white"
      } pt-14 px-6`}>
      <FlatList
        data={expenseGroups}
        keyExtractor={(item) => item[0]}
        renderItem={renderDateGroup}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
};

export default AllExpenses;
