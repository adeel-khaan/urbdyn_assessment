import { describe, it, expect } from "vitest";
import { formatDate, isWeekday, getNextMonday } from "@/utils";

describe("formatDate", () => {
  it("formats a date string", () => {
    const result = formatDate("2025-01-06");
    expect(result).toContain("Monday");
    expect(result).toContain("2025");
  });
});

describe("isWeekday", () => {
  it("returns true for a Monday", () => {
    expect(isWeekday("2025-01-06")).toBe(true);
  });

  it("returns false for a Saturday", () => {
    expect(isWeekday("2025-01-04")).toBe(false);
  });

  it("returns false for a Sunday", () => {
    expect(isWeekday("2025-01-05")).toBe(false);
  });
});

describe("getNextMonday", () => {
  it("returns a string in YYYY-MM-DD format", () => {
    const result = getNextMonday();
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("returns a Monday", () => {
    const result = getNextMonday();
    const day = new Date(result + "T00:00:00").getDay();
    expect(day).toBe(1);
  });
});
