import { Divider } from "@/components/ui/divider";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/context/ThemeContext";
import { useUserData } from "@/context/UserContext";
import { requestNotificationPermission } from "@/service/notification";
import { Entypo, FontAwesome6 } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Octicons from "@expo/vector-icons/Octicons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { JSX, useEffect, useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
const settings = () => {
  const { userData, clearAllExpenses } = useUserData();
  const { theme, toggleTheme } = useTheme();
  const [notificationEnabled, setNotificationEnabled] = useState(false);
  const handleNotificationChange = async () => {
    try {
      const newValue = !notificationEnabled;
      setNotificationEnabled(newValue);
      if (newValue) {
        await requestNotificationPermission();
      }
      await AsyncStorage.setItem("pushNotifications", JSON.stringify(newValue));
    } catch (error) {
      console.log(error);
    }
  };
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
            await clearAllExpenses();
          },
        },
      ]
    );
  };

  useEffect(() => {
    console.log("theme", theme);
  }, [theme]);

  return (
    <View className="flex-1 gap-2 dark:bg-black pt-10  px-6">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 20, paddingBottom: 100 }}>
        <View className="p-4 py-8 rounded-xl  dark:bg-[#1d1d1d] flex-1  items-center justify-center">
          <LinearGradient
            colors={["#667eea", "#764ba2"]}
            style={{ borderRadius: 50, padding: 20 }}>
            <Octicons name="person-fill" size={60} color="white" />
          </LinearGradient>
          <Text className="dark:text-white text-2xl mt-2 font-bold">
            {userData.name}
          </Text>
          {/* <Text className="text-white/60">{userData.email}</Text> */}
        </View>
        {/* Preferences */}
        <View className="flex-1 gap-2">
          <Text className="dark:text-white/80 uppercase text-sm ">
            Preferences
          </Text>
          <View className=" rounded-xl bg-[#e6e6e6] dark:bg-[#1d1d1d] flex-1 py-4">
            <PreferenceComponent
              title="Dark Mode"
              description="Enable dark mode"
              icon={<AntDesign name="moon" size={20} color="white" />}
              value={theme === "dark"}
              onValueChange={toggleTheme}
            />
            <Divider className="my-4" />
            <PreferenceComponent
              title="Notifications"
              description="Budget alerts & reminders"
              icon={<Octicons name="bell-fill" size={20} color="white" />}
              value={notificationEnabled}
              onValueChange={handleNotificationChange}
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
              theme={theme}
            />
          </View>
        </View>
        {/* Data */}
        <View className="flex-1 gap-2">
          <Text className="dark:text-white/80 uppercase text-sm ">Data</Text>
          <View className="bg-[#e6e6e6] rounded-xl dark:bg-[#1d1d1d] flex-1 py-4">
            <ButtonComponent
              onPress={() => {}}
              icon={<Feather name="inbox" size={20} color="white" />}
              title="Export Data"
              description="Download as CSV"
              theme={theme}
            />
            <Divider className="my-4" />
            <ButtonComponent
              onPress={handleClearData}
              icon={<FontAwesome6 name="trash" size={20} color="white" />}
              title="Clear All Data"
              description="Delete all expenses"
              theme={theme}
            />
          </View>
        </View>
        <View className="flex-1 items-center justify-center w-full">
          <Text className="dark:text-white/70  ">Version 1.0.0</Text>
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
  value,
  onValueChange,
}: {
  title: string;
  description: string;
  icon: JSX.Element;
  value?: boolean;
  onValueChange?: (value: boolean) => void;
}) => {
  return (
    <View className="flex-row items-center px-4  justify-between">
      <View className="flex-row items-center gap-2">
        <View className="p-2 rounded-xl flex items-center justify-center bg-[#686868] dark:bg-[#373737]">
          {icon}
        </View>
        <View className="flex flex-col">
          <Text className="dark:text-white font-bold">{title}</Text>
          <Text className="dark:text-white/80 text-sm">{description}</Text>
        </View>
      </View>
      <Switch
        trackColor={{ false: "#d4d4d4", true: "#667eea" }}
        thumbColor={true ? "white" : "white"}
        value={value}
        onValueChange={onValueChange}
      />
    </View>
  );
};

const ButtonComponent = ({
  onPress,
  title,
  description,
  icon,
  theme,
}: {
  onPress: () => void;
  title: string;
  description: string;
  icon: JSX.Element;
  theme?: string;
}) => {
  return (
    <TouchableOpacity
      className="flex-row items-center px-4  justify-between"
      activeOpacity={0.7}
      onPress={onPress}>
      <View className="flex-row items-center gap-2">
        <View className="p-2 rounded-xl flex items-center justify-center bg-[#686868] dark:bg-[#373737]">
          {icon}
        </View>
        <View className="flex flex-col">
          <Text className="dark:text-white font-bold">{title}</Text>
          <Text className="dark:text-white/80 text-sm">{description}</Text>
        </View>
      </View>
      <Entypo
        name="chevron-small-right"
        size={24}
        color={theme === "dark" ? "#ffffff90" : "#000000"}
      />
    </TouchableOpacity>
  );
};
