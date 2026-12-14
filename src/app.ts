import { actionFromKeyboard } from "./keyboard.ts";
import { applyAction, createCalculatorState, type CalculatorAction } from "./engine.ts";
import type { Operation } from "./calculator.ts";

function isOperation(value: string | undefined): value is Operation {
  return value === "add" || value === "subtract" || value === "multiply" || value === "divide";
}

function actionFromButton(button: HTMLButtonElement): CalculatorAction | null {
  const digit = button.dataset.digit;
  if (digit !== undefined) {
    return { type: "digit", digit };
  }

  if (isOperation(button.dataset.operation)) {
    return { type: "operation", operation: button.dataset.operation };
  }

  const action = button.dataset.action;
  if (action === "decimal") {
    return { type: "decimal" };
  }
  if (action === "equals") {
    return { type: "equals" };
  }
  if (action === "clear") {
    return { type: "clear" };
  }
  if (action === "negate") {
    return { type: "negate" };
  }
  return null;
}

export function mountCalculator(root: ParentNode, keyTarget: EventTarget = window): () => void {
  const display = root.querySelector("#display");
  const keys = root.querySelector(".keys");

  if (!(display instanceof HTMLElement) || !(keys instanceof HTMLElement)) {
    throw new Error("Calculator display or keypad is missing.");
  }

  const displayEl: HTMLElement = display;
  const keysEl: HTMLElement = keys;
  let state = createCalculatorState();

  function render(): void {
    displayEl.textContent = state.current;
  }

  function dispatch(action: CalculatorAction): void {
    state = applyAction(state, action);
    render();
  }

  function onClick(event: Event): void {
    if (!(event.target instanceof HTMLButtonElement)) {
      return;
    }
    const action = actionFromButton(event.target);
    if (action) {
      dispatch(action);
    }
  }

  function onKeyDown(event: Event): void {
    if (!(event instanceof KeyboardEvent)) {
      return;
    }

    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.closest("a, textarea, select") !== null ||
        target instanceof HTMLInputElement ||
        target.isContentEditable)
    ) {
      return;
    }

    const action = actionFromKeyboard(event);
    if (!action) {
      return;
    }

    event.preventDefault();
    dispatch(action);
  }

  keysEl.addEventListener("click", onClick);
  keyTarget.addEventListener("keydown", onKeyDown);
  render();

  return () => {
    keysEl.removeEventListener("click", onClick);
    keyTarget.removeEventListener("keydown", onKeyDown);
  };
}
