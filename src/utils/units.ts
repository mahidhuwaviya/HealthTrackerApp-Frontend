export type WeightUnit = "kg" | "lbs";
export type HeightUnit = "cm" | "ft";
export type BodyUnit = WeightUnit | HeightUnit;

const KG_PER_LB = 0.45359237;
const CM_PER_FT = 30.48;

/** Converts a value shown in `unit` to kg (weights) or cm (heights). */
export const toMetric = (value: number, unit: BodyUnit): number => {
  if (unit === "lbs") return value * KG_PER_LB;
  if (unit === "ft") return value * CM_PER_FT;
  return value;
};

/** Converts kg or cm to the value shown in `unit`. */
export const fromMetric = (metric: number, unit: BodyUnit): number => {
  if (unit === "lbs") return metric / KG_PER_LB;
  if (unit === "ft") return metric / CM_PER_FT;
  return metric;
};

/** Text for an input field: 2 decimals for feet, 1 for everything else. */
export const formatForUnit = (value: number, unit: BodyUnit): string => {
  const decimals = unit === "ft" ? 2 : 1;
  return parseFloat(value.toFixed(decimals)).toString();
};

/**
 * The exact metric value behind a field, plus the text and unit it was shown
 * as. While the field still shows that text, we use the exact value, so
 * opening and saving a profile (or switching units) doesn't drift because of
 * rounding.
 */
export interface MetricBaseline {
  metric: number;
  display: string;
  unit: BodyUnit;
}

export const makeBaseline = (metric: number, unit: BodyUnit): MetricBaseline => ({
  metric,
  display: formatForUnit(fromMetric(metric, unit), unit),
  unit,
});

/** kg/cm for what the field shows. NaN when the field is empty or invalid. */
export const resolveMetric = (
  display: string,
  unit: BodyUnit,
  baseline?: MetricBaseline,
): number => {
  if (baseline && baseline.display === display && baseline.unit === unit) {
    return baseline.metric;
  }
  const parsed = parseFloat(display);
  return Number.isFinite(parsed) ? toMetric(parsed, unit) : NaN;
};

/**
 * Switching a field to `newUnit`: returns the converted text and the new
 * baseline, or null when the field has no number to convert.
 */
export const convertForUnitSwitch = (
  display: string,
  fromUnit: BodyUnit,
  newUnit: BodyUnit,
  baseline?: MetricBaseline,
): { display: string; baseline: MetricBaseline } | null => {
  const metric = resolveMetric(display, fromUnit, baseline);
  if (!Number.isFinite(metric)) return null;
  const next = makeBaseline(metric, newUnit);
  return { display: next.display, baseline: next };
};
