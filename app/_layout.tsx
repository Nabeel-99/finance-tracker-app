import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { UserProvider } from "@/context/UserContext";
import "@/global.css";
import {
  AntDesign,
  Entypo,
  Feather,
  FontAwesome6,
  Ionicons,
  MaterialIcons,
  Octicons,
} from "@expo/vector-icons";
import * as Font from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { StatusBar } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

SplashScreen.preventAutoHideAsync();

function RootLayoutContent() {
  const { theme } = useTheme();
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          ...Ionicons.font,
          ...AntDesign.font,
          ...Feather.font,
          ...FontAwesome6.font,
          ...MaterialIcons.font,
          ...Octicons.font,
          ...Entypo.font,
        });
        setFontsLoaded(true);
        await SplashScreen.hideAsync();
      } catch (error) {
        console.error("Error loading fonts:", error);
      }
    }
    loadFonts();
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GluestackUIProvider mode={theme}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <UserProvider>
          <SafeAreaView
            style={{
              flex: 1,
              backgroundColor: theme === "dark" ? "#000" : "#fff",
            }}
            edges={["top"]}>
            <StatusBar
              barStyle={theme === "dark" ? "light-content" : "dark-content"}
            />
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(tabs)" />
              <Stack.Screen
                name="currency"
                options={{
                  headerShown: true,
                  headerBackTitle: "back",
                  headerTitle: "Currencies",
                  headerTitleStyle: {
                    color: theme === "dark" ? "white" : "black",
                  },
                  headerStyle: {
                    backgroundColor: theme === "dark" ? "#000" : "white",
                  },
                  headerTintColor: theme === "dark" ? "white" : "black",
                }}
              />
            </Stack>
          </SafeAreaView>
        </UserProvider>
      </GestureHandlerRootView>
    </GluestackUIProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootLayoutContent />
    </ThemeProvider>
  );
}
