import { Expenses } from "@/constants/interface";
import { useUserData } from "@/context/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const AddExpense = () => {
  const gridCategories = [
    { label: "Food", icon: "🍔" },
    { label: "Transport", icon: "🚗" },
    { label: "Gaming", icon: "🎮" },
    { label: "Health", icon: "💊" },
    { label: "Clothing", icon: "👕" },
    { label: "Utilities", icon: "🏠" },
  ];
  const { userData } = useUserData();
  const [storedExpenses, setStoredExpenses] = useState<Expenses[]>([]);
  const [data, setData] = useState({
    amount: "",
    note: "",
    category: "",
  });

  const [displayAmount, setDisplayAmount] = useState("");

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
  const [loading, setLoading] = useState(false);
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const handleCategorySelect = (cat: string) => {
    setSelectedCat(cat);
    setData({ ...data, category: cat });
    console.log("cat", cat);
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
  }, []);
  const saveExpense = async () => {
    if (!data.amount || !data.category)
      return alert("Please fill all the fields");
    try {
      setLoading(true);
      const newExpense = {
        amount: Number(data.amount),
        note: data.note,
        category: data.category,
        date: new Date(),
      };
      const updated = [...storedExpenses, newExpense];
      await AsyncStorage.setItem("expenses", JSON.stringify(updated));
      console.log("saved", data);
      setData({ amount: "", note: "", category: "" });
      setDisplayAmount("");
      setSelectedCat(null);
      router.replace("/(tabs)");
    } catch (error) {
      console.log("error", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 relative bg-black pt-14 px-6">
      <View className="absolute right-4 top-10 z-20">
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)")}
          className="border flex items-center justify-center  w-10 h-10 rounded-full text-black bg-white">
          <Text className="text-xl font-bold">X</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 24 }}>
        <Text className="text-white font-bold text-4xl">Add Expense</Text>
        <View className="flex-1 gap-2">
          <Text className="text-white/80 text-base uppercase">Amount</Text>
          <View className=" flex-row items-center border border-[#ffffff50] bg-[#111111] p-5 rounded-xl">
            <Text className="text-white font-bold text-2xl">
              {" "}
              {userData.currency.symbol}
            </Text>
            <TextInput
              className="font-bold text-2xl text-white"
              placeholder="Enter amount"
              placeholderTextColor={"#ffffff50"}
              keyboardType="decimal-pad"
              value={displayAmount}
              onChangeText={handleAmountChange}
            />
          </View>
        </View>
        <View className="flex-1 gap-2">
          <Text className="text-white/80 text-base uppercase ">Category</Text>
          <View className="flex flex-row flex-wrap gap-4">
            {gridCategories.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleCategorySelect(item.label)}
                className={`flex flex-col items-center justify-center gap-2 border   p-5 rounded-xl w-[30%]  ${
                  selectedCat === item.label
                    ? "bg-[#5d73d3] border-[#5e84d750]"
                    : "bg-[#111111] border-[#ffffff50]"
                }`}>
                <Text className="text-2xl">{item.icon}</Text>
                <Text
                  className="text-sm text-nowrap text-white/70"
                  numberOfLines={1}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View className="flex-1 gap-2">
          <Text className="text-white/80 text-base uppercase">
            Note (optional)
          </Text>
          <TextInput
            className="border border-[#ffffff50] bg-[#111111] h-44 p-5 rounded-xl text-white"
            placeholder="Add a note..."
            placeholderTextColor={"#ffffff50"}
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
              <Text className="text-white text-xl text-center font-bold p-5">
                {loading ? "Saving..." : "Save Expense"}
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default AddExpense;
