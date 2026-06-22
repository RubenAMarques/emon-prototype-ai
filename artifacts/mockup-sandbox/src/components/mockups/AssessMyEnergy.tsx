import { useState } from "react";

const C = {
  bg: "#F2F2F7",
  card: "#FFFFFF",
  fg: "#1A1A1A",
  muted: "#6C6C70",
  primary: "#1565C0",
  border: "#E5E5EA",
  amber: "#F57C00",
  mutedBg: "#F2F2F7",
};

// Bosch brand blue for navigation bar and key accents.
const BOSCH_BLUE = "#005691";

const STATUS_COLORS = {
  green: "#2E7D32",
  yellow: "#F57C00",
  red: "#C62828",
} as const;

type TrafficLight = keyof typeof STATUS_COLORS;

type ScenarioId =
  | "on_track"
  | "slightly_below"
  | "significantly_below"
  | "aux_heavy"
  | "cold_snap"
  | "mild_month";

interface Scenario {
  id: ScenarioId;
  devLabel: string;
  month: string;
  cop: number;
  expectedLow: number;
  expectedHigh: number;
  outdoorTempC: number;
  heatKwh: number;
  auxSharePct: number;
  assessment: string;
}

const STATUS_LABELS: Record<TrafficLight, string> = {
  green: "Your efficiency is on track",
  yellow: "Slightly below expectations",
  red: "Significantly below expectations",
};

const GENERATED_AT_LABEL = "18 Jun 2026, 09:14";
const NEXT_REFRESH_AT_LABEL = "19 Jun 2026, 09:14";

const COP_MIN = 1.5;
const COP_MAX = 5.0;
const COP_STEP = 0.1;

const SCENARIO_ORDER: ScenarioId[] = [
  "on_track",
  "slightly_below",
  "significantly_below",
  "aux_heavy",
  "cold_snap",
  "mild_month",
];

const SCENARIOS: Record<ScenarioId, Scenario> = {
  on_track: {
    id: "on_track",
    devLabel: "🟢 On track",
    month: "March",
    cop: 3.8,
    expectedLow: 3.4,
    expectedHigh: 3.8,
    outdoorTempC: 6,
    heatKwh: 1248,
    auxSharePct: 9,
    assessment:
      "In March your heat pump ran at a COP of 3.8, which is right in line with what's expected for an average outdoor temperature of 6°C. You generated 1,248 kWh of heat from 328 kWh of electricity, and your auxiliary heater contributed just 9% of total demand — a healthy share for this time of year. Compared to February, your efficiency actually improved slightly despite warmer conditions, which is a good sign. Overall, your system had a solid month.",
  },
  slightly_below: {
    id: "slightly_below",
    devLabel: "🟡 Slightly below",
    month: "March",
    cop: 3.2,
    expectedLow: 3.4,
    expectedHigh: 3.8,
    outdoorTempC: 6,
    heatKwh: 998,
    auxSharePct: 18,
    assessment:
      "In March your heat pump ran at a COP of 3.2, which is slightly below what's typically expected for an average outdoor temperature of 6°C — the usual range is 3.4 to 3.8. You generated 998 kWh of heat from 312 kWh of electricity, but your auxiliary heater covered 18% of total demand, which is on the higher side for mild conditions. Worth noting: February had colder temperatures and delivered a COP of 3.5, so the dip this month is worth keeping an eye on. Nothing urgent, but it is a good topic to raise at your next scheduled installer visit.",
  },
  significantly_below: {
    id: "significantly_below",
    devLabel: "🔴 Significantly below",
    month: "March",
    cop: 2.6,
    expectedLow: 3.4,
    expectedHigh: 3.8,
    outdoorTempC: 6,
    heatKwh: 811,
    auxSharePct: 34,
    assessment:
      "In March your heat pump ran at a COP of 2.6, which is notably below the expected range of 3.4 to 3.8 for an average outdoor temperature of 6°C. Your auxiliary heater stepped in to cover 34% of total heating demand — significantly more than usual for these conditions, which tends to increase running costs. February delivered a COP of 3.5 under colder conditions, so the drop this month stands out. We recommend discussing this with your installer at your next visit — they can check whether any adjustments to the system settings would help.",
  },
  aux_heavy: {
    id: "aux_heavy",
    devLabel: "🔴 Aux-heavy",
    month: "March",
    cop: 2.6,
    expectedLow: 3.4,
    expectedHigh: 3.8,
    outdoorTempC: 4,
    heatKwh: 1027,
    auxSharePct: 32,
    assessment:
      "In March your heat pump ran at a COP of 2.6, below the expected range of 3.4 to 3.8 for an average outdoor temperature of 4°C. The standout this month is your auxiliary heater, which covered 32% of total heating demand — well above the 10% or so that's typical for these conditions. Because the backup heater is far less efficient than the heat pump itself, this heavy reliance is what pulled your overall COP down. February delivered a COP of 3.5 with a much smaller aux contribution, so it's worth raising the auxiliary usage with your installer at your next visit.",
  },
  cold_snap: {
    id: "cold_snap",
    devLabel: "🟢 Cold snap (coping)",
    month: "January",
    cop: 2.9,
    expectedLow: 2.8,
    expectedHigh: 3.3,
    outdoorTempC: -2,
    heatKwh: 1218,
    auxSharePct: 15,
    assessment:
      "In January your heat pump ran at a COP of 2.9. While that's lower than you'd see in milder months, it's actually on track for an average outdoor temperature of -2°C, where the expected range is 2.8 to 3.3. You generated 1,218 kWh of heat from 420 kWh of electricity, and your auxiliary heater covered 15% of demand — normal for a cold spell like this. Heat pump efficiency naturally dips in deep cold, so this is a healthy result for the conditions, and you can expect COP to climb again as temperatures rise.",
  },
  mild_month: {
    id: "mild_month",
    devLabel: "🟢 Mild month",
    month: "April",
    cop: 4.0,
    expectedLow: 3.6,
    expectedHigh: 4.1,
    outdoorTempC: 11,
    heatKwh: 720,
    auxSharePct: 2,
    assessment:
      "In April your heat pump ran at a COP of 4.0, right in the expected range of 3.6 to 4.1 for a mild average outdoor temperature of 11°C. You generated 720 kWh of heat from just 180 kWh of electricity, and your auxiliary heater was barely used at 2% of demand. Warmer outdoor conditions let the heat pump work at its most efficient, which is why this is one of your strongest months. Nicely done.",
  },
};

function trafficLightFor(cop: number, expectedLow: number): TrafficLight {
  if (cop >= expectedLow) return "green";
  if (cop >= expectedLow - 0.4) return "yellow";
  return "red";
}

function derivedElectricityKwh(heatKwh: number, cop: number): number {
  return Math.round(heatKwh / cop);
}

function formatRange(s: Scenario): string {
  return `${s.expectedLow.toFixed(1)}–${s.expectedHigh.toFixed(1)}`;
}

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-start justify-center py-8" style={{ background: "#CECECE" }}>
      <div
        style={{
          width: 390,
          borderRadius: 44,
          overflow: "hidden",
          boxShadow: "0 24px 64px rgba(0,0,0,0.35)",
          background: C.bg,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Status bar */}
        <div style={{ background: C.card, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 28px 4px" }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: C.fg, fontFamily: "Inter, sans-serif" }}>9:41</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
              <rect x="0" y="5" width="3" height="7" rx="1" fill={C.fg} />
              <rect x="4.5" y="3" width="3" height="9" rx="1" fill={C.fg} />
              <rect x="9" y="1" width="3" height="11" rx="1" fill={C.fg} />
              <rect x="13.5" y="0" width="3" height="12" rx="1" fill={C.fg} />
            </svg>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M8 3C9.9 3 11.6 3.8 12.8 5L14.2 3.6C12.6 2 10.4 1 8 1C5.6 1 3.4 2 1.8 3.6L3.2 5C4.4 3.8 6.1 3 8 3Z" fill={C.fg} />
              <path d="M8 6C9.1 6 10.1 6.4 10.9 7.2L12.3 5.8C11.1 4.7 9.6 4 8 4C6.4 4 4.9 4.7 3.7 5.8L5.1 7.2C5.9 6.4 6.9 6 8 6Z" fill={C.fg} />
              <circle cx="8" cy="10" r="1.5" fill={C.fg} />
            </svg>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke={C.fg} strokeOpacity="0.35" />
              <rect x="2" y="2" width="16" height="8" rx="2" fill={C.fg} />
              <path d="M23 4C23.8 4.3 24.3 5 24.3 6C24.3 7 23.8 7.7 23 8V4Z" fill={C.fg} fillOpacity="0.4" />
            </svg>
          </div>
        </div>

        {/* Navigation header */}
        <div
          style={{
            background: C.card,
            borderBottom: `1px solid ${C.border}`,
            display: "flex",
            alignItems: "center",
            padding: "10px 16px",
            gap: 6,
          }}
        >
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none" stroke={BOSCH_BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 1 1 8.5 9 16" />
          </svg>
          <span style={{ fontSize: 15, color: BOSCH_BLUE, fontFamily: "Inter, sans-serif" }}>My energy monitoring</span>
          <span style={{ flex: 1, textAlign: "center", fontSize: 17, fontWeight: 600, color: C.fg, fontFamily: "Inter, sans-serif", marginRight: 36 }}>
            Assess my energy
          </span>
        </div>

        {/* Content */}
        <div style={{ overflowY: "auto", maxHeight: 700, background: C.bg }}>
          {children}
        </div>

        {/* Home indicator */}
        <div style={{ background: C.bg, display: "flex", justifyContent: "center", padding: "8px 0 10px" }}>
          <div style={{ width: 120, height: 5, borderRadius: 3, background: "rgba(0,0,0,0.2)" }} />
        </div>
      </div>
    </div>
  );
}

function AssessContent() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("slightly_below");
  const [copOverride, setCopOverride] = useState<number | null>(null);
  const [devOpen, setDevOpen] = useState(false);

  const scenario = SCENARIOS[scenarioId];
  const activeCop = copOverride ?? scenario.cop;
  const light = trafficLightFor(activeCop, scenario.expectedLow);
  const lightColor = STATUS_COLORS[light];
  const electricity = derivedElectricityKwh(scenario.heatKwh, activeCop);

  function selectScenario(id: ScenarioId) {
    setScenarioId(id);
    setCopOverride(null);
  }

  function nudgeCop(delta: number) {
    const next = Math.min(
      COP_MAX,
      Math.max(COP_MIN, Math.round((activeCop + delta) * 10) / 10),
    );
    setCopOverride(next);
  }

  return (
    <div style={{ fontFamily: "Inter, sans-serif", paddingTop: 16, paddingBottom: 24 }}>
      {/* Traffic-light COP indicator card */}
      <div
        style={{
          margin: "0 16px 16px",
          background: C.card,
          borderRadius: 10,
          padding: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            background: lightColor,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12,
          }}
        >
          <span style={{ color: "#fff", fontSize: 28, fontWeight: 700 }}>{activeCop.toFixed(1)}</span>
        </div>
        <p style={{ fontSize: 13, color: C.muted, textAlign: "center", margin: 0 }}>
          Expected {formatRange(scenario)} for {scenario.outdoorTempC}°C avg outdoor temp
        </p>
        <p style={{ fontSize: 15, fontWeight: 700, color: lightColor, textAlign: "center", margin: "6px 0 0" }}>
          {STATUS_LABELS[light]}
        </p>
      </div>

      {/* Simulated LLM assessment card */}
      <div style={{ margin: "0 16px 16px", background: C.card, borderRadius: 10, padding: 20 }}>
        <p style={{ fontSize: 15, fontWeight: 700, color: BOSCH_BLUE, margin: "0 0 10px" }}>
          Your {scenario.month} assessment
        </p>
        <p style={{ fontSize: 16, lineHeight: 1.5, color: C.fg, margin: 0 }}>
          {scenario.assessment}
        </p>
        <p style={{ fontSize: 12, color: C.muted, margin: "10px 0 0" }}>
          Generated on {GENERATED_AT_LABEL}
        </p>
        <p style={{ fontSize: 12, color: C.muted, margin: "10px 0 0" }}>
          Next refresh available on {NEXT_REFRESH_AT_LABEL}
        </p>
      </div>

      {/* Dev panel */}
      <div
        style={{
          margin: "0 16px",
          border: `1px dashed ${C.amber}`,
          borderRadius: 10,
          overflow: "hidden",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <button
          onClick={() => setDevOpen((v) => !v)}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "10px 12px",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontFamily: "Inter, sans-serif",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.amber} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
          </svg>
          <span style={{ fontSize: 12, fontWeight: 700, color: C.amber, textTransform: "uppercase" as const, letterSpacing: 0.3 }}>
            Dev tools (prototype only)
          </span>
          <svg
            style={{ marginLeft: "auto" }}
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.amber} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            {devOpen
              ? <polyline points="18 15 12 9 6 15" />
              : <polyline points="6 9 12 15 18 9" />}
          </svg>
        </button>

        {devOpen && (
          <div style={{ padding: "0 12px 12px" }}>
            <p style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase" as const, color: C.muted, letterSpacing: 0.5, marginBottom: 8, marginTop: 0 }}>
              Assess my energy — scenario
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {SCENARIO_ORDER.map((id) => {
                const active = id === scenarioId;
                return (
                  <button
                    key={id}
                    onClick={() => selectScenario(id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 12px",
                      borderRadius: 8,
                      border: `1px solid ${active ? BOSCH_BLUE : C.border}`,
                      background: active ? C.mutedBg : C.card,
                      color: C.fg,
                      fontSize: 13,
                      fontWeight: 500,
                      cursor: "pointer",
                      fontFamily: "Inter, sans-serif",
                      textAlign: "left" as const,
                    }}
                  >
                    <span>{SCENARIOS[id].devLabel}</span>
                    {active && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={BOSCH_BLUE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>

            <p style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase" as const, color: C.muted, letterSpacing: 0.5, margin: "16px 0 8px" }}>
              COP override (flips the light live)
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button
                onClick={() => nudgeCop(-COP_STEP)}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  border: `1px solid ${C.border}`,
                  background: C.card,
                  color: C.fg,
                  fontSize: 22,
                  lineHeight: 1,
                  cursor: "pointer",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                −
              </button>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: lightColor, display: "inline-block" }} />
                <span style={{ fontSize: 22, fontWeight: 700, color: C.fg }}>{activeCop.toFixed(1)}</span>
                {copOverride !== null && (
                  <span style={{ fontSize: 10, textTransform: "uppercase" as const, letterSpacing: 0.5, color: C.muted }}>override</span>
                )}
              </div>
              <button
                onClick={() => nudgeCop(COP_STEP)}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  border: `1px solid ${C.border}`,
                  background: C.card,
                  color: C.fg,
                  fontSize: 22,
                  lineHeight: 1,
                  cursor: "pointer",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                +
              </button>
            </div>

            <p style={{ fontSize: 12, lineHeight: 1.45, color: C.muted, margin: "10px 0 0" }}>
              {`Electricity ${electricity} kWh (derived) · Heat ${scenario.heatKwh} kWh · Aux ${scenario.auxSharePct}% · Outdoor ${scenario.outdoorTempC}°C`}
            </p>
            <p style={{ fontSize: 12, lineHeight: 1.45, color: C.muted, margin: "10px 0 0" }}>
              {`Expected ${formatRange(scenario)} · ${STATUS_LABELS[light]}`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AssessMyEnergy() {
  return (
    <PhoneFrame>
      <AssessContent />
    </PhoneFrame>
  );
}
