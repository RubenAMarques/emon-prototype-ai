import { useState, useEffect, useRef } from "react";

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

const SCENARIOS = [
  {
    id: "solid",
    label: "Solid performance",
    assessment:
      "In March you used 285 kWh of electricity and generated roughly 1,100 kWh of heat, giving you a COP of 3.9. This is a strong result for your system type and the outdoor conditions you experienced this month (average 7°C). Your auxiliary heater stayed under 3% of total output, indicating the heat pump alone handled your heating demand efficiently.",
  },
  {
    id: "cold_month",
    label: "Cold month",
    assessment:
      "January brought outdoor temperatures averaging -2°C, and your system adapted accordingly. You consumed 420 kWh of electricity to deliver 1,180 kWh of heat, for a COP of 2.8. Your auxiliary heater picked up about 18% of the load, which is normal for these conditions. Expect COP to recover as outdoor temperatures rise in the coming weeks.",
  },
  {
    id: "aux_heavy",
    label: "Aux-heavy",
    assessment:
      "In February your system used 395 kWh of electricity to deliver 1,020 kWh of heat, for a COP of 2.6. Your auxiliary heater contributed about 32% of the heat output this month, which is on the higher side given outdoor temperatures averaged 4°C. Worth keeping an eye on this ratio over the next few months.",
  },
  {
    id: "mild",
    label: "Mild month",
    assessment:
      "April brought milder outdoor temperatures averaging 11°C, and your system took full advantage. You used just 180 kWh of electricity to generate 720 kWh of heat, giving you a COP of 4.0. Your auxiliary heater stayed essentially unused this month.",
  },
];

type State = "loading" | "ready" | "error" | "empty";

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
            gap: 8,
          }}
        >
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none" stroke={C.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 1 1 8.5 9 16" />
          </svg>
          <span style={{ fontSize: 13, color: C.primary, fontFamily: "Inter, sans-serif" }}>Back</span>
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
  const [state, setState] = useState<State>("loading");
  const [scenarioId, setScenarioId] = useState("solid");
  const [generatedAt, setGeneratedAt] = useState<number | null>(null);
  const [devOpen, setDevOpen] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  function triggerCall(id: string) {
    setState("loading");
    setGeneratedAt(null);
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => {
      setGeneratedAt(Date.now());
      setState("ready");
    }, 1200);
  }

  useEffect(() => {
    triggerCall(scenarioId);
    return () => { if (timeout.current) clearTimeout(timeout.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function selectScenario(id: string) {
    setScenarioId(id);
    triggerCall(id);
  }

  const scenario = SCENARIOS.find((s) => s.id === scenarioId)!;
  const nextAt = generatedAt ? formatTs(generatedAt + 24 * 60 * 60 * 1000) : null;

  return (
    <div style={{ fontFamily: "Inter, sans-serif", paddingTop: 16, paddingBottom: 24 }}>
      {/* Intro row */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 16px 12px" }}>
        <p style={{ flex: 1, fontSize: 13, color: C.muted, lineHeight: 1.45, margin: 0 }}>
          AI-generated assessment based on your monthly energy data.
        </p>
        <span style={{ background: "#F3E5F5", borderRadius: 10, padding: "2px 8px", fontSize: 10, fontWeight: 700, color: "#6A1B9A", letterSpacing: 0.5 }}>
          beta
        </span>
      </div>

      {/* Content card */}
      <div style={{ margin: "0 16px 16px", background: C.card, borderRadius: 10, padding: 20 }}>
        {state === "loading" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "18px 0", gap: 12 }}>
            <Spinner />
            <span style={{ fontSize: 13, color: C.muted }}>Generating your assessment...</span>
          </div>
        )}

        {state === "ready" && (
          <div>
            <p style={{ fontSize: 15, lineHeight: 1.55, color: C.fg, margin: "0 0 14px" }}>
              {scenario.assessment}
            </p>
            <p style={{ fontSize: 12, color: C.muted, margin: "0 0 10px" }}>
              Generated {generatedAt ? formatTs(generatedAt) : ""}
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: C.mutedBg,
                border: `1px solid ${C.border}`,
                borderRadius: 20,
                padding: "8px 12px",
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span style={{ fontSize: 12, color: C.muted }}>Your next assessment will be available on {nextAt}</span>
            </div>
          </div>
        )}

        {state === "error" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "18px 0", gap: 8 }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span style={{ fontSize: 16, fontWeight: 700, color: C.fg, textAlign: "center" }}>Assessment is temporarily unavailable</span>
            <span style={{ fontSize: 13, color: C.muted, textAlign: "center" }}>Please try again later.</span>
            <button
              onClick={() => triggerCall(scenarioId)}
              style={{ marginTop: 14, padding: "10px 20px", background: C.primary, border: "none", borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif" }}
            >
              Retry
            </button>
          </div>
        )}

        {state === "empty" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "18px 0", gap: 8 }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span style={{ fontSize: 16, fontWeight: 700, color: C.fg, textAlign: "center" }}>Not enough data yet</span>
            <span style={{ fontSize: 13, color: C.muted, textAlign: "center", maxWidth: 280 }}>
              Check back once your system has a full month of history to generate your assessment.
            </span>
          </div>
        )}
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
              Scenario
            </p>
            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 6, marginBottom: 14 }}>
              {SCENARIOS.map((s) => {
                const active = s.id === scenarioId;
                return (
                  <button
                    key={s.id}
                    onClick={() => selectScenario(s.id)}
                    style={{
                      padding: "6px 10px",
                      borderRadius: 16,
                      border: `1px solid ${active ? C.primary : C.border}`,
                      background: active ? C.primary : C.card,
                      color: active ? "#fff" : C.fg,
                      fontSize: 12,
                      fontWeight: 500,
                      cursor: "pointer",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>

            <p style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase" as const, color: C.muted, letterSpacing: 0.5, marginBottom: 8, marginTop: 0 }}>
              Simulate state
            </p>
            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 6 }}>
              {[
                { label: "Fresh call", action: () => triggerCall(scenarioId) },
                { label: "Cached", action: () => { setState("ready"); setGeneratedAt(Date.now() - 2 * 60 * 60 * 1000); } },
                { label: "Error", action: () => setState("error") },
                { label: "New user", action: () => setState("empty") },
              ].map(({ label, action }) => (
                <button
                  key={label}
                  onClick={action}
                  style={{
                    padding: "6px 10px",
                    borderRadius: 16,
                    border: `1px solid ${C.border}`,
                    background: C.card,
                    color: C.fg,
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: "pointer",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <div
      className="animate-spin"
      style={{
        width: 32,
        height: 32,
        border: `3px solid ${C.border}`,
        borderTopColor: C.primary,
        borderRadius: "50%",
      }}
    />
  );
}

function formatTs(ms: number): string {
  const d = new Date(ms);
  const day = d.getDate();
  const month = d.toLocaleString("en-GB", { month: "long" });
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${day} ${month}, ${hh}:${mm}`;
}

export default function AssessMyEnergy() {
  return (
    <PhoneFrame>
      <AssessContent />
    </PhoneFrame>
  );
}
