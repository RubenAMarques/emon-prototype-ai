import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

const BOSCH_BLUE = "#005691";
const LAVENDER = "#CE93D8";
const ICON_BG = "#E8F0F8";
const DIAGRAM_BG = "#EDEEF0";

const MODE_ICONS = [
  { name: "radiator" as const, key: "heat" },
  { name: "snowflake" as const, key: "cool" },
  { name: "water-pump" as const, key: "water" },
  { name: "pool" as const, key: "pool" },
];

function ArrowRight({
  color,
  label,
  flex,
}: {
  color: string;
  label: string;
  flex: number;
}) {
  return (
    <View style={[styles.arrowWrap, { flex }]}>
      <Text style={[styles.arrowLabel, { color }]}>{label}</Text>
      <View style={styles.arrowRow}>
        <View style={[styles.arrowShaft, { backgroundColor: color }]} />
        <View
          style={[
            styles.arrowHead,
            {
              borderLeftColor: color,
            },
          ]}
        />
      </View>
    </View>
  );
}

export default function EfficiencyDiagram() {
  const colors = useColors();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderRadius: colors.radius },
      ]}
    >
      <View style={[styles.diagramArea, { backgroundColor: DIAGRAM_BG, borderRadius: 8 }]}>
        {/* Building icons row (top-right) */}
        <View style={styles.buildingIconsRow}>
          {MODE_ICONS.map((m) => (
            <View key={m.key} style={[styles.modeIconCircle, { backgroundColor: ICON_BG }]}>
              <MaterialCommunityIcons name={m.name} size={14} color={BOSCH_BLUE} />
            </View>
          ))}
        </View>

        {/* Main diagram row */}
        <View style={styles.diagramRow}>
          {/* Left: tower */}
          <View style={styles.towerCol}>
            <MaterialCommunityIcons
              name="transmission-tower"
              size={40}
              color="#9E9E9E"
            />
          </View>

          {/* Blue arrow: 1 kWh */}
          <ArrowRight color={BOSCH_BLUE} label="1 kWh" flex={2} />

          {/* Centre: heat pump unit */}
          <View style={[styles.heatPumpCircle, { backgroundColor: BOSCH_BLUE }]}>
            <MaterialCommunityIcons name="heat-pump" size={22} color="#FFFFFF" />
          </View>

          {/* Lavender arrow: 3.4 kWh */}
          <ArrowRight color={LAVENDER} label="3.4 kWh" flex={3} />

          {/* Right: building */}
          <View style={styles.buildingCol}>
            <MaterialCommunityIcons
              name="home"
              size={44}
              color="#BDBDBD"
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 12,
  },
  diagramArea: {
    padding: 12,
    paddingTop: 8,
  },
  buildingIconsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 4,
    marginBottom: 6,
  },
  modeIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  diagramRow: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 56,
  },
  towerCol: {
    alignItems: "center",
    justifyContent: "flex-end",
    width: 44,
  },
  buildingCol: {
    alignItems: "center",
    justifyContent: "flex-end",
    width: 44,
  },
  arrowWrap: {
    paddingHorizontal: 4,
  },
  arrowLabel: {
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 2,
  },
  arrowRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  arrowShaft: {
    flex: 1,
    height: 10,
  },
  arrowHead: {
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderLeftWidth: 12,
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
  },
  heatPumpCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
});
