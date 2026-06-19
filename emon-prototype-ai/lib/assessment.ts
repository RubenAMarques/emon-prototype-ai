/**
 * Prototype-only constants and mock data for the "Assess my energy" feature.
 *
 * In the real app the assessment is produced by an on-demand LLM call; this
 * file stands in for that call so the UI can be iterated without a provider.
 */

// Freeze period (client-side cache). 24h is the PRD-confirmed value (April 2026).
export const FREEZE_PERIOD_MS = 24 * 60 * 60 * 1000;

export type PeriodContext = "last_completed_month" | "current_month_in_progress";

// Mock LLM responses per PRD period rule:
// - Days 1–6 of a new month: show "last completed month" assessment.
// - Day 7 onwards: show "current month in progress" assessment.
export const MOCK_ASSESSMENTS_LAST_COMPLETED: string[] = [
  "In March you used 312 kWh of electricity and generated about 1,050 kWh of heat, which gives you a COP of 3.4. That is consistent with typical performance at your average outdoor temperature of 6°C this month, and slightly better than February when outdoor conditions were colder. Your heat pump handled almost all of the heating demand, with your auxiliary heater contributing less than 5%, a good indicator that your system is sized appropriately for your home.",
  "This month your system consumed 298 kWh of electricity to deliver 980 kWh of heat, for a COP of 3.3. Outdoor temperatures averaged 5°C, which is on the colder side of what your heat pump handles efficiently. Your auxiliary heater contributed about 12% of the total heat output, a bit higher than last month but expected for the colder second half of March.",
  "In March you used 285 kWh of electricity and generated roughly 1,100 kWh of heat, giving you a COP of 3.9. This is a strong result for your system type and the outdoor conditions you experienced this month (average 7°C). Your auxiliary heater stayed under 3% of total output, indicating the heat pump alone handled your heating demand efficiently.",
];

export const MOCK_ASSESSMENTS_IN_PROGRESS: string[] = [
  "So far in April (12 days) you have used 98 kWh of electricity and generated about 330 kWh of heat, tracking a COP of 3.4. That is in line with your March performance at similar outdoor conditions. The month is still in progress and your assessment will refine as more days of data come in.",
  "In the first 15 days of April your system consumed 118 kWh of electricity to deliver 402 kWh of heat, for an in-progress COP of 3.4. Outdoor temperatures averaged 9°C, milder than March, and your auxiliary heater contributed under 2% of total output. On current trends you are on track for a stronger month than March.",
  "Your April assessment so far (10 days in) shows 86 kWh consumed and 305 kWh generated, with an in-progress COP of 3.5. Auxiliary heater share is minimal at 2%, and outdoor conditions have been mild at 10°C on average. These early numbers look consistent with typical heat pump performance at this time of year; the assessment will update as the month continues.",
];

// Representative system prompt and payload. Shown read-only in the dev panel
// so stakeholders can see what the real LLM call would look like.
export const MOCK_SYSTEM_PROMPT = `You are a heat pump energy assessment assistant for a Bosch Home Comfort Group app. Produce a plain-language paragraph (3 to 5 sentences) assessing the user's monthly heat pump performance based on the data provided.

Period context rules:
- When period_context is "last_completed_month", frame the copy as a recap of the completed month (e.g. "In March you used...").
- When period_context is "current_month_in_progress", frame the copy explicitly as "so far in [month] ([days_elapsed] days)" and note the assessment will refine as more days of data arrive.

Heat pump domain context:
- Expected COP ranges: 3.5+ is very good for outdoor temps above 5°C; 3.0 to 3.5 is typical for 0 to 5°C; 2.5 to 3.0 is acceptable for -5 to 0°C.
- Auxiliary heater share: under 10% is ideal, 10 to 20% is normal in cold weather, above 25% may indicate system sizing or configuration issues.
- Seasonality: winter COP is naturally lower due to colder outdoor temps.
- Phrasing rules: neutral, informative, never name specific faults or components, never recommend paid services, never imply "off" is efficient.
- Output: a single paragraph, 3 to 5 sentences, in the user's language.`;

export const MOCK_USER_PAYLOAD_LAST_COMPLETED = {
  month: "March 2026",
  consumed_kwh: 312,
  generated_kwh: 1050,
  monthly_cop: 3.4,
  avg_outdoor_temp_c: 6,
  aux_heater_share_pct: 4,
  previous_month_cop: 3.2,
  previous_month_avg_outdoor_temp_c: 3,
  locale: "en",
  system_type: "HP",
  period_context: "last_completed_month" as PeriodContext,
  days_elapsed: 31,
};

export const MOCK_USER_PAYLOAD_IN_PROGRESS = {
  month: "April 2026",
  consumed_kwh: 98,
  generated_kwh: 330,
  monthly_cop: 3.4,
  avg_outdoor_temp_c: 9,
  aux_heater_share_pct: 2,
  previous_month_cop: 3.4,
  previous_month_avg_outdoor_temp_c: 6,
  locale: "en",
  system_type: "HP",
  period_context: "current_month_in_progress" as PeriodContext,
  days_elapsed: 12,
};

// Default payload kept for backwards compatibility with existing imports.
export const MOCK_USER_PAYLOAD = MOCK_USER_PAYLOAD_LAST_COMPLETED;

export function getMockPayload(periodContext: PeriodContext) {
  return periodContext === "current_month_in_progress"
    ? MOCK_USER_PAYLOAD_IN_PROGRESS
    : MOCK_USER_PAYLOAD_LAST_COMPLETED;
}

export function pickRandomAssessment(
  periodContext: PeriodContext = "last_completed_month"
): string {
  const pool =
    periodContext === "current_month_in_progress"
      ? MOCK_ASSESSMENTS_IN_PROGRESS
      : MOCK_ASSESSMENTS_LAST_COMPLETED;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] ?? pool[0]!;
}

export function formatTimestamp(ms: number): string {
  const d = new Date(ms);
  const day = d.getDate();
  const month = d.toLocaleString("en-GB", { month: "long" });
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${day} ${month}, ${hh}:${mm}`;
}
