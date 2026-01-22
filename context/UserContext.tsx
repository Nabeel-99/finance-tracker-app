import { User } from "@/constants/interface";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

interface UserContextType {
  userData: User;
  setUserData: (data: User) => Promise<void>;
  clearUserData: () => Promise<void>;
  isLoading: boolean;
}
const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [userData, setUserData] = useState<User>({
    name: "",
    email: "",
    monthlyBudget: "",
    currency: { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);
  const loadUserData = async () => {
    try {
      const data = await AsyncStorage.getItem("userData");
      if (data) {
        setUserData(JSON.parse(data));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserData = async (newData: User) => {
    try {
      setUserData(newData);
      await AsyncStorage.setItem("userData", JSON.stringify(newData));
    } catch (error) {
      console.log("error", error);
    }
  };

  const clearUserData = async () => {
    try {
      await AsyncStorage.removeItem("userData");
      setUserData({
        name: "",
        email: "",
        monthlyBudget: "",
        currency: { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
      });
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <UserContext.Provider
      value={{
        userData,
        setUserData: updateUserData,
        clearUserData,
        isLoading,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUserData = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUserData must be used within a UserProvider");
  }
  return context;
};
