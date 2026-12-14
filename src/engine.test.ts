import { describe, expect, it } from "vitest";
import { applyAction, createCalculatorState, type CalculatorAction } from "./engine.ts";

function displayAfter(actions: CalculatorAction[], start = createCalculatorState()): string {
  return actions.reduce(applyAction, start).current;
}

describe("calculator engine", () => {
  it("starts at zero", () => {
    expect(createCalculatorState().current).toBe("0");
  });

  it("builds a number and evaluates two-operand expressions", () => {
    expect(
      displayAfter([
        { type: "digit", digit: "1" },
        { type: "digit", digit: "2" },
        { type: "operation", operation: "add" },
        { type: "digit", digit: "3" },
        { type: "equals" },
      ]),
    ).toBe("15");
  });

  it("multiplies by a typed negative number", () => {
    expect(
      displayAfter([
        { type: "digit", digit: "8" },
        { type: "digit", digit: "8" },
        { type: "operation", operation: "multiply" },
        { type: "operation", operation: "subtract" },
        { type: "digit", digit: "5" },
        { type: "digit", digit: "5" },
        { type: "equals" },
      ]),
    ).toBe("-4840");
  });

  it("accepts a leading negative first operand", () => {
    expect(
      displayAfter([
        { type: "operation", operation: "subtract" },
        { type: "digit", digit: "5" },
        { type: "operation", operation: "add" },
        { type: "digit", digit: "3" },
        { type: "equals" },
      ]),
    ).toBe("-2");
  });

  it("treats minus after equals as subtraction, not a new negative", () => {
    expect(
      displayAfter([
        { type: "digit", digit: "5" },
        { type: "equals" },
        { type: "operation", operation: "subtract" },
        { type: "digit", digit: "2" },
        { type: "equals" },
      ]),
    ).toBe("3");
  });

  it("toggles the sign of the current entry", () => {
    expect(displayAfter([{ type: "digit", digit: "8" }, { type: "negate" }])).toBe("-8");
    expect(displayAfter([{ type: "digit", digit: "8" }, { type: "negate" }, { type: "negate" }])).toBe("8");
  });

  it("chains an operator as the next left operand", () => {
    expect(
      displayAfter([
        { type: "digit", digit: "8" },
        { type: "operation", operation: "divide" },
        { type: "digit", digit: "2" },
        { type: "operation", operation: "multiply" },
        { type: "digit", digit: "3" },
        { type: "equals" },
      ]),
    ).toBe("12");
  });

  it("clears the whole calculation", () => {
    expect(
      displayAfter([
        { type: "digit", digit: "9" },
        { type: "operation", operation: "add" },
        { type: "digit", digit: "1" },
        { type: "clear" },
      ]),
    ).toBe("0");
  });

  it("shows a divide-by-zero error and recovers on the next digit", () => {
    const errorActions: CalculatorAction[] = [
      { type: "digit", digit: "8" },
      { type: "operation", operation: "divide" },
      { type: "digit", digit: "0" },
      { type: "equals" },
    ];
    const errorState = errorActions.reduce(applyAction, createCalculatorState());

    expect(errorState.current).toBe("Cannot divide by zero.");
    expect(applyAction(errorState, { type: "digit", digit: "4" }).current).toBe("4");
  });
});
