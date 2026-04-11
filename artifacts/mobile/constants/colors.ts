const colors = {
  light: {
    text: "#1A1A1A",
    tint: "#1565C0",

    background: "#F2F2F7",
    foreground: "#1A1A1A",

    card: "#FFFFFF",
    cardForeground: "#1A1A1A",

    primary: "#1565C0",
    primaryForeground: "#FFFFFF",

    secondary: "#F2F2F7",
    secondaryForeground: "#1A1A1A",

    muted: "#F2F2F7",
    mutedForeground: "#6C6C70",

    accent: "#1565C0",
    accentForeground: "#FFFFFF",

    destructive: "#EF4444",
    destructiveForeground: "#FFFFFF",

    border: "#E5E5EA",
    input: "#E5E5EA",

    navyButton: "#1B3A5C",
    navyButtonText: "#FFFFFF",

    chartBlue: "#1565C0",
    chartGreen: "#43A047",
    chartPink: "#D81B60",

    accentBlue: "#1976D2",
    accentPink: "#C2185B",
    accentGreen: "#43A047",
    accentPurple: "#7B1FA2",
    accentRed: "#C62828",

    statusAmber: "#F57C00",
    statusGreen: "#2E7D32",
    statusRed: "#C62828",

    activeTab: "#1565C0",
    inactiveTab: "#8E8E93",
  },

  radius: 10,

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },

  typography: {
    largeTitle: { fontSize: 28, fontWeight: "700" as const },
    title: { fontSize: 22, fontWeight: "700" as const },
    headline: { fontSize: 17, fontWeight: "600" as const },
    body: { fontSize: 15, fontWeight: "400" as const },
    callout: { fontSize: 14, fontWeight: "400" as const },
    subheadline: { fontSize: 13, fontWeight: "400" as const },
    footnote: { fontSize: 12, fontWeight: "400" as const },
    caption: { fontSize: 11, fontWeight: "400" as const },
  },
};

export default colors;
