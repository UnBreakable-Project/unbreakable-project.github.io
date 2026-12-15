import { describe, expect, it } from "vitest";
import { isChristmasSeason, isHalloweenSeason } from "./season";

describe("christmas season", () => {
  it("is on through December and up to Dia de Reis", () => {
    expect(isChristmasSeason(new Date("2026-12-01T12:00:00Z"))).toBe(true);
    expect(isChristmasSeason(new Date("2026-12-25T12:00:00Z"))).toBe(true);
    expect(isChristmasSeason(new Date("2027-01-06T12:00:00Z"))).toBe(true);
  });
  it("is off outside the holiday window", () => {
    expect(isChristmasSeason(new Date("2026-11-30T12:00:00Z"))).toBe(false);
    expect(isChristmasSeason(new Date("2027-01-07T12:00:00Z"))).toBe(false);
    expect(isChristmasSeason(new Date("2026-07-15T12:00:00Z"))).toBe(false);
  });
  it("uses the Brasilia day boundary", () => {
    // 2026-12-01T01:00:00Z is still 2026-11-30 22:00 in Brasilia (UTC-3).
    expect(isChristmasSeason(new Date("2026-12-01T01:00:00Z"))).toBe(false);
    // 2026-12-01T03:00:00Z is 2026-12-01 00:00 in Brasilia.
    expect(isChristmasSeason(new Date("2026-12-01T03:00:00Z"))).toBe(true);
  });
});

describe("halloween season", () => {
  it("is on throughout October", () => {
    expect(isHalloweenSeason(new Date("2026-10-01T12:00:00Z"))).toBe(true);
    expect(isHalloweenSeason(new Date("2026-10-31T12:00:00Z"))).toBe(true);
  });
  it("is off outside October", () => {
    expect(isHalloweenSeason(new Date("2026-09-30T12:00:00Z"))).toBe(false);
    expect(isHalloweenSeason(new Date("2026-11-01T12:00:00Z"))).toBe(false);
  });
  it("uses the Brasilia day boundary", () => {
    // 2026-10-01T01:00:00Z is still 2026-09-30 22:00 in Brasilia (UTC-3).
    expect(isHalloweenSeason(new Date("2026-10-01T01:00:00Z"))).toBe(false);
    // 2026-11-01T02:00:00Z is still 2026-10-31 23:00 in Brasilia.
    expect(isHalloweenSeason(new Date("2026-11-01T02:00:00Z"))).toBe(true);
  });
});
