import { useUserData } from "@/context/UserContext";
import Entypo from "@expo/vector-icons/Entypo";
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

const GetStarted = () => {
  const { userData, setUserData } = useUserData();
  const [formData, setFormData] = useState({
    name: "",
    monthlyBudget: "",
    currency: {
      code: "USD",
      name: "US Dollar",
      symbol: "$",
      flag: "🇺🇸",
    },
  });
  const [displayAmount, setDisplayAmount] = useState("");

  // Initialize form data ONCE on mount
  useEffect(() => {
    setFormData({
      name: userData.name || "",
      monthlyBudget: userData.monthlyBudget || "",
      currency: userData.currency || {
        code: "USD",
        name: "US Dollar",
        symbol: "$",
        flag: "🇺🇸",
      },
    });

    if (userData.monthlyBudget) {
      const budget = String(userData.monthlyBudget);
      const [whole, decimal] = budget.split(".");
      const formattedWhole = parseFloat(whole).toLocaleString("en-US");
      setDisplayAmount(
        decimal !== undefined ? `${formattedWhole}.${decimal}` : formattedWhole
      );
    }
  }, []); // ✅ Empty dependency array - only runs once

  // Update ONLY currency when it changes (not name or budget)
  useEffect(() => {
    if (userData.currency) {
      setFormData((prev) => ({
        ...prev, // ✅ Keep existing name and budget
        currency: userData.currency,
      }));
    }
  }, [userData.currency?.code]); // ✅ Only watch currency code

  const handleAmountChange = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, "");

    const parts = cleaned.split(".");
    const formatted =
      parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : cleaned;

    if (formatted) {
      const [whole, decimal] = formatted.split(".");
      const formattedWhole = parseFloat(whole).toLocaleString("en-US");
      setDisplayAmount(
        decimal !== undefined ? `${formattedWhole}.${decimal}` : formattedWhole
      );
    } else {
      setDisplayAmount("");
    }
    setFormData({ ...formData, monthlyBudget: formatted });
  };

  const handleContinue = async () => {
    console.log("Form data", formData);
    if (!formData.name || !formData.monthlyBudget) {
      return alert("Please fill all the fields");
    }
    try {
      await setUserData(formData);
      router.push("/all-set");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View className="flex-1 gap-3 bg-black pt-14 px-6">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 9 }}>
        <Text className="text-white font-bold text-5xl">Let's Get Started</Text>
        <Text className="text-white/90 text-base">
          Tell us a bit about yourself so we can personalize your experience
        </Text>
        <View className="flex-1 gap-7 mt-8">
          {/* Name Input */}
          <View className="flex-1 gap-2">
            <Text className="text-white/80 text-base uppercase">YOUR NAME</Text>
            <TextInput
              className=" text-xl text-white border border-[#ffffff50] bg-[#111111] p-4 rounded-xl"
              placeholder="John Doe"
              placeholderTextColor={"#ffffff50"}
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
              autoCapitalize="words"
            />
          </View>

          {/* Monthly Budget */}
          <View className="flex-1 gap-2 ">
            <Text className="text-white/80 text-base uppercase">
              MONTHLY BUDGET
            </Text>
            <TextInput
              className=" text-xl text-white border border-[#ffffff50] bg-[#111111] p-4 rounded-xl"
              placeholder="2000"
              placeholderTextColor={"#ffffff50"}
              value={displayAmount}
              onChangeText={handleAmountChange}
              keyboardType="decimal-pad"
            />
          </View>
          {/* Currency */}
          <View className="flex-1 gap-2 ">
            <Text className="text-white/80 text-base uppercase">CURRENCY</Text>
            <TouchableOpacity
              className="flex flex-row justify-between text-xl text-white border border-[#ffffff50] bg-[#111111] p-4 rounded-xl"
              activeOpacity={0.7}
              onPress={() => router.push("/currency")}>
              <Text className="text-white text-base">
                {formData.currency.flag} {formData.currency.code}
              </Text>
              <Entypo name="chevron-small-right" size={24} color="#ffffff90" />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          className="mt-24  "
          activeOpacity={0.7}
          style={{ width: "100%" }}
          onPress={handleContinue}>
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
                Continue
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default GetStarted;
