import { CURRENCIES } from "@/constants/currencies";
import { Currency } from "@/constants/interface";
import { useUserData } from "@/context/UserContext";
import Entypo from "@expo/vector-icons/Entypo";
import { useNavigation } from "expo-router";
import React, { useLayoutEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
const CurrencyScreen = () => {
  const TOP_CURRENCIES = [
    "USD",
    "EUR",
    "GBP",
    "JPY",
    "CAD",
    "CNY",
    "CHF",
    "NGN",
    "SAR",
  ];
  const { setUserData, userData } = useUserData();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState<Currency | null>(
    userData.currency
  );
  const navigation = useNavigation();
  useLayoutEffect(() => {
    navigation.setOptions({
      headerSearchBarOptions: {
        placeholder: "Search for currencies",
        onChangeText: (event: { nativeEvent: { text: string } }) => {
          setSearchQuery(event.nativeEvent.text);
        },
      },
    });
  }, []);

  const selectCurrency = async (currency: Currency) => {
    setSelectedCurrency(currency);
    navigation.goBack();
    console.log("selected", currency);
    console.log("selected currency state", selectedCurrency);
    try {
      await setUserData({ ...userData, currency });
    } catch (error) {
      console.log("error", error);
    }
  };
  const filteredCurrencies = searchQuery
    ? CURRENCIES.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.code.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : CURRENCIES.filter((c) => TOP_CURRENCIES.includes(c.code));

  return (
    <View className="flex-1 gap-8 dark:bg-black pt-2 px-4">
      <Text className="text-white">Currency</Text>
      <FlatList
        className="mt-14"
        contentInsetAdjustmentBehavior="automatic"
        data={filteredCurrencies}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <TouchableOpacity
            className="flex flex-row justify-between text-xl my-2 text-white border border-[#54545450] bg-[#e9e9e9] dark:bg-[#111111] p-4 rounded-xl"
            activeOpacity={0.7}
            onPress={() => selectCurrency(item)}>
            <Text className="dark:text-white/80 text-base uppercase">
              {item.flag} {item.code} ({item.symbol})
            </Text>
            {selectedCurrency?.code === item.code ? (
              <View className="p-1  rounded-full bg-black dark:bg-[#12301850] border border-white/10">
                <Entypo name="check" size={16} color="green" />
              </View>
            ) : (
              <View className="p-1 px-3 rounded-full bg-black dark:bg-[#54545450] border border-white/10">
                <Text className="text-white">Select</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default CurrencyScreen;
