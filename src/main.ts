import { CalculatorError, calculate, type Operation } from "./calculator.ts";
import "./style.css";

const displayElement = document.querySelector("#display");

if (!(displayElement instanceof HTMLParagraphElement)) {
  throw new Error("Calculator display is missing.");
}

const display: HTMLParagraphElement = displayElement;

let current = "0";
let stored: number | null = null;
let pending: Operation | null = null;
let replaceOnNextDigit = false;

function render(): void {
  display.textContent = current;
}

function parseCurrent(): number {
  return Number(current);
}

function applyPending(): void {
  if (stored === null || pending === null) {
    stored = parseCurrent();
    return;
  }

  try {
    const result = calculate(stored, pending, parseCurrent());
    current = String(result);
    stored = result;
  } catch (error) {
    current = error instanceof CalculatorError ? error.message : "Error";
    stored = null;
    pending = null;
  }
}

function inputDigit(digit: string): void {
  if (replaceOnNextDigit || current === "0") {
    current = digit;
    replaceOnNextDigit = false;
    render();
    return;
  }

  current += digit;
  render();
}

function inputDecimal(): void {
  if (replaceOnNextDigit) {
    current = "0.";
    replaceOnNextDigit = false;
    render();
    return;
  }

  if (!current.includes(".")) {
    current += ".";
    render();
  }
}

function chooseOperation(operation: Operation): void {
  if (!replaceOnNextDigit) {
    applyPending();
  }

  pending = operation;
  replaceOnNextDigit = true;
  render();
}

function equals(): void {
  applyPending();
  pending = null;
  replaceOnNextDigit = true;
  render();
}

function clearAll(): void {
  current = "0";
  stored = null;
  pending = null;
  replaceOnNextDigit = false;
  render();
}

document.querySelector(".keys")?.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLButtonElement)) {
    return;
  }

  const digit = event.target.dataset.digit;
  const operation = event.target.dataset.operation;
  const action = event.target.dataset.action;

  if (digit !== undefined) {
    inputDigit(digit);
    return;
  }

  if (operation === "add" || operation === "subtract" || operation === "multiply" || operation === "divide") {
    chooseOperation(operation);
    return;
  }

  if (action === "decimal") {
    inputDecimal();
    return;
  }

  if (action === "equals") {
    equals();
    return;
  }

  if (action === "clear") {
    clearAll();
  }
});

render();
