import { Divider } from "@/components/ui/divider";
import { Switch } from "@/components/ui/switch";
import { useUserData } from "@/context/UserContext";
import { Entypo, FontAwesome6 } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Octicons from "@expo/vector-icons/Octicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { JSX } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
const settings = () => {
  const { userData, clearUserData } = useUserData();
  const handleClearData = () => {
    Alert.alert(
      "Clear All Data",
      "This will delete all expenses and budgets. This cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.clear();
            router.replace("/");
          },
        },
      ]
    );
  };

  return (
    <View className="flex-1 gap-2 bg-black pt-10  px-6">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 20, paddingBottom: 100 }}>
        <View className="p-4 py-8 rounded-xl bg-[#1d1d1d] flex-1  items-center justify-center">
          <LinearGradient
            colors={["#667eea", "#764ba2"]}
            style={{ borderRadius: 50, padding: 20 }}>
            <Octicons name="person-fill" size={60} color="white" />
          </LinearGradient>
          <Text className="text-white text-2xl mt-2 font-bold">John Doe</Text>
          <Text className="text-white/60">johndoe@gmail.com</Text>
        </View>
        {/* Preferences */}
        <View className="flex-1 gap-2">
          <Text className="text-white/80 uppercase text-sm ">Preferences</Text>
          <View className=" rounded-xl bg-[#1d1d1d] flex-1 py-4">
            <PreferenceComponent
              title="Dark Mode"
              description="Enable dark mode"
              icon={<AntDesign name="moon" size={20} color="white" />}
            />
            <Divider className="my-4" />
            <PreferenceComponent
              title="Notifications"
              description="Budget alerts & reminders"
              icon={<Octicons name="bell-fill" size={20} color="white" />}
            />
            <Divider className="my-4" />
            <ButtonComponent
              onPress={() => router.push("/currency")}
              icon={
                <MaterialIcons
                  name="currency-exchange"
                  size={24}
                  color="white"
                />
              }
              title="Currency"
              description={`${userData.currency.flag} ${userData.currency.code} (${userData.currency.symbol})`}
            />
          </View>
        </View>
        {/* Data */}
        <View className="flex-1 gap-2">
          <Text className="text-white/80 uppercase text-sm ">Data</Text>
          <View className=" rounded-xl bg-[#1d1d1d] flex-1 py-4">
            <ButtonComponent
              onPress={() => {}}
              icon={<Feather name="inbox" size={20} color="white" />}
              title="Export Data"
              description="Download as CSV"
            />
            <Divider className="my-4" />
            <ButtonComponent
              onPress={handleClearData}
              icon={<FontAwesome6 name="trash" size={20} color="white" />}
              title="Clear All Data"
              description="Delete all expenses"
            />
          </View>
        </View>
        <View className="flex-1 items-center justify-center w-full">
          <Text className="text-white/70  ">Version 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default settings;

const PreferenceComponent = ({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: JSX.Element;
}) => {
  return (
    <View className="flex-row items-center px-4  justify-between">
      <View className="flex-row items-center gap-2">
        <View className="p-2 rounded-xl flex items-center justify-center bg-[#373737]">
          {icon}
        </View>
        <View className="flex flex-col">
          <Text className="text-white font-bold">{title}</Text>
          <Text className="text-white/80 text-sm">{description}</Text>
        </View>
      </View>
      <Switch
        trackColor={{ false: "#d4d4d4", true: "#667eea" }}
        thumbColor={true ? "white" : "white"}
      />
    </View>
  );
};

const ButtonComponent = ({
  onPress,
  title,
  description,
  icon,
}: {
  onPress: () => void;
  title: string;
  description: string;
  icon: JSX.Element;
}) => {
  return (
    <TouchableOpacity
      className="flex-row items-center px-4  justify-between"
      activeOpacity={0.7}
      onPress={onPress}>
      <View className="flex-row items-center gap-2">
        <View className="p-2 rounded-xl flex items-center justify-center bg-[#373737]">
          {icon}
        </View>
        <View className="flex flex-col">
          <Text className="text-white font-bold">{title}</Text>
          <Text className="text-white/80 text-sm">{description}</Text>
        </View>
      </View>
      <Entypo name="chevron-small-right" size={24} color="#ffffff90" />
    </TouchableOpacity>
  );
};
