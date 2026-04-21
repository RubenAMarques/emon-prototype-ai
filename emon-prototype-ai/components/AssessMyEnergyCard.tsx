import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

type Status = "normal" | "slightly_below" | "below";

const STATUS_CONFIG: Record<
  Status,
  { label: string; badgeBg: string; badgeText: string; borderColor: string; icon: "checkmark-circle" | "alert-circle" | "warning" }
> = {
  normal: {
    label: "Normal",
    badgeBg: "#E8F5E9",
    badgeText: "#2E7D32",
    borderColor: "#2E7D32",
    icon: "checkmark-circle",
  },
  slightly_below: {
    label: "Slightly below last month",
    badgeBg: "#FFF3E0",
    badgeText: "#E65100",
    borderColor: "#F57C00",
    icon: "alert-circle",
  },
  below: {
    label: "Below last month",
    badgeBg: "#FFEBEE",
    badgeText: "#C62828",
    borderColor: "#C62828",
    icon: "warning",
  },
};

const MOCK = {
  status: "slightly_below" as Status,
  currentCOP: 3.2,
  lastMonthCOP: 3.8,
  reason: "Colder conditions in April explain most of the difference vs. March.",
  summary:
    "This month your heat pump used 12% less electricity than March last year, mainly because outdoor temperatures averaged 2°C warmer.",
  detail:
    "Your COP improved from 3.1 to 3.8 — meaning you're getting significantly more heat per unit of electricity consumed.",
  trendLabel: "12% improvement vs prior period",
  verdict: "All good — your system is performing as expected for April conditions.",
};

export default function AssessMyEnergyCard() {
  const colors = useColors();
  const status = STATUS_CONFIG[MOCK.status];

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
      <Text style={[styles.cardTitle, { color: colors.foreground }]}>Assess my energy</Text>

      {/* ── Section 1: This month ── */}
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>This month</Text>

      <View style={styles.copRow}>
        <View>
          <Text style={[styles.copValue, { color: colors.foreground }]}>COP {MOCK.currentCOP}</Text>
          <Text style={[styles.copCompare, { color: colors.mutedForeground }]}>
            vs. {MOCK.lastMonthCOP} last month
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: status.badgeBg }]}>
          <Ionicons name={status.icon} size={13} color={status.badgeText} />
          <Text style={[styles.badgeText, { color: status.badgeText }]}>{status.label}</Text>
        </View>
      </View>

      <Text style={[styles.reasonText, { color: colors.mutedForeground }]}>{MOCK.reason}</Text>

      {/* ── Divider ── */}
      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      {/* ── Section 2: This period ── */}
      <View style={styles.sectionHeaderRow}>
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>This period</Text>
        <View style={styles.trendBadge}>
          <Ionicons name="trending-up" size={13} color="#2E7D32" />
          <Text style={styles.trendText}>{MOCK.trendLabel}</Text>
        </View>
      </View>

      <Text style={[styles.bodyText, { color: colors.foreground }]}>{MOCK.summary}</Text>
      <Text style={[styles.bodyText, { color: colors.foreground }]}>{MOCK.detail}</Text>

      {/* ── Divider ── */}
      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      {/* ── Section 3: Verdict ── */}
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Verdict</Text>

      <View style={[styles.verdictRow, { borderLeftColor: status.borderColor }]}>
        <Text style={[styles.verdictText, { color: colors.foreground }]}>{MOCK.verdict}</Text>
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
    marginBottom: 14,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  copRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 6,
    gap: 10,
  },
  copValue: {
    fontSize: 26,
    fontWeight: "700",
  },
  copCompare: {
    fontSize: 13,
    marginTop: 2,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    flexShrink: 0,
    alignSelf: "flex-start",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  reasonText: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 14,
  },
  divider: {
    height: 1,
    marginBottom: 14,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  trendBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  trendText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#2E7D32",
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 8,
  },
  verdictRow: {
    borderLeftWidth: 4,
    paddingLeft: 12,
    paddingVertical: 6,
    marginTop: 2,
  },
  verdictText: {
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 22,
  },
});
