import { Expenses } from "@/constants/interface";
import { gridCategories } from "@/constants/utils";
import { useTheme } from "@/context/ThemeContext";
import { useUserData } from "@/context/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const AddExpense = () => {
  const { userData } = useUserData();
  const { theme } = useTheme();
  const params = useLocalSearchParams();

  // Check if we're editing an existing expense
  const editingExpense = params.expense
    ? JSON.parse(params.expense as string)
    : null;
  const isEditing = !!editingExpense;

  const [storedExpenses, setStoredExpenses] = useState<Expenses[]>([]);
  const [data, setData] = useState({
    amount: "",
    note: "",
    category: "",
  });

  const [displayAmount, setDisplayAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedCat, setSelectedCat] = useState<string | null>(null);

  const handleCategorySelect = (cat: string) => {
    setSelectedCat(cat);
    setData({ ...data, category: cat });
  };

  useEffect(() => {
    const loadExpenses = async () => {
      try {
        const expenses = await AsyncStorage.getItem("expenses");
        if (expenses) {
          const parsed = JSON.parse(expenses);
          setStoredExpenses(Array.isArray(parsed) ? parsed : []);
        }
      } catch (error) {
        console.log(error);
        setStoredExpenses([]);
      }
    };
    loadExpenses();

    // If editing, populate the form with existing data
    if (editingExpense) {
      setData({
        amount: editingExpense.amount.toString(),
        note: editingExpense.note || "",
        category: editingExpense.category,
      });
      setSelectedCat(editingExpense.category);

      // Format the amount for display
      const amount = editingExpense.amount.toString();
      const [whole, decimal] = amount.split(".");
      const formattedWhole = parseFloat(whole).toLocaleString("en-US");
      setDisplayAmount(
        decimal !== undefined ? `${formattedWhole}.${decimal}` : formattedWhole
      );
    }
  }, []);

  const handleAmountChange = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, "");

    const parts = cleaned.split(".");
    const formatted =
      parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : cleaned;

    setData({ ...data, amount: formatted });

    if (formatted) {
      const [whole, decimal] = formatted.split(".");
      const formattedWhole = parseFloat(whole).toLocaleString("en-US");
      setDisplayAmount(
        decimal !== undefined ? `${formattedWhole}.${decimal}` : formattedWhole
      );
    } else {
      setDisplayAmount("");
    }
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Expense",
      "Are you sure you want to delete this expense?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              setLoading(true);
              // Filter out the expense being deleted
              const updated = storedExpenses.filter(
                (exp) => exp.date !== editingExpense.date
              );
              await AsyncStorage.setItem("expenses", JSON.stringify(updated));
              Alert.alert("Success", "Expense deleted successfully", [
                { text: "OK", onPress: () => router.replace("/(tabs)") },
              ]);
            } catch (error) {
              console.log("error", error);
              Alert.alert("Error", "Failed to delete expense");
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  const saveExpense = async () => {
    if (!data.amount || !data.category)
      return alert("Please fill all the fields");

    try {
      setLoading(true);

      if (isEditing) {
        // Update existing expense
        const updated = storedExpenses.map((exp) =>
          exp.date === editingExpense.date
            ? {
                ...exp,
                amount: Number(data.amount),
                note: data.note,
                category: data.category,
              }
            : exp
        );
        await AsyncStorage.setItem("expenses", JSON.stringify(updated));
        Alert.alert("Success", "Expense updated successfully", [
          { text: "OK", onPress: () => router.replace("/(tabs)") },
        ]);
      } else {
        // Add new expense
        const newExpense = {
          amount: Number(data.amount),
          note: data.note,
          category: data.category,
          date: new Date(),
        };
        const updated = [...storedExpenses, newExpense];
        await AsyncStorage.setItem("expenses", JSON.stringify(updated));
        setData({ amount: "", note: "", category: "" });
        setDisplayAmount("");
        setSelectedCat(null);
        router.replace("/(tabs)");
      }
    } catch (error) {
      console.log("error", error);
      Alert.alert("Error", "Failed to save expense");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 relative bg-white dark:bg-black pt-14 px-6">
      <View className="absolute right-4 top-10 z-20 flex-row gap-2">
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)")}
          className="border flex items-center justify-center w-10 h-10 rounded-full text-black bg-white dark:bg-[#111111] dark:border-white/20">
          <Text className="text-xl font-bold dark:text-white">X</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 24, paddingBottom: 200 }}>
        <Text className="dark:text-white font-bold text-4xl">
          {isEditing ? "Edit Expense" : "Add Expense"}
        </Text>
        <View className="flex-1 gap-2">
          <Text className="dark:text-white/80 text-base uppercase">Amount</Text>
          <View className="flex-row items-center border border-[#ffffff50] bg-[#ededed] dark:border-white/10 dark:bg-[#080808] p-5 rounded-xl">
            <Text className="dark:text-white font-bold text-2xl">
              {userData.currency.symbol}
            </Text>
            <TextInput
              className="dark:text-white font-bold text-2xl flex-1"
              placeholder="Enter amount"
              placeholderTextColor={
                theme === "dark" ? "#ffffff50" : "#00000050"
              }
              keyboardType="decimal-pad"
              value={displayAmount}
              onChangeText={handleAmountChange}
            />
          </View>
        </View>
        <View className="flex-1 gap-2">
          <Text className="dark:text-white/80 text-base uppercase">
            Category
          </Text>
          <View className="flex flex-row flex-wrap gap-4">
            {gridCategories.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleCategorySelect(item.label)}
                className={`flex flex-col items-center justify-center gap-2 border p-5 rounded-xl w-[30%] ${
                  selectedCat === item.label
                    ? "bg-[#5d73d3] border-[#5e84d750]"
                    : "dark:bg-[#111111] bg-[#cbcbcb] border-[#ffffff50]"
                }`}>
                <Text className="text-2xl">{item.icon}</Text>
                <Text
                  className={`${
                    selectedCat === item.label
                      ? "text-white"
                      : "dark:text-white/70"
                  } text-sm text-nowrap`}
                  numberOfLines={1}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View className="flex-1 gap-2">
          <Text className="dark:text-white/80 text-base uppercase">
            Note (optional)
          </Text>
          <TextInput
            className="border border-[#ffffff50] dark:bg-[#111111] h-44 p-5 rounded-xl dark:border-white/10 bg-[#ededed] dark:text-white"
            placeholder="Add a note..."
            placeholderTextColor={theme === "dark" ? "#ffffff50" : "#00000050"}
            multiline={true}
            numberOfLines={4}
            value={data.note}
            onChangeText={(text) => setData({ ...data, note: text })}
          />
        </View>

        <TouchableOpacity
          className=""
          activeOpacity={0.7}
          style={{ width: "100%" }}
          onPress={saveExpense}
          disabled={loading}>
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
              <Text className="dark:text-white text-xl text-center font-bold p-5">
                {loading
                  ? isEditing
                    ? "Updating..."
                    : "Saving..."
                  : isEditing
                    ? "Update Expense"
                    : "Save Expense"}
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>
        {isEditing && (
          <TouchableOpacity
            onPress={handleDelete}
            className=""
            activeOpacity={0.7}
            style={{ width: "100%" }}
            disabled={loading}>
            <LinearGradient
              colors={["#ff0000", "#ff0000"]}
              style={{ borderRadius: 20 }}>
              <Text className="text-white text-xl text-center font-bold p-5">
                Delete Expense
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
};

export default AddExpense;
