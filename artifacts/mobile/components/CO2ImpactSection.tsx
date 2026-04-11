import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

const MOCK = {
  lifetimeKg: "1,245",
  lifetimeSince: "April 2024 – April 2026",
  monthlyKg: 45,
  monthlyVsPrior: "18% more than last month",
  bars: [
    { month: "Nov", kg: 28 },
    { month: "Dec", kg: 31 },
    { month: "Jan", kg: 38 },
    { month: "Feb", kg: 35 },
    { month: "Mar", kg: 40 },
    { month: "Apr", kg: 45 },
  ],
  kmEquivalent: "2,400",
  kmContext: "Compared to an equivalent gas boiler at your usage level",
};

const BAR_MAX = Math.max(...MOCK.bars.map((b) => b.kg));
const CHART_HEIGHT = 60;
const GREEN = "#2E7D32";
const GREEN_LIGHT = "#E8F5E9";

export default function CO2ImpactSection() {
  const colors = useColors();

  return (
    <View>
      {/* ── Hero block ── */}
      <View style={styles.hero}>
        <Text style={styles.heroNumber}>
          {MOCK.lifetimeKg} kg CO₂
        </Text>
        <Text style={[styles.heroLabel, { color: colors.foreground }]}>saved since you connected</Text>
        <Text style={[styles.heroSecondary, { color: colors.mutedForeground }]}>{MOCK.lifetimeSince}</Text>
      </View>

      {/* ── Card 1: This month ── */}
      <View style={[styles.card, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <Text style={[styles.cardTitle, { color: colors.foreground }]}>This month</Text>

        <Text style={styles.monthlyHeadline}>{MOCK.monthlyKg} kg saved this month</Text>

        <View style={styles.priorRow}>
          <Ionicons name="arrow-up" size={14} color={GREEN} style={{ marginRight: 4 }} />
          <Text style={styles.priorText}>{MOCK.monthlyVsPrior}</Text>
        </View>

        {/* Mini bar chart */}
        <View style={[styles.chartContainer, { height: CHART_HEIGHT + 40 }]}>
          {MOCK.bars.map((bar) => {
            const barH = Math.round((bar.kg / BAR_MAX) * CHART_HEIGHT);
            return (
              <View key={bar.month} style={styles.barWrapper}>
                <Text style={[styles.barValue, { color: colors.mutedForeground }]}>{bar.kg}</Text>
                <View style={[styles.barTrack, { height: CHART_HEIGHT }]}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: barH,
                        backgroundColor: bar.month === "Apr" ? GREEN : "#A5D6A7",
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.barMonth, { color: colors.mutedForeground }]}>{bar.month}</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* ── Card 2: What this means ── */}
      <View style={[styles.card, { backgroundColor: colors.card, borderRadius: colors.radius, marginTop: 8 }]}>
        <Text style={[styles.cardTitle, { color: colors.foreground }]}>What this means</Text>

        <View style={[styles.equivalenceRow, { backgroundColor: GREEN_LIGHT, borderRadius: 10 }]}>
          <MaterialCommunityIcons name="car-off" size={24} color={GREEN} style={{ marginRight: 12 }} />
          <Text style={styles.equivalenceText}>= {MOCK.kmEquivalent} km not driven</Text>
        </View>

        <Text style={[styles.contextText, { color: colors.mutedForeground }]}>{MOCK.kmContext}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  heroNumber: {
    fontSize: 36,
    fontWeight: "700",
    color: GREEN,
    textAlign: "center",
  },
  heroLabel: {
    fontSize: 15,
    fontWeight: "500",
    marginTop: 6,
    textAlign: "center",
  },
  heroSecondary: {
    fontSize: 12,
    marginTop: 4,
    textAlign: "center",
  },
  card: {
    marginHorizontal: 16,
    padding: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 10,
  },
  monthlyHeadline: {
    fontSize: 20,
    fontWeight: "700",
    color: GREEN,
    marginBottom: 6,
  },
  priorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  priorText: {
    fontSize: 13,
    color: GREEN,
    fontWeight: "600",
  },
  chartContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 6,
  },
  barWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  barValue: {
    fontSize: 10,
    marginBottom: 2,
    textAlign: "center",
  },
  barTrack: {
    width: "100%",
    justifyContent: "flex-end",
    maxWidth: 28,
  },
  barFill: {
    width: "100%",
    borderRadius: 3,
    minHeight: 4,
  },
  barMonth: {
    fontSize: 10,
    marginTop: 4,
    textAlign: "center",
  },
  equivalenceRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    marginBottom: 10,
  },
  equivalenceText: {
    fontSize: 17,
    fontWeight: "700",
    color: GREEN,
  },
  contextText: {
    fontSize: 13,
    lineHeight: 19,
  },
});
