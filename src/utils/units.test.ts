import { describe, expect, it } from "vitest";
import {
  convertForUnitSwitch,
  formatForUnit,
  makeBaseline,
  resolveMetric,
} from "./units";

describe("units", () => {
  it("converts kg to lbs and back when switching units", () => {
    const toLbs = convertForUnitSwitch("75", "kg", "lbs");
    expect(toLbs?.display).toBe("165.3");

    const backToKg = convertForUnitSwitch(toLbs!.display, "lbs", "kg", toLbs!.baseline);
    expect(backToKg?.display).toBe("75");
  });

  it("converts cm to ft and back when switching units", () => {
    const toFt = convertForUnitSwitch("180", "cm", "ft");
    expect(toFt?.display).toBe("5.91");

    const backToCm = convertForUnitSwitch(toFt!.display, "ft", "cm", toFt!.baseline);
    expect(backToCm?.display).toBe("180");
  });

  it("returns null when there is nothing to convert", () => {
    expect(convertForUnitSwitch("", "kg", "lbs")).toBeNull();
  });

  it("keeps the exact saved value while the field is unchanged", () => {
    const baseline = makeBaseline(72.35, "lbs");
    expect(resolveMetric(baseline.display, "lbs", baseline)).toBe(72.35);
  });

  it("uses the typed value once the field is edited", () => {
    const baseline = makeBaseline(180, "cm");
    expect(resolveMetric("182", "cm", baseline)).toBe(182);
    expect(resolveMetric("6", "ft", baseline)).toBeCloseTo(182.88);
  });

  it("returns NaN for an empty field", () => {
    expect(resolveMetric("", "kg")).toBeNaN();
  });

  it("formats feet to 2 decimals and others to 1", () => {
    expect(formatForUnit(5.9055, "ft")).toBe("5.91");
    expect(formatForUnit(165.347, "lbs")).toBe("165.3");
    expect(formatForUnit(75, "kg")).toBe("75");
  });
});
