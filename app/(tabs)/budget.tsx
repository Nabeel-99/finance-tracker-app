import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { Expenses } from "@/constants/interface";
import { formatCurrency, gridCategories } from "@/constants/utils";
import { useTheme } from "@/context/ThemeContext";
import { useUserData } from "@/context/UserContext";
import { Ionicons } from "@expo/vector-icons";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const budget = () => {
  const { userData, isLoading, updateCategoryBudget, setUserData } =
    useUserData();
  const { theme } = useTheme();
  const [monthlyBudget, setMonthlyBudget] = useState("");
  const [displayAmount, setDisplayAmount] = useState("");
  const [displayLimit, setDisplayLimit] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [categoryLimit, setCategoryLimit] = useState("");
  const [expenses, setExpenses] = useState<Expenses[]>([]);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      const storedExpenses = await AsyncStorage.getItem("expenses");
      if (storedExpenses) {
        setExpenses(JSON.parse(storedExpenses));
      }
    } catch (error) {
      console.log("Error loading expenses:", error);
    }
  };

  // Bottom sheet attributes
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["75%"], []);

  const calculateCategorySpending = (category: string) => {
    return expenses
      .filter((exp) => exp.category === category)
      .reduce((total, exp) => total + Number(exp.amount), 0);
  };

  const categoryBudgets = gridCategories.map((cat) => {
    const spent = calculateCategorySpending(cat.label);
    const limit = userData.categoryBudgets?.[cat.label]?.limit || 0;

    return {
      category: cat.label,
      icon: cat.icon,
      amount: spent,
      limit: limit,
    };
  });

  const handleAmountChange = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    const formatted =
      parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : cleaned;

    setMonthlyBudget(formatted);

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

  const handleSaveCategoryLimit = async () => {
    if (!selectedCategory || !categoryLimit) return;

    try {
      await updateCategoryBudget(
        selectedCategory.category,
        Number(categoryLimit)
      );
      console.log(
        "Saving:",
        selectedCategory.category,
        "Limit:",
        categoryLimit
      );
      bottomSheetRef.current?.close();
      loadExpenses();
    } catch (error) {
      console.log("Error saving category limit:", error);
    }
  };

  const handleCategoryLimitChange = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    const formatted =
      parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : cleaned;

    setCategoryLimit(formatted);

    if (formatted) {
      const [whole, decimal] = formatted.split(".");
      const formattedWhole = parseFloat(whole).toLocaleString("en-US");
      setDisplayLimit(
        decimal !== undefined ? `${formattedWhole}.${decimal}` : formattedWhole
      );
    } else {
      setDisplayLimit("");
    }
  };

  const handleSaveMonthlyBudget = async () => {
    try {
      await setUserData({
        ...userData,
        monthlyBudget: monthlyBudget,
      });
      console.log("Monthly budget saved:", monthlyBudget);
    } catch (error) {
      console.log("Error saving monthly budget:", error);
    }
  };
  const handleCategoryPress = (budget: any) => {
    setSelectedCategory(budget);
    setCategoryLimit(budget.limit.toString());
    bottomSheetRef.current?.expand();
  };

  // Backdrop component
  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
      />
    ),
    []
  );

  useEffect(() => {
    if (userData.monthlyBudget) {
      setDisplayAmount(userData.monthlyBudget);
      setMonthlyBudget(userData.monthlyBudget);
    }
  }, [userData.monthlyBudget]);

  useEffect(() => {
    if (selectedCategory) {
      const limit = selectedCategory.limit.toString();
      setCategoryLimit(limit);
      setDisplayLimit(limit);
    }
  }, [selectedCategory]);
  return (
    <View className="flex-1 gap-2 bg-white dark:bg-black pt-10 px-6">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 6, paddingBottom: 100 }}>
        <Text className="text-4xl dark:text-white font-bold">
          Set Your Budget
        </Text>
        <Text className="dark:text-white/70">
          Stay on track with your goals
        </Text>

        {/* monthly budget */}
        <View className="mt-2 rounded-3xl bg-gray-100 dark:bg-[#1d1d1d] p-6">
          <Text className="dark:text-white font-bold uppercase text-lg">
            Monthly Budget
          </Text>
          <View className="flex-row items-center justify-between mt-2">
            <View className="flex-row justify-center border w-full py-5 rounded-xl border-gray-300 dark:border-white/10 bg-[#e1e1e1] dark:bg-[#080808] items-center">
              <Text className="dark:text-white font-bold text-4xl">
                {userData.currency.symbol}
              </Text>
              {isLoading && <Text>Loading....</Text>}
              <TextInput
                value={displayAmount}
                onChangeText={handleAmountChange}
                className="dark:text-white font-bold text-4xl"
                keyboardType="decimal-pad"
              />
            </View>
          </View>
        </View>

        {/* Category Budgets */}
        <View className="mt-2 rounded-3xl bg-gray-100 dark:bg-[#1d1d1d] p-6">
          <Text className="dark:text-white font-bold uppercase text-lg">
            Category Budgets
          </Text>

          {categoryBudgets.map((budget, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleCategoryPress(budget)}
              className="flex-row items-center my-4 justify-between">
              <View className="flex-row items-center gap-2">
                <Text className="text-2xl">{budget.icon}</Text>
                <View className="flex flex-col gap-2">
                  <Text className="dark:text-white font-bold text-lg">
                    {budget.category}
                  </Text>
                  {budget.limit > 0 && (
                    <Progress
                      className="w-32"
                      value={Math.min(
                        (budget.amount / budget.limit) * 100,
                        100
                      )}
                      size="sm"
                      orientation="horizontal">
                      <ProgressFilledTrack
                        className={
                          budget.amount > budget.limit
                            ? "bg-red-500"
                            : "bg-[#667eea]"
                        }
                      />
                    </Progress>
                  )}
                  {budget.limit === 0 && (
                    <Text className="dark:text-white/40 text-xs">
                      No limit set
                    </Text>
                  )}
                </View>
              </View>
              <Text className="dark:text-white/80 font-bold">
                {formatCurrency(budget.amount, `${userData.currency.symbol}`)}/
                {formatCurrency(budget.limit, `${userData.currency.symbol}`)}
              </Text>
              <Ionicons name="chevron-forward" size={14} color={"#ffffff60"} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          className="mt-4"
          onPress={handleSaveMonthlyBudget}
          activeOpacity={0.7}
          style={{ width: "100%" }}>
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
                Save Budget
              </Text>
            </LinearGradient>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Sheet */}
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
        backgroundStyle={{
          backgroundColor: theme === "dark" ? "#1d1d1d" : "#e1e1e1",
        }}
        handleIndicatorStyle={{ backgroundColor: "#ffffff40" }}
        keyboardBehavior="interactive"
        keyboardBlurBehavior="restore"
        android_keyboardInputMode="adjustResize">
        <BottomSheetScrollView
          style={{ padding: 24 }}
          contentContainerStyle={{ gap: 24 }}
          keyboardShouldPersistTaps="handled">
          {/* Category Header */}
          <View className="items-center gap-2">
            <Text className="text-6xl">{selectedCategory?.icon}</Text>
            <Text className="dark:text-white font-bold text-2xl">
              {selectedCategory?.category}
            </Text>
            <Text className="dark:text-white/60 text-sm">
              Current spending: {userData.currency.symbol}
              {selectedCategory?.amount.toFixed(2)}
            </Text>
          </View>

          {/* Set Limit Input */}
          <View className="gap-2 ">
            <Text className="dark:text-white/70 text-2xl font-medium text-center uppercase">
              Set Spending Limit
            </Text>
            <View className="flex-row items-center justify-between mt-2">
              <View className="flex-row justify-center border w-full py-5 rounded-xl border-gray-300 dark:border-white/10 bg-[#e1e1e1] dark:bg-[#080808] items-center">
                <Text className="dark:text-white font-bold mt-2 text-xl">
                  {userData.currency.symbol}
                </Text>
                {isLoading && <Text>Loading....</Text>}
                <TextInput
                  value={displayLimit}
                  onChangeText={handleCategoryLimitChange}
                  className="dark:text-white font-bold text-2xl"
                  keyboardType="decimal-pad"
                  placeholder="0"
                  placeholderTextColor="#ffffff30"
                />
              </View>
            </View>
          </View>

          {/* Save Button */}
          <TouchableOpacity
            onPress={handleSaveCategoryLimit}
            activeOpacity={0.7}>
            <LinearGradient
              colors={["#667eea", "#764ba2"]}
              style={{ borderRadius: 16 }}>
              <Text className="dark:text-white text-lg text-center font-bold py-4">
                Save Limit
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </BottomSheetScrollView>
      </BottomSheet>
    </View>
  );
};

export default budget;
