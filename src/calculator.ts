export class CalculatorError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CalculatorError";
  }
}

export const operationNames = ["add", "subtract", "multiply", "divide"] as const;

export type Operation = (typeof operationNames)[number];

function assertFiniteNumber(value: number, label: string): void {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new CalculatorError(`${label} must be a finite number.`);
  }
}

function assertFiniteResult(result: number, operation: string): number {
  if (!Number.isFinite(result)) {
    throw new CalculatorError(`${operation} did not produce a finite number.`);
  }
  return result;
}

export function add(left: number, right: number): number {
  assertFiniteNumber(left, "Left operand");
  assertFiniteNumber(right, "Right operand");
  return assertFiniteResult(left + right, "Addition");
}

export function subtract(left: number, right: number): number {
  assertFiniteNumber(left, "Left operand");
  assertFiniteNumber(right, "Right operand");
  return assertFiniteResult(left - right, "Subtraction");
}

export function multiply(left: number, right: number): number {
  assertFiniteNumber(left, "Left operand");
  assertFiniteNumber(right, "Right operand");
  return assertFiniteResult(left * right, "Multiplication");
}

export function divide(left: number, right: number): number {
  assertFiniteNumber(left, "Left operand");
  assertFiniteNumber(right, "Right operand");
  if (right === 0) {
    throw new CalculatorError("Cannot divide by zero.");
  }
  return assertFiniteResult(left / right, "Division");
}

const operations: Record<Operation, (left: number, right: number) => number> = {
  add,
  subtract,
  multiply,
  divide,
};

export function isOperation(value: string): value is Operation {
  return operationNames.some((name) => name === value);
}

export function calculate(left: number, operation: string, right: number): number {
  if (!isOperation(operation)) {
    throw new CalculatorError(`Unknown operation "${operation}".`);
  }
  return operations[operation](left, right);
}
