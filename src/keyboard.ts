import type { CalculatorAction } from "./engine.ts";
import type { Operation } from "./calculator.ts";

type KeyboardInput = Pick<KeyboardEvent, "key" | "ctrlKey" | "metaKey" | "altKey">;

const operationsByKey: Record<string, Operation> = {
  "+": "add",
  "-": "subtract",
  "*": "multiply",
  x: "multiply",
  X: "multiply",
  "×": "multiply",
  "/": "divide",
  "÷": "divide",
};

function isDigitKey(key: string): boolean {
  return key.length === 1 && key >= "0" && key <= "9";
}

export function actionFromKeyboard(event: KeyboardInput): CalculatorAction | null {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return null;
  }

  const { key } = event;

  if (isDigitKey(key)) {
    return { type: "digit", digit: key };
  }

  if (key === "." || key === ",") {
    return { type: "decimal" };
  }

  const operation = operationsByKey[key];
  if (operation !== undefined) {
    return { type: "operation", operation };
  }

  if (key === "Enter" || key === "=") {
    return { type: "equals" };
  }

  if (key === "Backspace" || key === "Delete" || key === "Escape" || key === "Clear") {
    return { type: "clear" };
  }

  return null;
}
