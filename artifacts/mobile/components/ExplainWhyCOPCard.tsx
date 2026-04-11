import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

const MOCK = {
  currentCOP: 2.9,
  baselineCOP: 3.1,
  outdoorTemp: 3,
  tempDrop: 8,
  status: "slightly_below" as const,
  explanation:
    "Your heat pump is running longer cycles today because outdoor temperature dropped 8°C overnight.",
  forecast:
    "Temperatures are forecast to rise tomorrow — expect normal operation to resume by midday.",
};

const STATUS_CONFIG = {
  normal: { label: "Normal", bg: "#E8F5E9", text: "#2E7D32", icon: "checkmark-circle" as const },
  slightly_below: { label: "Slightly below expected", bg: "#FFF3E0", text: "#E65100", icon: "alert-circle" as const },
  below: { label: "Below expected", bg: "#FFEBEE", text: "#C62828", icon: "warning" as const },
};

export default function ExplainWhyCOPCard() {
  const colors = useColors();
  const status = STATUS_CONFIG[MOCK.status];

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
      <Text style={[styles.cardTitle, { color: colors.foreground }]}>Explain Why</Text>
      <Text style={[styles.cardSubtitle, { color: colors.mutedForeground }]}>COP Status</Text>

      <View style={styles.copRow}>
        <View style={styles.copBlock}>
          <Text style={[styles.copValue, { color: colors.foreground }]}>COP {MOCK.currentCOP}</Text>
          <Text style={[styles.copCompare, { color: colors.mutedForeground }]}>
            vs. your usual {MOCK.baselineCOP} at {MOCK.outdoorTemp}°C
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
          <Ionicons name={status.icon} size={14} color={status.text} />
          <Text style={[styles.statusText, { color: status.text }]}>{status.label}</Text>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <Text style={[styles.bodyText, { color: colors.foreground }]}>{MOCK.explanation}</Text>

      <View style={styles.forecastRow}>
        <Ionicons name="partly-sunny-outline" size={16} color={colors.mutedForeground} style={{ marginRight: 6 }} />
        <Text style={[styles.forecastText, { color: colors.mutedForeground }]}>{MOCK.forecast}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    padding: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  cardSubtitle: {
    fontSize: 13,
    marginTop: 2,
    marginBottom: 14,
  },
  copRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  copBlock: {
    flex: 1,
    marginRight: 10,
  },
  copValue: {
    fontSize: 28,
    fontWeight: "700",
  },
  copCompare: {
    fontSize: 13,
    marginTop: 3,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    marginBottom: 12,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  forecastRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  forecastText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
  },
});
