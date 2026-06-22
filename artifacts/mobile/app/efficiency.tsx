import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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
import { DEFAULT_SCENARIO_ID, SCENARIOS, STATUS_LABELS, trafficLightFor } from "@/lib/assessment";

const PERIODS = ["Month", "Year", "All"];
const BOSCH_BLUE = "#005691";
const INACTIVE_ICON_BG = "#F0F0F0";
const INACTIVE_COLOR = "#BDBDBD";

const MODES = [
  { key: "heating",  label: "Heating",       icon: "radiator"   as const, active: true  },
  { key: "cooling",  label: "Cooling",        icon: "snowflake"  as const, active: false },
  { key: "hot-water",label: "Hot Water",      icon: "water-pump" as const, active: true  },
  { key: "pool",     label: "Swimming Pool",  icon: "pool"       as const, active: false },
];

const PERIOD_SUBTITLES: Record<string, string> = {
  Month: "1 - 24 March 2026",
  Year:  "Jan - Dec 2025",
  All:   "Lifetime values",
};

export default function EfficiencyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;
  const [activePeriod, setActivePeriod] = useState("Month");

  const isMonthTab = activePeriod === "Month";
  const assessScenario = SCENARIOS[DEFAULT_SCENARIO_ID];
  const assessLight = trafficLightFor(assessScenario.cop, assessScenario.expectedLow);
  const assessLightColor =
    assessLight === "green"
      ? colors.statusGreen
      : assessLight === "yellow"
        ? colors.statusAmber
        : colors.statusRed;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingBottom: bottomPad + 24 }}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Period tabs ── */}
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

      {/* ── This month's status (referral to the full assessment) ── */}
      {isMonthTab && (
        <Pressable
          onPress={() => router.push("/assess-my-energy")}
          style={({ pressed }) => [
            styles.statusStrip,
            { backgroundColor: `${assessLightColor}1A`, borderRadius: colors.radius },
            pressed && styles.pressed,
          ]}
        >
          <View style={[styles.statusDot, { backgroundColor: assessLightColor }]} />
          <Text style={[styles.statusStripText, { color: assessLightColor }]}>
            {STATUS_LABELS[assessLight]}
          </Text>
          <Ionicons name="chevron-forward" size={16} color={assessLightColor} />
        </Pressable>
      )}

      {/* ── Hero ── */}
      <View
        style={[
          styles.heroCard,
          { backgroundColor: colors.card, borderRadius: colors.radius },
        ]}
      >
        <Text style={styles.heroValue}>3.4</Text>
        <Text style={[styles.heroSubtitle, { color: colors.mutedForeground }]}>
          {PERIOD_SUBTITLES[activePeriod]}
        </Text>
      </View>

      {/* ── COP Diagram ── */}
      <EfficiencyDiagram />

      {/* ── Mode rows (individual cards) ── */}
      {MODES.map((mode) => (
        <View
          key={mode.key}
          style={[
            styles.modeCard,
            {
              backgroundColor: colors.card,
              borderRadius: colors.radius,
            },
          ]}
        >
          {mode.active && (
            <View style={[styles.activeAccent, { backgroundColor: BOSCH_BLUE }]} />
          )}
          <View style={styles.modeRow}>
            <View
              style={[
                styles.modeIconWrap,
                {
                  backgroundColor: mode.active ? "#E3EEF5" : INACTIVE_ICON_BG,
                },
              ]}
            >
              <MaterialCommunityIcons
                name={mode.icon}
                size={22}
                color={mode.active ? BOSCH_BLUE : INACTIVE_COLOR}
              />
            </View>
            <Text
              style={[
                styles.modeLabel,
                { color: mode.active ? colors.foreground : colors.mutedForeground },
              ]}
            >
              {mode.label}
            </Text>
            {mode.active ? (
              <View style={[styles.checkCircle, { backgroundColor: BOSCH_BLUE }]}>
                <Ionicons name="checkmark" size={14} color="#FFFFFF" />
              </View>
            ) : (
              <View style={[styles.checkCircleEmpty, { borderColor: colors.border }]} />
            )}
          </View>
        </View>
      ))}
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
  statusStrip: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusStripText: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.7,
  },
  heroCard: {
    marginHorizontal: 16,
    marginBottom: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  heroValue: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1A1A1A",
    lineHeight: 34,
  },
  heroSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  modeCard: {
    marginHorizontal: 16,
    marginBottom: 6,
    flexDirection: "row",
    overflow: "hidden",
  },
  activeAccent: {
    width: 3,
  },
  modeRow: {
    flex: 1,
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
  checkCircleEmpty: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
  },
});
