# Transcript

Project log for the calculator. Each entry records what was asked, what was decided, and what changed. Append the next step. Leave earlier entries as they were written.

## 2026-12-14 13:34 (Asia/Jerusalem) — Arithmetic functions

### Asked

Anat asked for a calculator that adjusts to phone, medium, and desktop screens and that adds, subtracts, multiplies, and divides. This step is the calculator functions, this transcript, and the README. UX design and testing come later.

### Decided

- Ship pure functions in this step. No layout, styling, or test suite yet.
- Write one strict TypeScript module and add no runtime dependencies.
- Accept only finite numbers. Division by zero, an unknown operation, and a non-finite result throw `CalculatorError`.
- Keep `add`, `subtract`, `multiply`, and `divide` as named functions, plus `calculate(left, operation, right)` so a later screen can dispatch from a button name.
- Leave display rounding to the interface. These functions return the JavaScript number as computed.

### Changed

- `src/calculator.ts` — the four operations, `calculate`, and `CalculatorError`.
- `README.md` — product goal, function reference, and what is deferred.
- `package.json`, `tsconfig.json`, `.gitignore` — `npm run typecheck` for the module.

Checked with `npm run typecheck` and a one-off run of the four operations, `calculate`, division by zero, non-finite inputs, overflow, and an unknown operation. That run is not a test suite. The suite waits for the testing step.

### Next

- UX design for a layout that fits phone, medium, and desktop screens.
- Tests for the arithmetic behavior.

## 2026-12-14 13:47 (Asia/Jerusalem) — Development server

### Asked

Anat asked to start `npm run dev` and open the app in the browser, and to keep the server running while we develop.

### Decided

- Add Vite so `npm run dev` exists. The previous step had only the arithmetic module.
- Wire a working keypad to `calculate` so the browser shows a real calculator, not an empty page.
- Keep styling functional. The dedicated UX pass still comes later.
- Bind the server to `127.0.0.1:5173` so the local browser can open a stable URL.

### Changed

- `package.json` — `dev`, `build`, and `preview` scripts; Vite as a development dependency.
- `index.html`, `src/main.ts`, `src/style.css`, `vite.config.ts` — keypad UI that uses the existing functions.
- `tsconfig.json` — DOM libs and Vite module resolution.
- `README.md` — how to run the development server.

