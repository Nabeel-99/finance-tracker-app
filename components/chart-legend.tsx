import { useUserData } from "@/context/UserContext";
import React from "react";
import { Text, View } from "react-native";

interface LegendItem {
  color: string;
  label: string;
  value: number;
  amount?: number;
}

interface ChartLegendProps {
  items: LegendItem[];
  columns?: 1 | 2;
}

export const ChartLegend: React.FC<ChartLegendProps> = ({
  items,
  columns = 2,
}) => {
  const { userData } = useUserData();
  return (
    <View
      className={`flex-row flex-wrap ${columns === 2 ? "justify-between" : ""}`}>
      {items.map((item, index) => (
        <View key={index} className="flex-row items-center mb-3 w-[48%]">
          <View
            className="w-4 h-4 rounded-lg mr-2"
            style={{ backgroundColor: item.color }}
          />
          <View className="flex-1 flex-row justify-between">
            <Text className="text-white/80 text-sm">{item.label}</Text>
            <Text className="text-white text-base font-semibold">
              {userData.currency.symbol}
              {item.amount}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
};
