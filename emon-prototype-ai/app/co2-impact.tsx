import React from "react";
import { Platform, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CO2ImpactSection from "@/components/CO2ImpactSection";
import { useColors } from "@/hooks/useColors";

export default function CO2ImpactScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingTop: 0, paddingBottom: bottomPad + 20 }}
      showsVerticalScrollIndicator={false}
    >
      <CO2ImpactSection />
    </ScrollView>
  );
}
