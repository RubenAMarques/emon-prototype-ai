import React from "react";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import ExplainWhyCOPCard from "@/components/ExplainWhyCOPCard";
import NaturalLanguageDigestCard from "@/components/NaturalLanguageDigestCard";
import CO2SavingsCard from "@/components/CO2SavingsCard";
import { useColors } from "@/hooks/useColors";

export default function AIInsightsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const bottomPad =
    Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{
        paddingVertical: 16,
        paddingBottom: bottomPad + 20,
        gap: 0,
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.cardGap}>
        <ExplainWhyCOPCard />
      </View>
      <View style={styles.cardGap}>
        <NaturalLanguageDigestCard />
      </View>
      <View style={styles.cardGap}>
        <CO2SavingsCard />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  cardGap: {
    marginBottom: 8,
  },
});
