import { expect, test } from "vitest";
import { classifyStreak, countConsecutive } from "./streak.js";

test("classifyStreak buckets by length", () => {
  expect(classifyStreak(0)).toBe("none");
  expect(classifyStreak(3)).toBe("building");
  expect(classifyStreak(10)).toBe("strong");
  expect(classifyStreak(45)).toBe("elite");
});

test("classifyStreak rejects bad input loudly", () => {
  expect(() => classifyStreak(-1)).toThrow();
  expect(() => classifyStreak(1.5)).toThrow();
});

test("countConsecutive counts the run ending today", () => {
  expect(
    countConsecutive(["2026-05-30", "2026-05-29", "2026-05-28"], "2026-05-30"),
  ).toBe(3);
});

test("countConsecutive stops at the first gap", () => {
  expect(
    countConsecutive(["2026-05-30", "2026-05-28", "2026-05-27"], "2026-05-30"),
  ).toBe(1);
});

test("countConsecutive is zero when today is missing", () => {
  expect(countConsecutive(["2026-05-29"], "2026-05-30")).toBe(0);
  expect(countConsecutive([], "2026-05-30")).toBe(0);
});
