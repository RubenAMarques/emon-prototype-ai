import { Ionicons } from "@expo/vector-icons";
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

import { useColors } from "@/hooks/useColors";
import {
  DEFAULT_SCENARIO_ID,
  GENERATED_AT_LABEL,
  NEXT_REFRESH_AT_LABEL,
  SCENARIO_ORDER,
  SCENARIOS,
  STATUS_LABELS,
  type ScenarioId,
  derivedElectricityKwh,
  formatRange,
  trafficLightFor,
} from "@/lib/assessment";

const BOSCH_BLUE = "#005691";
const COP_MIN = 1.5;
const COP_MAX = 5.0;
const COP_STEP = 0.1;

export default function AssessMyEnergyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const [scenarioId, setScenarioId] = useState<ScenarioId>(DEFAULT_SCENARIO_ID);
  const [copOverride, setCopOverride] = useState<number | null>(null);
  const [devOpen, setDevOpen] = useState(false);

  const scenario = SCENARIOS[scenarioId];
  const activeCop = copOverride ?? scenario.cop;
  const light = trafficLightFor(activeCop, scenario.expectedLow);
  const electricity = derivedElectricityKwh(scenario.heatKwh, activeCop);

  const lightColor =
    light === "green"
      ? colors.statusGreen
      : light === "yellow"
        ? colors.statusAmber
        : colors.statusRed;

  function selectScenario(id: ScenarioId) {
    setScenarioId(id);
    setCopOverride(null);
  }

  function nudgeCop(delta: number) {
    const next = Math.min(
      COP_MAX,
      Math.max(COP_MIN, Math.round((activeCop + delta) * 10) / 10)
    );
    setCopOverride(next);
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingTop: 16, paddingBottom: bottomPad + 24 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Traffic-light COP indicator card */}
      <View
        style={[
          styles.card,
          styles.trafficLightCard,
          { backgroundColor: colors.card, borderRadius: colors.radius },
        ]}
      >
        <View style={[styles.circle, { backgroundColor: lightColor }]}>
          <Text style={styles.circleValue}>{activeCop.toFixed(1)}</Text>
        </View>
        <Text style={[styles.rangeText, { color: colors.mutedForeground }]}>
          Expected {formatRange(scenario)} for {scenario.outdoorTempC}°C avg outdoor temp
        </Text>
        <Text style={[styles.statusLabel, { color: lightColor }]}>
          {STATUS_LABELS[light]}
        </Text>
      </View>

      {/* Simulated LLM assessment */}
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderRadius: colors.radius },
        ]}
      >
        <Text style={[styles.sectionHeading, { color: BOSCH_BLUE }]}>
          Your {scenario.month} assessment
        </Text>
        <Text style={[styles.bodyText, { color: colors.foreground }]}>
          {scenario.assessment}
        </Text>
        <Text style={[styles.timestamp, { color: colors.mutedForeground }]}>
          Generated on {GENERATED_AT_LABEL}
        </Text>
        <Text style={[styles.timestamp, { color: colors.mutedForeground }]}>
          Next refresh available on {NEXT_REFRESH_AT_LABEL}
        </Text>
      </View>

      <DevPanel
        colors={colors}
        open={devOpen}
        onToggle={() => setDevOpen((v) => !v)}
        activeScenarioId={scenarioId}
        onSelectScenario={selectScenario}
        activeCop={activeCop}
        onNudgeCop={nudgeCop}
        isOverridden={copOverride !== null}
        electricity={electricity}
        heatKwh={scenario.heatKwh}
        auxSharePct={scenario.auxSharePct}
        outdoorTempC={scenario.outdoorTempC}
        range={formatRange(scenario)}
        light={light}
        statusLabel={STATUS_LABELS[light]}
      />
    </ScrollView>
  );
}

// ------------------------------------------------------------------
// Dev panel
// ------------------------------------------------------------------

interface DevPanelProps {
  colors: ReturnType<typeof useColors>;
  open: boolean;
  onToggle: () => void;
  activeScenarioId: ScenarioId;
  onSelectScenario: (id: ScenarioId) => void;
  activeCop: number;
  onNudgeCop: (delta: number) => void;
  isOverridden: boolean;
  electricity: number;
  heatKwh: number;
  auxSharePct: number;
  outdoorTempC: number;
  range: string;
  light: "green" | "yellow" | "red";
  statusLabel: string;
}

function DevPanel(props: DevPanelProps) {
  const {
    colors,
    open,
    onToggle,
    activeScenarioId,
    onSelectScenario,
    activeCop,
    onNudgeCop,
    isOverridden,
    electricity,
    heatKwh,
    auxSharePct,
    outdoorTempC,
    range,
    light,
    statusLabel,
  } = props;

  const dotColor =
    light === "green"
      ? colors.statusGreen
      : light === "yellow"
        ? colors.statusAmber
        : colors.statusRed;

  return (
    <View style={[styles.devPanel, { borderColor: colors.statusAmber }]}>
      <Pressable onPress={onToggle} style={styles.devHeader}>
        <Ionicons name="construct-outline" size={16} color={colors.statusAmber} />
        <Text style={[styles.devHeaderText, { color: colors.statusAmber }]}>
          Dev tools (prototype only)
        </Text>
        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={16}
          color={colors.statusAmber}
          style={{ marginLeft: "auto" }}
        />
      </Pressable>

      {open && (
        <View style={styles.devBody}>
          <Text style={[styles.devLabel, { color: colors.mutedForeground }]}>
            Assess my energy — scenario
          </Text>
          {SCENARIO_ORDER.map((id) => {
            const active = id === activeScenarioId;
            return (
              <Pressable
                key={id}
                onPress={() => onSelectScenario(id)}
                style={({ pressed }) => [
                  styles.scenarioButton,
                  {
                    borderColor: active ? BOSCH_BLUE : colors.border,
                    backgroundColor: active ? colors.muted : colors.card,
                  },
                  pressed && { opacity: 0.7 },
                ]}
              >
                <Text
                  style={[styles.scenarioButtonLabel, { color: colors.foreground }]}
                >
                  {SCENARIOS[id].devLabel}
                </Text>
                {active && (
                  <Ionicons name="checkmark-circle" size={16} color={BOSCH_BLUE} />
                )}
              </Pressable>
            );
          })}

          <Text
            style={[styles.devLabel, { color: colors.mutedForeground, marginTop: 16 }]}
          >
            COP override (flips the light live)
          </Text>
          <View style={styles.stepperRow}>
            <Pressable
              onPress={() => onNudgeCop(-COP_STEP)}
              style={({ pressed }) => [
                styles.stepperButton,
                { borderColor: colors.border, backgroundColor: colors.card },
                pressed && { opacity: 0.6 },
              ]}
            >
              <Ionicons name="remove" size={20} color={colors.foreground} />
            </Pressable>
            <View style={styles.stepperValueWrap}>
              <View style={[styles.lightDot, { backgroundColor: dotColor }]} />
              <Text style={[styles.stepperValue, { color: colors.foreground }]}>
                {activeCop.toFixed(1)}
              </Text>
              {isOverridden && (
                <Text style={[styles.overrideTag, { color: colors.mutedForeground }]}>
                  override
                </Text>
              )}
            </View>
            <Pressable
              onPress={() => onNudgeCop(COP_STEP)}
              style={({ pressed }) => [
                styles.stepperButton,
                { borderColor: colors.border, backgroundColor: colors.card },
                pressed && { opacity: 0.6 },
              ]}
            >
              <Ionicons name="add" size={20} color={colors.foreground} />
            </Pressable>
          </View>

          <Text style={[styles.readout, { color: colors.mutedForeground }]}>
            {`Electricity ${electricity} kWh (derived) · Heat ${heatKwh} kWh · Aux ${auxSharePct}% · Outdoor ${outdoorTempC}°C`}
          </Text>
          <Text style={[styles.readout, { color: colors.mutedForeground }]}>
            {`Expected ${range} · ${statusLabel}`}
          </Text>
        </View>
      )}
    </View>
  );
}

// ------------------------------------------------------------------
// Styles
// ------------------------------------------------------------------

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
  },
  trafficLightCard: {
    alignItems: "center",
  },
  circle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  circleValue: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  rangeText: {
    fontSize: 13,
    textAlign: "center",
  },
  statusLabel: {
    fontSize: 15,
    fontWeight: "700",
    marginTop: 6,
    textAlign: "center",
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 10,
  },
  bodyText: {
    fontSize: 16,
    lineHeight: 24,
  },
  timestamp: {
    fontSize: 12,
    marginTop: 10,
  },
  devPanel: {
    marginHorizontal: 16,
    borderWidth: 1,
    borderStyle: "dashed",
    borderRadius: 10,
    overflow: "hidden",
  },
  devHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  devHeaderText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
  devBody: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  devLabel: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  scenarioButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 6,
  },
  scenarioButtonLabel: {
    fontSize: 13,
    flex: 1,
    marginRight: 8,
  },
  stepperRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  stepperButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  stepperValueWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  lightDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  stepperValue: {
    fontSize: 22,
    fontWeight: "700",
  },
  overrideTag: {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  readout: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 10,
  },
});
