import { expect, test } from "@jest/globals";
import { sum, average, median } from "./index.js";

test("avg([1]) should return 1", () => {
  expect(average([1])).toBe(1);
});

test("avg([2,2,2]) = 2", () => {
  expect(average([2, 2, 2])).toBe(2);
});

test("average([1, 2, 4, 8, 16]) = 6.2", () => {
  expect(average([1, 2, 4, 8, 16])).toBe(6.2);
});

test("average([1, 2, 4]) = ~2.333", () => {
  expect(average([1, 2, 4])).toBeCloseTo(2.333);
});

test("average([])", () => {
  expect(() => average([])).toThrow(
    /^Array is empty; cannot compute average.$/
  );
});

test("median([1, 2, 4, 8, 16]) = 4", () => {
  expect(median([1, 2, 4, 8, 16])).toBe(4);
});

test("median([])", () => {
  expect(() => median([])).toThrow(/^Array is empty; cannot compute median.$/);
});

test("median([1]) = 1", () => {
  expect(median([1])).toBe(1);
});

test("median([1, 2]) = 1.5", () => {
  expect(median([1, 2])).toBe(1.5);
});

test("median([1, 2, 4]) = 2", () => {
  expect(median([1, 2, 4])).toBe(2);
});

test("sum([1, 2, 4, 8, 16]) = 31", () => {
  expect(sum([1, 2, 4, 8, 16])).toBe(31);
});

test("sum([]) = 0", () => {
  expect(sum([])).toBe(0);
});

test("sum([-2]) = -2", () => {
  expect(sum([-2])).toBe(-2);
});

test("sum([-2, -4]) = -6", () => {
  expect(sum([-2, -4])).toBe(-6);
});
