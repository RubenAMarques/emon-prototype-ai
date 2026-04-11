import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

const MOCK = {
  monthly: {
    co2Saved: 45,
    label: "saved this month",
    ytd: "540 kg this year",
  },
  yearly: {
    co2Saved: 540,
    label: "saved this year",
    ytd: "45 kg this month",
  },
  kmEquivalent: 2400,
};

export default function CO2SavingsCard() {
  const colors = useColors();
  const [view, setView] = useState<"monthly" | "yearly">("monthly");
  const data = MOCK[view];

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <MaterialCommunityIcons name="leaf" size={20} color="#2E7D32" />
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>CO\u2082 Savings</Text>
        </View>
        <View style={[styles.toggle, { backgroundColor: colors.muted, borderRadius: 20 }]}>
          <Pressable
            style={[styles.toggleBtn, view === "monthly" && { backgroundColor: "#2E7D32", borderRadius: 18 }]}
            onPress={() => setView("monthly")}
          >
            <Text style={[styles.toggleText, { color: view === "monthly" ? "#FFFFFF" : colors.mutedForeground }]}>
              Monthly
            </Text>
          </Pressable>
          <Pressable
            style={[styles.toggleBtn, view === "yearly" && { backgroundColor: "#2E7D32", borderRadius: 18 }]}
            onPress={() => setView("yearly")}
          >
            <Text style={[styles.toggleText, { color: view === "yearly" ? "#FFFFFF" : colors.mutedForeground }]}>
              Yearly
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <View style={styles.co2Block}>
        <Text style={styles.co2Number}>{data.co2Saved} kg</Text>
        <Text style={styles.co2Unit}>CO\u2082</Text>
      </View>
      <Text style={[styles.co2Label, { color: colors.mutedForeground }]}>{data.label}</Text>

      <View style={styles.secondaryRow}>
        <Ionicons name="repeat" size={14} color={colors.mutedForeground} style={{ marginRight: 5 }} />
        <Text style={[styles.secondaryText, { color: colors.mutedForeground }]}>{data.ytd}</Text>
      </View>

      <View style={styles.equivalentBox}>
        <MaterialCommunityIcons name="car-off" size={22} color="#2E7D32" style={{ marginRight: 10 }} />
        <View>
          <Text style={styles.equivalentHeadline}>{MOCK.kmEquivalent.toLocaleString()} km not driven</Text>
          <Text style={styles.equivalentSub}>Equivalent driving distance saved vs. a gas boiler</Text>
        </View>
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
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  titleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  toggle: {
    flexDirection: "row",
    padding: 3,
  },
  toggleBtn: {
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  toggleText: {
    fontSize: 12,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    marginBottom: 16,
  },
  co2Block: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
  },
  co2Number: {
    fontSize: 42,
    fontWeight: "700",
    color: "#2E7D32",
    lineHeight: 48,
  },
  co2Unit: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2E7D32",
    marginBottom: 6,
  },
  co2Label: {
    fontSize: 14,
    marginTop: 2,
    marginBottom: 12,
  },
  secondaryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  secondaryText: {
    fontSize: 13,
  },
  equivalentBox: {
    backgroundColor: "#E8F5E9",
    borderRadius: 10,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  equivalentHeadline: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2E7D32",
  },
  equivalentSub: {
    fontSize: 12,
    color: "#388E3C",
    marginTop: 2,
  },
});
