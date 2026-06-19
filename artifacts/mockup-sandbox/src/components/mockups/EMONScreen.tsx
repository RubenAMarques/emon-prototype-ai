import { useState } from "react";

// Design tokens from artifacts/mobile/constants/colors.ts
const C = {
  bg: "#F2F2F7",
  card: "#FFFFFF",
  fg: "#1A1A1A",
  muted: "#6C6C70",
  primary: "#1565C0",
  border: "#E5E5EA",
  navy: "#1B3A5C",
  chartBlue: "#1565C0",
  chartGreen: "#43A047",
  chartPink: "#D81B60",
  accentBlue: "#1976D2",
  accentPink: "#C2185B",
  accentGreen: "#43A047",
  amber: "#F57C00",
};

const PERIODS = ["Today", "Month", "Year", "All"];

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
        <div
          style={{
            background: C.card,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 28px 4px",
          }}
        >
          <span style={{ fontSize: 15, fontWeight: 700, color: C.fg, fontFamily: "Inter, sans-serif" }}>
            9:41
          </span>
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

        {/* Scrollable content */}
        <div style={{ overflowY: "auto", maxHeight: 780, background: C.bg, flex: 1 }}>
          <EMONContent />
        </div>

        {/* Home indicator */}
        <div style={{ background: C.bg, display: "flex", justifyContent: "center", padding: "8px 0 10px" }}>
          <div style={{ width: 120, height: 5, borderRadius: 3, background: "rgba(0,0,0,0.2)" }} />
        </div>
      </div>
    </div>
  );
}

function EMONContent() {
  const [activePeriod, setActivePeriod] = useState("All");
  const isAssessEnabled = activePeriod === "Month";

  const chartBlueW = (1502.2 / 5250) * 100;
  const chartGreenW = (3605.3 / 5250) * 100;
  const chartPinkW = (5107.5 / 5250) * 100;

  return (
    <div style={{ fontFamily: "Inter, sans-serif", color: C.fg, paddingBottom: 20 }}>
      {/* Header card */}
      <div
        style={{
          margin: "12px 16px 8px",
          padding: "14px",
          background: C.card,
          borderRadius: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 38,
              height: 38,
              background: C.primary,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>Energy Monitoring</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 1 }}>Heat Pump (Connect-Key)</div>
          </div>
        </div>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </div>

      {/* Period tabs */}
      <div
        style={{
          margin: "0 16px 8px",
          background: C.card,
          borderRadius: 10,
          display: "flex",
          paddingLeft: 4,
          paddingRight: 4,
        }}
      >
        {PERIODS.map((p) => (
          <button
            key={p}
            onClick={() => setActivePeriod(p)}
            style={{
              flex: 1,
              padding: "12px 0",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: activePeriod === p ? 600 : 400,
              color: activePeriod === p ? C.primary : C.muted,
              position: "relative",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {p}
            {activePeriod === p && (
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 8,
                  right: 8,
                  height: 2,
                  background: C.primary,
                  borderRadius: 1,
                }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Chart card */}
      <div style={{ margin: "0 16px 8px", background: C.card, borderRadius: 10, overflow: "hidden" }}>
        <div style={{ textAlign: "center", fontSize: 12, color: C.muted, paddingTop: 12, paddingBottom: 8 }}>
          Lifetime values of your system
        </div>
        <div style={{ padding: "0 16px 12px" }}>
          <div style={{ position: "relative" }}>
            {/* Grid lines */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 20,
                  width: 1,
                  background: C.border,
                  left: `${(i / 7) * 100}%`,
                }}
              />
            ))}

            {/* Blue + Green bar */}
            <div style={{ display: "flex", height: 32, marginBottom: 6, zIndex: 1, position: "relative", width: `${chartBlueW + chartGreenW}%` }}>
              <div
                style={{
                  flex: 1502.2,
                  background: C.chartBlue,
                  borderRadius: "3px 0 0 3px",
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 6,
                }}
              >
                <span style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>1502,2</span>
              </div>
              <div
                style={{
                  flex: 3605.3,
                  background: C.chartGreen,
                  borderRadius: "0 3px 3px 0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  paddingRight: 6,
                }}
              >
                <span style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>3605,3</span>
              </div>
            </div>

            {/* Pink bar */}
            <div
              style={{
                height: 32,
                marginBottom: 6,
                background: C.chartPink,
                borderRadius: 3,
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 6,
                position: "relative",
                zIndex: 1,
                width: `${chartPinkW}%`,
              }}
            >
              <span style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>5107,5</span>
            </div>
          </div>

          {/* X axis */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            {[0, 750, 1500, 2250, 3000, 3750, 4500, 5250].map((v, i) => (
              <span key={v} style={{ fontSize: 10, color: C.muted }}>
                {i === 7 ? `${v} kWh` : v}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Efficiency */}
      <div
        style={{
          margin: "0 16px 8px",
          padding: 14,
          background: C.card,
          borderRadius: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <div style={{ fontSize: 14, marginBottom: 2 }}>Efficiency</div>
          <div style={{ fontSize: 14 }}>
            <span style={{ fontWeight: 700 }}>3.4</span>
            {" (overall)"}
          </div>
        </div>
        <ChevronRight />
      </div>

      {/* Consumed Electricity */}
      <div
        style={{
          margin: "0 16px 8px",
          background: C.card,
          borderRadius: 10,
          display: "flex",
          overflow: "hidden",
        }}
      >
        <div style={{ width: 4, background: C.accentBlue }} />
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", padding: 14 }}>
          <div>
            <div style={{ fontSize: 14, marginBottom: 2 }}>Consumed Electricity</div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>1502,2 kWh</div>
          </div>
          <ChevronRight />
        </div>
      </div>

      {/* Generated Heat/Cool */}
      <div
        style={{
          margin: "0 16px 0",
          background: C.card,
          borderRadius: 10,
          display: "flex",
          overflow: "hidden",
        }}
      >
        <div style={{ width: 4, background: C.accentPink }} />
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", padding: 14 }}>
          <div>
            <div style={{ fontSize: 14, marginBottom: 2 }}>Generated Heat/Cool</div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>5107,5 kWh</div>
          </div>
          <ChevronRight />
        </div>
      </div>

      {/* L-connector */}
      <div
        style={{
          marginLeft: 18,
          width: 16,
          height: 12,
          borderLeft: `1px solid ${C.border}`,
          borderBottom: `1px solid ${C.border}`,
          borderBottomLeftRadius: 3,
        }}
      />

      {/* Green info box */}
      <div
        style={{
          margin: "0 16px 8px 32px",
          background: C.card,
          borderRadius: 10,
          display: "flex",
          overflow: "hidden",
        }}
      >
        <div style={{ width: 4, background: C.accentGreen }} />
        <div style={{ display: "flex", alignItems: "flex-start", padding: "12px 12px 12px 8px", gap: 8 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.accentGreen} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
            <polyline points="1 4 1 10 7 10" />
            <polyline points="23 20 23 14 17 14" />
            <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
          </svg>
          <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.4, margin: 0 }}>
            <span style={{ fontWeight: 700, color: C.fg }}>71%</span>
            {" (3605,3 kWh) is energy extracted from the outdoor environment."}
          </p>
        </div>
      </div>

      {/* Advanced View */}
      <button
        style={{
          margin: "0 16px 16px",
          padding: "14px 0",
          width: "calc(100% - 32px)",
          background: C.navy,
          border: "none",
          borderRadius: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          cursor: "pointer",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
        <span style={{ color: "#fff", fontSize: 15, fontWeight: 600 }}>Advanced View</span>
      </button>

      {/* Section title */}
      <div style={{ fontSize: 17, fontWeight: 700, margin: "0 16px 8px" }}>My energy monitoring</div>

      {/* List */}
      <div style={{ margin: "0 16px 8px", background: C.card, borderRadius: 10, overflow: "hidden" }}>
        <ListRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.fg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          }
          label="Download data"
        />
        <Divider />
        <ListRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.fg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          }
          label="Get onboard!"
        />
        <Divider />
        <ListRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={isAssessEnabled ? C.fg : C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: isAssessEnabled ? 1 : 0.45 }}>
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          }
          label="Assess my energy"
          disabled={!isAssessEnabled}
          badge
        />
        <Divider />
        <ListRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.fg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          }
          label="About energy values"
          noChevron
        />
      </div>

      {/* Disclaimer */}
      <p style={{ fontSize: 12, color: C.muted, margin: "8px 16px 12px", lineHeight: 1.5 }}>
        The energy values displayed are estimates specific to your heating system and apply to the period
        connected to our app. These values should not be used for billing purposes.
      </p>
    </div>
  );
}

function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function ListRow({
  icon,
  label,
  disabled,
  badge,
  noChevron,
}: {
  icon: React.ReactNode;
  label: string;
  disabled?: boolean;
  badge?: boolean;
  noChevron?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "13px 14px",
        opacity: disabled ? 0.45 : 1,
      }}
    >
      <span style={{ marginRight: 10, display: "flex", alignItems: "center" }}>{icon}</span>
      <span style={{ flex: 1, fontSize: 14, color: disabled ? C.muted : C.fg }}>{label}</span>
      {badge && (
        <span
          style={{
            background: "#EDE7F6",
            borderRadius: 4,
            padding: "2px 6px",
            fontSize: 11,
            fontWeight: 600,
            color: "#7B1FA2",
            letterSpacing: 0.3,
            marginRight: 6,
          }}
        >
          beta
        </span>
      )}
      {!noChevron && <ChevronRight />}
    </div>
  );
}

function Divider() {
  return <div style={{ height: 1, background: C.border, marginLeft: 42 }} />;
}

export default function EMONScreen() {
  return <PhoneFrame><EMONContent /></PhoneFrame>;
}
