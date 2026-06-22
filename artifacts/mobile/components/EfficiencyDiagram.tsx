import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

const BOSCH_BLUE = "#005691";
const LAVENDER = "#CE93D8";
const ICON_BG = "#E3EEF5";
const DIAGRAM_BG = "#EDEEF0";

const MODE_ICONS = [
  { name: "radiator"   as const, key: "heat"  },
  { name: "snowflake"  as const, key: "cool"  },
  { name: "water-pump" as const, key: "water" },
  { name: "pool"       as const, key: "pool"  },
];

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
              <MaterialCommunityIcons name={m.name} size={13} color={BOSCH_BLUE} />
            </View>
          ))}
        </View>

        {/* Main diagram row */}
        <View style={styles.diagramRow}>
          {/* Left: tower */}
          <View style={styles.towerCol}>
            <MaterialCommunityIcons name="transmission-tower" size={44} color="#9E9E9E" />
          </View>

          {/* Blue arrow — "1 kWh" label inside left of shaft */}
          <View style={styles.leftArrowWrap}>
            <View style={[styles.leftShaft, { backgroundColor: BOSCH_BLUE }]}>
              <Text style={styles.leftArrowText}>1 kWh</Text>
            </View>
            <View style={[styles.arrowHead, { borderLeftColor: BOSCH_BLUE }]} />
          </View>

          {/* Centre: heat pump unit */}
          <View style={[styles.heatPumpCircle, { backgroundColor: BOSCH_BLUE }]}>
            <MaterialCommunityIcons name="heat-pump" size={22} color="#FFFFFF" />
          </View>

          {/* Pink arrow — "3.4 kWh" bold text inside shaft */}
          <View style={styles.rightArrowWrap}>
            <View style={[styles.rightShaft, { backgroundColor: LAVENDER }]}>
              <Text style={styles.rightArrowText}>3.4 kWh</Text>
            </View>
            <View style={[styles.arrowHead, { borderLeftColor: LAVENDER }]} />
          </View>

          {/* Right: building */}
          <View style={styles.buildingCol}>
            <MaterialCommunityIcons name="home" size={44} color="#BDBDBD" />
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
    minHeight: 60,
  },
  towerCol: {
    alignItems: "center",
    justifyContent: "flex-end",
    width: 40,
  },
  buildingCol: {
    alignItems: "center",
    justifyContent: "flex-end",
    width: 40,
  },
  /* Left (blue) arrow */
  leftArrowWrap: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 2,
  },
  leftShaft: {
    flex: 1,
    height: 22,
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
    justifyContent: "center",
    paddingLeft: 6,
  },
  leftArrowText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  /* Right (lavender) arrow */
  rightArrowWrap: {
    flex: 3,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 2,
  },
  rightShaft: {
    flex: 1,
    height: 32,
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  rightArrowText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  /* Shared arrowhead */
  arrowHead: {
    width: 0,
    height: 0,
    borderTopWidth: 11,
    borderBottomWidth: 11,
    borderLeftWidth: 14,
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
