import { CalculatorError, calculate, type Operation } from "./calculator.ts";

export type CalculatorAction =
  | { type: "digit"; digit: string }
  | { type: "decimal" }
  | { type: "operation"; operation: Operation }
  | { type: "equals" }
  | { type: "clear" }
  | { type: "negate" };

export type CalculatorState = {
  current: string;
  stored: number | null;
  pending: Operation | null;
  replaceOnNextDigit: boolean;
};

export function createCalculatorState(): CalculatorState {
  return {
    current: "0",
    stored: null,
    pending: null,
    replaceOnNextDigit: false,
  };
}

function parseCurrent(state: CalculatorState): number {
  return Number(state.current);
}

function isIncompleteInput(current: string): boolean {
  return current === "-" || current === "." || current === "-." || current === "0." || current === "-0.";
}

function startsUnaryMinus(state: CalculatorState): boolean {
  if (state.current === "-") {
    return true;
  }
  if (state.pending !== null && state.replaceOnNextDigit) {
    return true;
  }
  if (state.stored === null && state.pending === null) {
    return state.current === "0" || state.replaceOnNextDigit || !Number.isFinite(parseCurrent(state));
  }
  return false;
}

function applyPending(state: CalculatorState): CalculatorState {
  if (state.stored === null || state.pending === null) {
    const value = parseCurrent(state);
    if (!Number.isFinite(value)) {
      return { ...createCalculatorState(), current: state.current, replaceOnNextDigit: true };
    }
    return { ...state, stored: value };
  }

  const right = parseCurrent(state);
  if (!Number.isFinite(right)) {
    return state;
  }

  try {
    const result = calculate(state.stored, state.pending, right);
    return { ...state, current: String(result), stored: result };
  } catch (error) {
    return {
      current: error instanceof CalculatorError ? error.message : "Error",
      stored: null,
      pending: null,
      replaceOnNextDigit: true,
    };
  }
}

function abandonUnaryMinus(state: CalculatorState, operation: Operation): CalculatorState {
  const current = state.stored === null ? "0" : String(state.stored);
  return { ...state, current, pending: operation, replaceOnNextDigit: true };
}

export function applyAction(state: CalculatorState, action: CalculatorAction): CalculatorState {
  switch (action.type) {
    case "digit": {
      if (state.current === "-" || state.current === "-0") {
        return { ...state, current: `-${action.digit}`, replaceOnNextDigit: false };
      }
      if (state.replaceOnNextDigit || state.current === "0") {
        return { ...state, current: action.digit, replaceOnNextDigit: false };
      }
      return { ...state, current: `${state.current}${action.digit}` };
    }
    case "decimal": {
      if (state.replaceOnNextDigit) {
        return { ...state, current: "0.", replaceOnNextDigit: false };
      }
      if (state.current === "-") {
        return { ...state, current: "-0." };
      }
      if (state.current.includes(".")) {
        return state;
      }
      return { ...state, current: `${state.current}.` };
    }
    case "operation": {
      if (action.operation === "subtract" && startsUnaryMinus(state)) {
        if (state.current === "-") {
          return state;
        }
        return { ...state, current: "-", replaceOnNextDigit: false };
      }
      if (state.current === "-") {
        return abandonUnaryMinus(state, action.operation);
      }
      const next = state.replaceOnNextDigit ? state : applyPending(state);
      return { ...next, pending: action.operation, replaceOnNextDigit: true };
    }
    case "equals": {
      if (!Number.isFinite(parseCurrent(state)) || isIncompleteInput(state.current)) {
        return state;
      }
      const next = applyPending(state);
      return { ...next, pending: null, replaceOnNextDigit: true };
    }
    case "clear": {
      return createCalculatorState();
    }
    case "negate": {
      if (state.replaceOnNextDigit) {
        return { ...state, current: "-", replaceOnNextDigit: false };
      }
      if (state.current === "0") {
        return { ...state, current: "-" };
      }
      if (state.current === "-") {
        return { ...state, current: "0" };
      }
      if (state.current.startsWith("-")) {
        return { ...state, current: state.current.slice(1) };
      }
      return { ...state, current: `-${state.current}` };
    }
  }
}
