/**
 * Prototype-only constants and mock data for the "Assess my energy" feature.
 *
 * In the real app the assessment is produced by an on-demand LLM call; this
 * file stands in for that call. Each scenario is a complete, realistic
 * combination of the underlying variables (COP, outdoor temp, aux-heater
 * share, electricity, heat) plus a hand-written paragraph that matches those
 * numbers — the kind of output the LLM would produce. The dev menu switches
 * between scenarios, and a COP override lets the presenter flip the traffic
 * light live (which re-derives electricity = heat / COP).
 */

export type TrafficLight = "green" | "yellow" | "red";

export type ScenarioId =
  | "on_track"
  | "slightly_below"
  | "significantly_below"
  | "aux_heavy"
  | "cold_snap"
  | "mild_month";

export interface Scenario {
  id: ScenarioId;
  devLabel: string;
  month: string;
  cop: number;
  expectedLow: number;
  expectedHigh: number;
  outdoorTempC: number;
  heatKwh: number;
  auxSharePct: number;
  prevMonthCop: number;
  prevMonthTempC: number;
  assessment: string;
}

// Static demo strings (not computed) per PRD for this iteration.
export const GENERATED_AT_LABEL = "18 Jun 2026, 09:14";
export const NEXT_REFRESH_AT_LABEL = "19 Jun 2026, 09:14";

export const DEFAULT_SCENARIO_ID: ScenarioId = "slightly_below";

export const SCENARIO_ORDER: ScenarioId[] = [
  "on_track",
  "slightly_below",
  "significantly_below",
  "aux_heavy",
  "cold_snap",
  "mild_month",
];

export const SCENARIOS: Record<ScenarioId, Scenario> = {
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
    prevMonthCop: 3.5,
    prevMonthTempC: 2,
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
    prevMonthCop: 3.5,
    prevMonthTempC: 2,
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
    prevMonthCop: 3.5,
    prevMonthTempC: 2,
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
    prevMonthCop: 3.5,
    prevMonthTempC: 2,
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
    prevMonthCop: 3.1,
    prevMonthTempC: 2,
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
    prevMonthCop: 3.4,
    prevMonthTempC: 6,
    assessment:
      "In April your heat pump ran at a COP of 4.0, right in the expected range of 3.6 to 4.1 for a mild average outdoor temperature of 11°C. You generated 720 kWh of heat from just 180 kWh of electricity, and your auxiliary heater was barely used at 2% of demand. Warmer outdoor conditions let the heat pump work at its most efficient, which is why this is one of your strongest months. Nicely done.",
  },
};

// Status label shown under the traffic-light circle, per state.
export const STATUS_LABELS: Record<TrafficLight, string> = {
  green: "Your efficiency is on track",
  yellow: "Slightly below expectations",
  red: "Significantly below expectations",
};

/**
 * Traffic-light state from a COP and the scenario's expected range.
 * - green:  at or above the bottom of the expected range
 * - yellow: up to 0.4 below the range (slightly below)
 * - red:    more than 0.4 below the range (significantly below)
 */
export function trafficLightFor(cop: number, expectedLow: number): TrafficLight {
  if (cop >= expectedLow) return "green";
  if (cop >= expectedLow - 0.4) return "yellow";
  return "red";
}

// Electricity is derived: COP = heat / electricity  =>  electricity = heat / COP.
export function derivedElectricityKwh(heatKwh: number, cop: number): number {
  return Math.round(heatKwh / cop);
}

export function formatRange(scenario: Scenario): string {
  return `${scenario.expectedLow.toFixed(1)}–${scenario.expectedHigh.toFixed(1)}`;
}
