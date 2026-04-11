import React from "react";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AssessMyEnergyCard from "@/components/AssessMyEnergyCard";
import CO2ImpactSection from "@/components/CO2ImpactSection";
import { useColors } from "@/hooks/useColors";

export default function AIInsightsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingTop: 16,
        paddingBottom: bottomPad + 20,
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.cardGap}>
        <AssessMyEnergyCard />
      </View>
      <View style={styles.cardGap}>
        <CO2ImpactSection />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  cardGap: {
    marginBottom: 8,
  },
});
