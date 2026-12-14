# Calculator

A calculator for phone, medium, and desktop screens. It adds, subtracts, multiplies, and divides.

This step is the arithmetic only. Layout and tests come later. Decisions and the running conversation are in [TRANSCRIPT.md](TRANSCRIPT.md).

## Functions

`src/calculator.ts` exports four operations and one dispatcher:

| Function | Behavior |
| --- | --- |
| `add(left, right)` | `left + right` |
| `subtract(left, right)` | `left - right` |
| `multiply(left, right)` | `left * right` |
| `divide(left, right)` | `left / right` |
| `calculate(left, operation, right)` | Runs one of `add`, `subtract`, `multiply`, `divide` |

Each operand must be a finite number. Division by zero throws `CalculatorError`. A result that is not finite, such as an overflow, throws `CalculatorError` as well. Values are ordinary JavaScript numbers. Rounding for display belongs to the later interface.

```ts
import { add, calculate, divide } from "./src/calculator.ts";

add(2, 3); // 5
divide(8, 2); // 4
calculate(7, "multiply", 6); // 42
```

## Check types

```bash
npm install
npm run typecheck
```

Node.js 22 or newer can import the module directly. TypeScript is a development dependency used only for `npm run typecheck`.
