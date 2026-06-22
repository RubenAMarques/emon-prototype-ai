import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import EfficiencyDiagram from "@/components/EfficiencyDiagram";
import { useColors } from "@/hooks/useColors";

const PERIODS = ["Month", "Year", "All"];
const BOSCH_BLUE = "#005691";

const MODES = [
  { key: "heating", label: "Heating", icon: "radiator" as const },
  { key: "cooling", label: "Cooling", icon: "snowflake" as const },
  { key: "hot-water", label: "Hot Water", icon: "water-pump" as const },
  { key: "pool", label: "Swimming Pool", icon: "pool" as const },
];

export default function EfficiencyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;
  const [activePeriod, setActivePeriod] = useState("All");

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingBottom: bottomPad + 24 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Period tabs */}
      <View
        style={[
          styles.periodRow,
          { backgroundColor: colors.card, borderRadius: colors.radius, marginTop: 8 },
        ]}
      >
        {PERIODS.map((p) => (
          <Pressable
            key={p}
            style={styles.periodItem}
            onPress={() => setActivePeriod(p)}
          >
            <Text
              style={[
                styles.periodText,
                {
                  color: activePeriod === p ? BOSCH_BLUE : colors.mutedForeground,
                  fontWeight: activePeriod === p ? "600" : "400",
                },
              ]}
            >
              {p}
            </Text>
            {activePeriod === p && (
              <View style={[styles.periodUnderline, { backgroundColor: BOSCH_BLUE }]} />
            )}
          </Pressable>
        ))}
      </View>

      {/* Hero value */}
      <View
        style={[
          styles.heroCard,
          { backgroundColor: colors.card, borderRadius: colors.radius },
        ]}
      >
        <Text style={styles.heroValue}>3.4</Text>
        <Text style={[styles.heroSubtitle, { color: colors.mutedForeground }]}>
          Lifetime values of your system
        </Text>
      </View>

      {/* COP Diagram */}
      <EfficiencyDiagram />

      {/* Mode list */}
      <View
        style={[
          styles.modeCard,
          { backgroundColor: colors.card, borderRadius: colors.radius },
        ]}
      >
        {MODES.map((mode, index) => (
          <React.Fragment key={mode.key}>
            {index > 0 && (
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
            )}
            <View style={styles.modeRow}>
              <View style={[styles.modeIconWrap, { backgroundColor: "#E8F0F8" }]}>
                <MaterialCommunityIcons
                  name={mode.icon}
                  size={22}
                  color={BOSCH_BLUE}
                />
              </View>
              <Text style={[styles.modeLabel, { color: colors.foreground }]}>
                {mode.label}
              </Text>
              <View style={[styles.checkCircle, { backgroundColor: BOSCH_BLUE }]}>
                <Ionicons name="checkmark" size={14} color="#FFFFFF" />
              </View>
            </View>
          </React.Fragment>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  periodRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  periodItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    position: "relative",
  },
  periodText: {
    fontSize: 15,
  },
  periodUnderline: {
    position: "absolute",
    bottom: 0,
    left: 8,
    right: 8,
    height: 2,
    borderRadius: 1,
  },
  heroCard: {
    marginHorizontal: 16,
    marginBottom: 8,
    paddingVertical: 20,
    alignItems: "center",
  },
  heroValue: {
    fontSize: 48,
    fontWeight: "700",
    color: "#1A1A1A",
    lineHeight: 54,
  },
  heroSubtitle: {
    fontSize: 13,
    marginTop: 4,
  },
  modeCard: {
    marginHorizontal: 16,
    marginTop: 0,
    overflow: "hidden",
  },
  modeRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  modeIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  modeLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
  },
  checkCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 66,
  },
});
