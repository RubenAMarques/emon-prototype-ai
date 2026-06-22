import { Ionicons, MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  LayoutChangeEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { DEFAULT_SCENARIO_ID, SCENARIOS, trafficLightFor } from "@/lib/assessment";

const PERIODS = ["Today", "Month", "Year", "All"];
const AXIS_VALUES = [0, 750, 1500, 2250, 3000, 3750, 4500, 5250];
const AXIS_MAX = 5250;

export default function EMONScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [activePeriod, setActivePeriod] = useState("All");
  const [chartWidth, setChartWidth] = useState(0);

  const onBarsLayout = (e: LayoutChangeEvent) => {
    setChartWidth(e.nativeEvent.layout.width);
  };

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const isMonthTab = activePeriod === "Month";
  const assessScenario = SCENARIOS[DEFAULT_SCENARIO_ID];
  const assessLight = trafficLightFor(assessScenario.cop, assessScenario.expectedLow);
  const assessLightColor =
    assessLight === "green"
      ? colors.statusGreen
      : assessLight === "yellow"
        ? colors.statusAmber
        : colors.statusRed;
  // ~10% tint of the status color, washed over the card background.
  const assessTintColor = `${assessLightColor}1A`;

  const chartTotal = 5107.5;
  const chartBlue = 1502.2;
  const chartGreen = 3605.3;
  const blueRatio = chartBlue / chartTotal;
  const greenRatio = chartGreen / chartTotal;

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.background, paddingTop: topPad }]}
      contentContainerStyle={{ paddingBottom: bottomPad + 20 }}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header card ── */}
      <View style={[styles.headerCard, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.headerIcon, { backgroundColor: colors.primary, borderRadius: 8 }]}>
            <MaterialCommunityIcons name="chart-line" size={20} color="#FFFFFF" />
          </View>
          <View>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>Energy Monitoring</Text>
            <Text style={[styles.headerSubtitle, { color: colors.mutedForeground }]}>Heat Pump (Connect-Key)</Text>
          </View>
        </View>
        <Pressable hitSlop={10}>
          <Ionicons name="close" size={22} color={colors.mutedForeground} />
        </Pressable>
      </View>

      {/* ── Period tabs ── */}
      <View style={[styles.periodRow, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        {PERIODS.map((p) => (
          <Pressable
            key={p}
            style={styles.periodItem}
            onPress={() => setActivePeriod(p)}
          >
            <Text style={[styles.periodText, { color: activePeriod === p ? colors.activeTab : colors.mutedForeground, fontWeight: activePeriod === p ? "600" : "400" }]}>
              {p}
            </Text>
            {activePeriod === p && <View style={[styles.periodUnderline, { backgroundColor: colors.activeTab }]} />}
          </Pressable>
        ))}
      </View>

      {/* ── Chart card ── */}
      <View style={[styles.card, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <Text style={[styles.chartSubtitle, { color: colors.mutedForeground }]}>Lifetime values of your system</Text>
        <View style={styles.chartContainer}>
          {/* Bars + grid lines */}
          <View style={styles.barsWrapper} onLayout={onBarsLayout}>
            {/* Grid lines — same formula as axis labels: i / (n-1) * chartWidth */}
            {AXIS_VALUES.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.gridLine,
                  {
                    left: chartWidth > 0 ? (i / (AXIS_VALUES.length - 1)) * chartWidth : 0,
                    backgroundColor: colors.border,
                    opacity: chartWidth > 0 ? 1 : 0,
                  },
                ]}
              />
            ))}

            {/* Blue + green bar */}
            <View style={styles.barRow}>
              <View style={[styles.barSegment, { flex: blueRatio, backgroundColor: colors.chartBlue, borderTopLeftRadius: 3, borderBottomLeftRadius: 3 }]}>
                <Text style={styles.barLabel}>1502,2</Text>
              </View>
              <View style={[styles.barSegment, { flex: greenRatio, backgroundColor: colors.chartGreen, borderTopRightRadius: 3, borderBottomRightRadius: 3 }]}>
                <Text style={[styles.barLabel, { textAlign: "right" }]}>3605,3</Text>
              </View>
            </View>

            {/* Lavender bar */}
            <View style={styles.pinkBarRow}>
              <View style={[styles.barSegment, { flex: 1, backgroundColor: colors.chartPink, borderRadius: 3 }]}>
                <Text style={[styles.barLabel, { textAlign: "right" }]}>5107,5</Text>
              </View>
            </View>
          </View>

          {/* Axis labels: ticks row matches barsWrapper width exactly; kWh appended */}
          <View style={styles.chartAxisRow}>
            <View style={[styles.chartAxisTicks, chartWidth > 0 ? { width: chartWidth } : { flex: 1 }]}>
              {AXIS_VALUES.map((v) => (
                <Text key={v} style={[styles.axisLabel, { color: colors.mutedForeground }]}>
                  {v}
                </Text>
              ))}
            </View>
            <Text style={[styles.axisLabelUnit, { color: colors.mutedForeground }]}>kWh</Text>
          </View>
        </View>
      </View>

      {/* ── Efficiency metric ── */}
      <Pressable
        style={({ pressed }) => [
          styles.metricCard,
          { backgroundColor: isMonthTab ? assessTintColor : colors.card, borderRadius: colors.radius },
          pressed && styles.pressed,
        ]}
        onPress={() => router.push("/efficiency")}
      >
        <View style={styles.metricContent}>
          <View>
            <View style={styles.metricLabelRow}>
              <Text style={[styles.metricLabel, { color: colors.foreground }]}>Efficiency</Text>
              {isMonthTab && (
                <View style={styles.betaBadge}><Text style={styles.betaText}>beta</Text></View>
              )}
            </View>
            <Text style={[styles.metricValue, { color: colors.foreground }]}>
              <Text style={{ fontWeight: "700" }}>3.4</Text>
              {" (overall)"}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
        </View>
      </Pressable>

      {/* ── Consumed Electricity ── */}
      <Pressable style={({ pressed }) => [styles.metricCard, { backgroundColor: colors.card, borderRadius: colors.radius }, pressed && styles.pressed]}>
        <View style={[styles.accentBorder, { backgroundColor: colors.accentBlue }]} />
        <View style={styles.metricContent}>
          <View>
            <Text style={[styles.metricLabel, { color: colors.foreground }]}>Consumed Electricity</Text>
            <Text style={[styles.metricValueBold, { color: colors.foreground }]}>1502,2 kWh</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
        </View>
      </Pressable>

      {/* ── Generated Heat/Cool ── */}
      <Pressable style={({ pressed }) => [styles.metricCard, { backgroundColor: colors.card, borderRadius: colors.radius }, pressed && styles.pressed]}>
        <View style={[styles.accentBorder, { backgroundColor: colors.accentPink }]} />
        <View style={styles.metricContent}>
          <View>
            <Text style={[styles.metricLabel, { color: colors.foreground }]}>Generated Heat/Cool</Text>
            <Text style={[styles.metricValueBold, { color: colors.foreground }]}>5107,5 kWh</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
        </View>
      </Pressable>

      {/* ── Info box ── */}
      <View style={[styles.infoBox, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <View style={[styles.infoBorder, { backgroundColor: colors.accentGreen }]} />
        <MaterialCommunityIcons name="recycle" size={20} color={colors.accentGreen} style={{ marginRight: 8, marginTop: 2 }} />
        <Text style={[styles.infoText, { color: colors.mutedForeground }]}>
          <Text style={[styles.infoBold, { color: colors.foreground }]}>71%</Text>
          {" (3605,3 kWh) is energy extracted from the outdoor environment."}
        </Text>
      </View>

      {/* ── Advanced View button ── */}
      <Pressable style={({ pressed }) => [styles.advancedButton, { backgroundColor: colors.navyButton, borderRadius: colors.radius }, pressed && { opacity: 0.85 }]}>
        <MaterialCommunityIcons name="monitor-dashboard" size={18} color="#FFFFFF" />
        <Text style={styles.advancedButtonText}>Advanced View</Text>
      </Pressable>

      {/* ── My energy monitoring section ── */}
      <Text style={[styles.sectionTitle, { color: colors.foreground }]}>My energy monitoring</Text>

      <View style={[styles.card, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        <Pressable style={({ pressed }) => [styles.listRow, pressed && styles.pressed]}>
          <Feather name="download" size={18} color={colors.foreground} style={styles.rowIcon} />
          <Text style={[styles.rowText, { color: colors.foreground }]}>Download data</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
        </Pressable>
        <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
        <Pressable style={({ pressed }) => [styles.listRow, pressed && styles.pressed]}>
          <MaterialCommunityIcons name="import" size={18} color={colors.foreground} style={styles.rowIcon} />
          <Text style={[styles.rowText, { color: colors.foreground }]}>Get onboard!</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
        </Pressable>
        <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
        <Pressable style={({ pressed }) => [styles.listRow, pressed && styles.pressed]}>
          <Ionicons name="information-circle-outline" size={18} color={colors.foreground} style={styles.rowIcon} />
          <Text style={[styles.rowText, { color: colors.foreground }]}>About energy values</Text>
        </Pressable>
      </View>

      <Text style={[styles.disclaimer, { color: colors.mutedForeground }]}>
        The energy values displayed are estimates specific to your heating system and apply to the period connected to our app. These values should not be used for billing purposes.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  headerCard: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerIcon: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 1,
  },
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
    fontSize: 14,
  },
  periodUnderline: {
    position: "absolute",
    bottom: 0,
    left: 8,
    right: 8,
    height: 2,
    borderRadius: 1,
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 8,
    overflow: "hidden",
  },
  chartSubtitle: {
    textAlign: "center",
    fontSize: 12,
    paddingTop: 12,
    paddingBottom: 8,
  },
  chartContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  barsWrapper: {
    position: "relative",
    marginBottom: 6,
  },
  gridLine: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
    zIndex: 0,
  },
  barRow: {
    flexDirection: "row",
    height: 38,
    marginBottom: 6,
    zIndex: 1,
  },
  pinkBarRow: {
    flexDirection: "row",
    height: 38,
    zIndex: 1,
  },
  barSegment: {
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  barLabel: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  chartAxisRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  chartAxisTicks: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  axisLabel: {
    fontSize: 10,
  },
  axisLabelUnit: {
    fontSize: 10,
    marginLeft: 4,
  },
  metricCard: {
    marginHorizontal: 16,
    marginBottom: 8,
    flexDirection: "row",
    overflow: "hidden",
  },
  accentBorder: {
    width: 4,
  },
  metricContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
  },
  metricLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 2,
  },
  metricLabel: {
    fontSize: 14,
  },
  metricValue: {
    fontSize: 14,
  },
  metricValueBold: {
    fontSize: 16,
    fontWeight: "700",
  },
  infoBox: {
    marginHorizontal: 16,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "flex-start",
    overflow: "hidden",
  },
  infoBorder: {
    width: 4,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    paddingVertical: 12,
    paddingRight: 12,
  },
  infoBold: {
    fontWeight: "700",
  },
  advancedButton: {
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  advancedButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginHorizontal: 16,
    marginBottom: 8,
  },
  listRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  rowIcon: {
    marginRight: 10,
  },
  rowText: {
    flex: 1,
    fontSize: 14,
  },
  betaBadge: {
    backgroundColor: "#EDE7F6",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  betaText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#7B1FA2",
    letterSpacing: 0.3,
  },
  rowDivider: {
    height: 1,
    marginLeft: 42,
  },
  disclaimer: {
    fontSize: 12,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
    lineHeight: 17,
  },
  pressed: {
    opacity: 0.7,
  },
});
