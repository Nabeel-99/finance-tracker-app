import { UserProvider } from "@/context/UserContext";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import "@/global.css";

export default function RootLayout() {
  return (
    <GluestackUIProvider mode="dark">
      <UserProvider>
        <SafeAreaView
          style={{ flex: 1, backgroundColor: "#000" }}
          edges={["top"]}>
          <StatusBar backgroundColor={"#fff"} />

          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
              name="currency"
              options={{
                headerShown: true,
                headerBackTitle: "back",
                headerTitle: "Currencies",
                headerTitleStyle: { color: "white" },
                headerStyle: { backgroundColor: "black" },
              }}
            />
          </Stack>
        </SafeAreaView>
      </UserProvider>
    </GluestackUIProvider>
  );
}
