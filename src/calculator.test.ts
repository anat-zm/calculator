import { describe, expect, it } from "vitest";
import {
  add,
  calculate,
  CalculatorError,
  divide,
  multiply,
  subtract,
} from "./calculator.ts";

describe("calculator operations", () => {
  it("adds, subtracts, multiplies, and divides finite numbers", () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1.5, 2.5)).toBe(1);
    expect(subtract(10, 4)).toBe(6);
    expect(subtract(3, -2)).toBe(5);
    expect(multiply(7, 6)).toBe(42);
    expect(multiply(88, -55)).toBe(-4840);
    expect(multiply(-3, -4)).toBe(12);
    expect(divide(8, 2)).toBe(4);
    expect(divide(-9, 3)).toBe(-3);
    expect(divide(1, 4)).toBe(0.25);
  });

  it("dispatches named operations through calculate", () => {
    expect(calculate(2, "add", 3)).toBe(5);
    expect(calculate(9, "subtract", 4)).toBe(5);
    expect(calculate(3, "multiply", 5)).toBe(15);
    expect(calculate(88, "multiply", -55)).toBe(-4840);
    expect(calculate(20, "divide", 5)).toBe(4);
  });

  it("rejects division by zero, non-finite inputs, overflow, and unknown operations", () => {
    expect(() => divide(1, 0)).toThrow(CalculatorError);
    expect(() => divide(1, -0)).toThrow("Cannot divide by zero.");
    expect(() => add(Number.NaN, 1)).toThrow("Left operand must be a finite number.");
    expect(() => multiply(1, Number.POSITIVE_INFINITY)).toThrow("Right operand must be a finite number.");
    expect(() => multiply(Number.MAX_VALUE, 2)).toThrow("Multiplication did not produce a finite number.");
    expect(() => calculate(1, "power", 2)).toThrow('Unknown operation "power".');
  });
});
