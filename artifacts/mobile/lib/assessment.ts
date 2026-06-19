/**
 * Prototype-only constants and mock data for the "Assess my energy" feature.
 *
 * In the real app the assessment is produced by an on-demand LLM call; this
 * file stands in for that call so the UI can be iterated without a provider.
 */

export const FREEZE_PERIOD_MS = 24 * 60 * 60 * 1000;

export interface ScenarioPayload {
  month: string;
  consumed_kwh: number;
  generated_kwh: number;
  monthly_cop: number;
  avg_outdoor_temp_c: number;
  aux_heater_share_pct: number;
  previous_month_cop: number;
  previous_month_avg_outdoor_temp_c: number;
  locale: string;
  system_type: string;
}

export interface Scenario {
  id: string;
  label: string;
  payload: ScenarioPayload;
  assessment: string;
}

export const SCENARIOS: Scenario[] = [
  {
    id: "solid",
    label: "Solid performance",
    payload: {
      month: "March 2026",
      consumed_kwh: 285,
      generated_kwh: 1100,
      monthly_cop: 3.9,
      avg_outdoor_temp_c: 7,
      aux_heater_share_pct: 3,
      previous_month_cop: 3.6,
      previous_month_avg_outdoor_temp_c: 4,
      locale: "en",
      system_type: "HP",
    },
    assessment:
      "In March you used 285 kWh of electricity and generated roughly 1,100 kWh of heat, giving you a COP of 3.9. This is a strong result for your system type and the outdoor conditions you experienced this month (average 7°C). Your auxiliary heater stayed under 3% of total output, indicating the heat pump alone handled your heating demand efficiently.",
  },
  {
    id: "cold_month",
    label: "Cold month",
    payload: {
      month: "January 2026",
      consumed_kwh: 420,
      generated_kwh: 1180,
      monthly_cop: 2.8,
      avg_outdoor_temp_c: -2,
      aux_heater_share_pct: 18,
      previous_month_cop: 3.1,
      previous_month_avg_outdoor_temp_c: 2,
      locale: "en",
      system_type: "HP",
    },
    assessment:
      "January brought outdoor temperatures averaging -2°C, and your system adapted accordingly. You consumed 420 kWh of electricity to deliver 1,180 kWh of heat, for a COP of 2.8. Your auxiliary heater picked up about 18% of the load, which is normal for these conditions. Expect COP to recover as outdoor temperatures rise in the coming weeks.",
  },
  {
    id: "aux_heavy",
    label: "Aux-heavy",
    payload: {
      month: "February 2026",
      consumed_kwh: 395,
      generated_kwh: 1020,
      monthly_cop: 2.6,
      avg_outdoor_temp_c: 4,
      aux_heater_share_pct: 32,
      previous_month_cop: 3.2,
      previous_month_avg_outdoor_temp_c: 5,
      locale: "en",
      system_type: "HP",
    },
    assessment:
      "In February your system used 395 kWh of electricity to deliver 1,020 kWh of heat, for a COP of 2.6. Your auxiliary heater contributed about 32% of the heat output this month, which is on the higher side given outdoor temperatures averaged 4°C. This can happen when the heat pump does not have enough thermal capacity for demand peaks, or when the heating curve is set conservatively. Worth keeping an eye on this ratio over the next few months.",
  },
  {
    id: "mild",
    label: "Mild month",
    payload: {
      month: "April 2026",
      consumed_kwh: 180,
      generated_kwh: 720,
      monthly_cop: 4.0,
      avg_outdoor_temp_c: 11,
      aux_heater_share_pct: 1,
      previous_month_cop: 3.4,
      previous_month_avg_outdoor_temp_c: 6,
      locale: "en",
      system_type: "HP",
    },
    assessment:
      "April brought milder outdoor temperatures averaging 11°C, and your system took full advantage. You used just 180 kWh of electricity to generate 720 kWh of heat, giving you a COP of 4.0. Your auxiliary heater stayed essentially unused this month. Lower heating demand and warmer conditions together explain the strong efficiency reading.",
  },
];

export const DEFAULT_SCENARIO_ID = "solid";

export function getScenarioById(id: string): Scenario {
  return SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0]!;
}

export const MOCK_SYSTEM_PROMPT = `You are a heat pump energy assessment assistant for a Bosch Home Comfort Group app. Produce a plain-language paragraph (3 to 5 sentences) assessing the user's monthly heat pump performance based on the data provided.

Heat pump domain context:
- Expected COP ranges: 3.5+ is very good for outdoor temps above 5°C; 3.0 to 3.5 is typical for 0 to 5°C; 2.5 to 3.0 is acceptable for -5 to 0°C.
- Auxiliary heater share: under 10% is ideal, 10 to 20% is normal in cold weather, above 25% may indicate system sizing or configuration issues.
- Seasonality: winter COP is naturally lower due to colder outdoor temps.
- Phrasing rules: neutral, informative, never name specific faults or components, never recommend paid services, never imply "off" is efficient.
- Output: a single paragraph, 3 to 5 sentences, in the user's language.`;

export function formatTimestamp(ms: number): string {
  const d = new Date(ms);
  const day = d.getDate();
  const month = d.toLocaleString("en-GB", { month: "long" });
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${day} ${month}, ${hh}:${mm}`;
}
