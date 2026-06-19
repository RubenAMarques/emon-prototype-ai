import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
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
  FREEZE_PERIOD_MS,
  MOCK_SYSTEM_PROMPT,
  SCENARIOS,
  formatTimestamp,
  getScenarioById,
} from "@/lib/assessment";

type ScreenState = "loading" | "ready" | "error" | "empty";

interface CachedAssessment {
  text: string;
  scenarioId: string;
  generatedAt: number;
}

const MOCK_CALL_DELAY_MS = 1500;

export default function AssessMyEnergyScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const [state, setState] = useState<ScreenState>("loading");
  const [cached, setCached] = useState<CachedAssessment | null>(null);
  const [currentScenarioId, setCurrentScenarioId] = useState(DEFAULT_SCENARIO_ID);
  const [devOpen, setDevOpen] = useState(false);
  const [promptOpen, setPromptOpen] = useState(false);
  const pendingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    triggerFreshCall(currentScenarioId);
    return () => {
      if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function triggerFreshCall(scenarioId: string) {
    setState("loading");
    if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
    pendingTimeout.current = setTimeout(() => {
      const scenario = getScenarioById(scenarioId);
      setCached({ text: scenario.assessment, scenarioId, generatedAt: Date.now() });
      setState("ready");
    }, MOCK_CALL_DELAY_MS);
  }

  function selectScenario(id: string) {
    setCurrentScenarioId(id);
    triggerFreshCall(id);
  }

  function simulateCached() {
    if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
    if (!cached) {
      const scenario = getScenarioById(currentScenarioId);
      setCached({
        text: scenario.assessment,
        scenarioId: currentScenarioId,
        generatedAt: Date.now() - 2 * 60 * 60 * 1000,
      });
    }
    setState("ready");
  }

  function simulateError() {
    if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
    setState("error");
  }

  function simulateEmpty() {
    if (pendingTimeout.current) clearTimeout(pendingTimeout.current);
    setState("empty");
  }

  const nextAvailableAt = cached
    ? formatTimestamp(cached.generatedAt + FREEZE_PERIOD_MS)
    : null;

  const activePayload = getScenarioById(currentScenarioId).payload;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingTop: 16, paddingBottom: bottomPad + 24 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.introRow}>
        <Text style={[styles.intro, { color: colors.mutedForeground }]}>
          AI-generated assessment based on your monthly energy data.
        </Text>
        <View style={[styles.betaBadge, { backgroundColor: "#F3E5F5" }]}>
          <Text style={[styles.betaText, { color: "#6A1B9A" }]}>beta</Text>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderRadius: colors.radius }]}>
        {state === "loading" && <LoadingBlock colors={colors} />}
        {state === "ready" && cached && (
          <ReadyBlock
            colors={colors}
            text={cached.text}
            generatedAt={cached.generatedAt}
            nextAvailableAt={nextAvailableAt!}
          />
        )}
        {state === "error" && (
          <ErrorBlock colors={colors} onRetry={() => triggerFreshCall(currentScenarioId)} />
        )}
        {state === "empty" && <EmptyBlock colors={colors} />}
      </View>

      <DevPanel
        colors={colors}
        open={devOpen}
        onToggle={() => setDevOpen((v) => !v)}
        promptOpen={promptOpen}
        onPromptToggle={() => setPromptOpen((v) => !v)}
        currentScenarioId={currentScenarioId}
        onSelectScenario={selectScenario}
        onFresh={() => triggerFreshCall(currentScenarioId)}
        onCached={simulateCached}
        onError={simulateError}
        onEmpty={simulateEmpty}
        activePayload={activePayload}
      />
    </ScrollView>
  );
}

// ------------------------------------------------------------------
// State blocks
// ------------------------------------------------------------------

function LoadingBlock({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <View style={styles.centeredBlock}>
      <ActivityIndicator color={colors.primary} />
      <Text style={[styles.loadingText, { color: colors.mutedForeground }]}>
        Generating your assessment...
      </Text>
    </View>
  );
}

function ReadyBlock({
  colors,
  text,
  generatedAt,
  nextAvailableAt,
}: {
  colors: ReturnType<typeof useColors>;
  text: string;
  generatedAt: number;
  nextAvailableAt: string;
}) {
  return (
    <View>
      <Text style={[styles.bodyText, { color: colors.foreground }]}>{text}</Text>

      <Text style={[styles.timestamp, { color: colors.mutedForeground }]}>
        Generated {formatTimestamp(generatedAt)}
      </Text>

      <View style={[styles.nextPill, { backgroundColor: colors.muted, borderColor: colors.border }]}>
        <Ionicons name="time-outline" size={13} color={colors.mutedForeground} style={{ marginRight: 6 }} />
        <Text style={[styles.nextPillText, { color: colors.mutedForeground }]}>
          Your next assessment will be available on {nextAvailableAt}
        </Text>
      </View>
    </View>
  );
}

function ErrorBlock({
  colors,
  onRetry,
}: {
  colors: ReturnType<typeof useColors>;
  onRetry: () => void;
}) {
  return (
    <View style={styles.centeredBlock}>
      <Ionicons name="alert-circle-outline" size={32} color={colors.mutedForeground} />
      <Text style={[styles.stateTitle, { color: colors.foreground }]}>
        Assessment is temporarily unavailable
      </Text>
      <Text style={[styles.stateBody, { color: colors.mutedForeground }]}>
        Please try again later.
      </Text>
      <Pressable
        onPress={onRetry}
        style={({ pressed }) => [
          styles.retryButton,
          { backgroundColor: colors.primary, borderRadius: colors.radius },
          pressed && { opacity: 0.85 },
        ]}
      >
        <Text style={styles.retryText}>Retry</Text>
      </Pressable>
    </View>
  );
}

function EmptyBlock({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <View style={styles.centeredBlock}>
      <MaterialCommunityIcons name="clock-outline" size={32} color={colors.mutedForeground} />
      <Text style={[styles.stateTitle, { color: colors.foreground }]}>
        Not enough data yet
      </Text>
      <Text style={[styles.stateBody, { color: colors.mutedForeground }]}>
        Check back once your system has a full month of history to generate your assessment.
      </Text>
    </View>
  );
}

// ------------------------------------------------------------------
// Dev panel
// ------------------------------------------------------------------

interface DevPanelProps {
  colors: ReturnType<typeof useColors>;
  open: boolean;
  onToggle: () => void;
  promptOpen: boolean;
  onPromptToggle: () => void;
  currentScenarioId: string;
  onSelectScenario: (id: string) => void;
  onFresh: () => void;
  onCached: () => void;
  onError: () => void;
  onEmpty: () => void;
  activePayload: object;
}

function DevPanel({
  colors,
  open,
  onToggle,
  promptOpen,
  onPromptToggle,
  currentScenarioId,
  onSelectScenario,
  onFresh,
  onCached,
  onError,
  onEmpty,
  activePayload,
}: DevPanelProps) {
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
            Scenario
          </Text>
          <View style={styles.devButtonRow}>
            {SCENARIOS.map((s) => {
              const active = s.id === currentScenarioId;
              return (
                <Pressable
                  key={s.id}
                  onPress={() => onSelectScenario(s.id)}
                  style={({ pressed }) => [
                    styles.devButton,
                    active
                      ? { backgroundColor: colors.primary, borderColor: colors.primary }
                      : { borderColor: colors.border, backgroundColor: colors.card },
                    pressed && { opacity: 0.7 },
                  ]}
                >
                  <Text
                    style={[
                      styles.devButtonText,
                      { color: active ? "#FFFFFF" : colors.foreground },
                    ]}
                  >
                    {s.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.devLabel, { color: colors.mutedForeground, marginTop: 14 }]}>
            Simulate state
          </Text>
          <View style={styles.devButtonRow}>
            <DevButton label="Fresh call" onPress={onFresh} colors={colors} />
            <DevButton label="Cached" onPress={onCached} colors={colors} />
            <DevButton label="Error" onPress={onError} colors={colors} />
            <DevButton label="New user" onPress={onEmpty} colors={colors} />
          </View>

          <Pressable
            onPress={onPromptToggle}
            style={[styles.promptToggle, { borderTopColor: colors.border }]}
          >
            <Text style={[styles.devLabel, { color: colors.mutedForeground, marginBottom: 0 }]}>
              View LLM prompt (mock)
            </Text>
            <Ionicons
              name={promptOpen ? "chevron-up" : "chevron-down"}
              size={14}
              color={colors.mutedForeground}
            />
          </Pressable>

          {promptOpen && (
            <View style={[styles.promptBox, { backgroundColor: colors.muted }]}>
              <Text style={[styles.promptLabel, { color: colors.foreground }]}>System prompt</Text>
              <Text style={[styles.promptText, { color: colors.mutedForeground }]}>
                {MOCK_SYSTEM_PROMPT}
              </Text>
              <Text style={[styles.promptLabel, { color: colors.foreground, marginTop: 12 }]}>
                User payload
              </Text>
              <Text style={[styles.promptText, { color: colors.mutedForeground }]}>
                {JSON.stringify(activePayload, null, 2)}
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

function DevButton({
  label,
  onPress,
  colors,
}: {
  label: string;
  onPress: () => void;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.devButton,
        { borderColor: colors.border, backgroundColor: colors.card },
        pressed && { opacity: 0.7 },
      ]}
    >
      <Text style={[styles.devButtonText, { color: colors.foreground }]}>{label}</Text>
    </Pressable>
  );
}

// ------------------------------------------------------------------
// Styles
// ------------------------------------------------------------------

const styles = StyleSheet.create({
  introRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  intro: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  betaBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  betaText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "lowercase",
  },
  card: {
    marginHorizontal: 16,
    padding: 20,
    marginBottom: 16,
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 22,
  },
  timestamp: {
    fontSize: 12,
    marginTop: 14,
  },
  nextPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    marginTop: 10,
    alignSelf: "flex-start",
  },
  nextPillText: {
    fontSize: 12,
  },
  centeredBlock: {
    alignItems: "center",
    paddingVertical: 18,
    gap: 6,
  },
  loadingText: {
    fontSize: 13,
    marginTop: 10,
  },
  stateTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 8,
    textAlign: "center",
  },
  stateBody: {
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
    maxWidth: 280,
  },
  retryButton: {
    marginTop: 14,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  retryText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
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
  devButtonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  devButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  devButtonText: {
    fontSize: 12,
    fontWeight: "500",
  },
  promptToggle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  promptBox: {
    marginTop: 8,
    padding: 10,
    borderRadius: 8,
  },
  promptLabel: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  promptText: {
    fontFamily: Platform.select({ ios: "Courier", default: "monospace" }),
    fontSize: 11,
    lineHeight: 15,
  },
});
