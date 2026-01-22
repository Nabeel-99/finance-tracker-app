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
    email: "",
    monthlyBudget: "",
    currency: userData.currency || {
      code: "USD",
      name: "US Dollar",
      symbol: "$",
      flag: "🇺🇸",
    },
  });

  useEffect(() => {
    setFormData({
      name: userData.name || "",
      email: userData.email || "",
      monthlyBudget: userData.monthlyBudget || "",
      currency: userData.currency || formData.currency,
    });
  }, [userData.currency]);
  const handleContinue = async () => {
    if (!formData.name || !formData.email || !formData.monthlyBudget) {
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
              autoCapitalize="none"
            />
          </View>

          {/* Email (optional) */}
          <View className="flex-1 gap-2 ">
            <Text className="text-white/80 text-base uppercase">
              EMAIL (OPTIONAL)
            </Text>
            <TextInput
              className=" text-xl text-white border border-[#ffffff50] bg-[#111111] p-4 rounded-xl"
              placeholder="johndoe@gmail.com"
              placeholderTextColor={"#ffffff50"}
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              autoCapitalize="none"
            />
          </View>
          {/* Monthly Budget */}
          <View className="flex-1 gap-2 ">
            <Text className="text-white/80 text-base uppercase">
              MONTHLY BUDGET
            </Text>
            <TextInput
              className=" text-xl text-white border border-[#ffffff50] bg-[#111111] p-4 rounded-xl"
              placeholder="$2000"
              placeholderTextColor={"#ffffff50"}
              value={formData.monthlyBudget}
              onChangeText={(text) =>
                setFormData({ ...formData, monthlyBudget: text })
              }
            />
          </View>
          {/* Currency */}
          <View className="flex-1 gap-2 ">
            <Text className="text-white/80 text-base uppercase">CURRENCY</Text>
            <TouchableOpacity
              className="flex flex-row justify-between text-xl text-white border border-[#ffffff50] bg-[#111111] p-4 rounded-xl"
              activeOpacity={0.7}
              onPress={() => router.push("/currency")}>
              <Text className="text-white/80 text-base uppercase">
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
