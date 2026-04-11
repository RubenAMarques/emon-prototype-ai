import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

const MOCK = {
  period: "1\u201330 April 2026",
  summary:
    "This month your heat pump used 12% less electricity than March last year, mainly because outdoor temperatures averaged 2\u00b0C warmer.",
  detail:
    "Your COP improved from 3.1 to 3.8 \u2014 meaning you\u2019re getting significantly more heat per unit of electricity consumed.",
  trend: "positive" as const,
  trendLabel: "12% improvement vs prior period",
};

export default function NaturalLanguageDigestCard() {
  const colors = useColors();
  const isPositive = MOCK.trend === "positive";

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.cardTitle, { color: colors.foreground }]}>This month's summary</Text>
        <View style={[styles.trendBadge, { backgroundColor: isPositive ? "#E8F5E9" : "#FFEBEE" }]}>
          <Ionicons
            name={isPositive ? "trending-up" : "trending-down"}
            size={14}
            color={isPositive ? "#2E7D32" : "#C62828"}
          />
          <Text style={[styles.trendText, { color: isPositive ? "#2E7D32" : "#C62828" }]}>
            {MOCK.trendLabel}
          </Text>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <Text style={[styles.bodyText, { color: colors.foreground }]}>{MOCK.summary}</Text>
      <Text style={[styles.bodyText, { color: colors.foreground }]}>{MOCK.detail}</Text>

      <View style={styles.periodRow}>
        <Ionicons name="calendar-outline" size={14} color={colors.mutedForeground} style={{ marginRight: 5 }} />
        <Text style={[styles.periodText, { color: colors.mutedForeground }]}>{MOCK.period}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    padding: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 12,
    gap: 10,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    flex: 1,
  },
  trendBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 20,
    flexShrink: 0,
  },
  trendText: {
    fontSize: 11,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    marginBottom: 12,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 10,
  },
  periodRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  periodText: {
    fontSize: 12,
  },
});
