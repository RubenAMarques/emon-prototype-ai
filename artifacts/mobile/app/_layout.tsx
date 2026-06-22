import { Ionicons } from "@expo/vector-icons";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { ErrorBoundary } from "@/components/ErrorBoundary";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

const BOSCH_BLUE = "#005691";

// Custom header (instead of the native Stack header) so the back row and
// title can apply the same web-only top offset Screen 1 uses to clear the
// phone-frame preview chrome's notch/Dynamic Island graphic, which real
// safe-area insets don't account for on web.
function AssessMyEnergyHeader({
  navigation,
  options,
}: {
  navigation: { goBack: () => void };
  options: { title?: string };
}) {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.headerWrap, { paddingTop: topPad }]}>
      <View style={styles.headerBar}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.headerBack}
          hitSlop={10}
        >
          <Ionicons name="chevron-back" size={24} color={BOSCH_BLUE} />
          <Text style={styles.headerBackText} numberOfLines={1}>
            My energy monitoring
          </Text>
        </Pressable>
        <Text style={styles.headerTitleText} numberOfLines={1}>
          {options.title ?? "Assess my energy"}
        </Text>
      </View>
    </View>
  );
}

function RootLayoutNav() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="assess-my-energy"
        options={{
          title: "Assess my energy",
          header: (props) => <AssessMyEnergyHeader {...props} />,
        }}
      />
      <Stack.Screen
        name="efficiency"
        options={{
          title: "Efficiency",
          header: (props) => <AssessMyEnergyHeader {...props} />,
        }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <GestureHandlerRootView>
            <KeyboardProvider>
              <RootLayoutNav />
            </KeyboardProvider>
          </GestureHandlerRootView>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  headerWrap: {
    backgroundColor: "#FFFFFF",
  },
  headerBar: {
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E5EA",
  },
  headerBack: {
    position: "absolute",
    left: 4,
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 4,
    maxWidth: "55%",
    zIndex: 1,
  },
  headerBackText: {
    fontSize: 17,
    color: BOSCH_BLUE,
    marginLeft: 2,
  },
  headerTitleText: {
    flex: 1,
    textAlign: "center",
    fontSize: 17,
    fontWeight: "600",
    fontFamily: "Inter_600SemiBold",
    color: "#1A1A1A",
  },
});
