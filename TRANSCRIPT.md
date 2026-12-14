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

## 2026-12-14 13:56 (Asia/Jerusalem) — Keyboard, tests, About

### Asked

Anat asked for keyboard support (digits, operators, Enter for the result, Delete or Backspace to empty the field), unit and integration tests, and a concise About page that states what the app does and the stack.

### Decided

- Map `event.key` so numpad and main keys share the same characters. Ignore Ctrl, Meta, and Alt so browser shortcuts still work. Ignore keys aimed at links and fields.
- Treat `Enter` and `=` as equals. Treat `Backspace`, `Delete`, and `Escape` as clear-all (empty the field), which matches the request and common calculator Escape behavior.
- Extract `applyAction` and `actionFromKeyboard` so unit tests do not need the DOM. Mount the app in happy-dom for keypad and keyboard integration tests.
- Keep About short: what the app does, keyboard summary, TypeScript, Vite, Vitest.

### Changed

- `src/engine.ts`, `src/keyboard.ts`, `src/app.ts` — shared state and input mapping.
- `src/*.test.ts` — unit and integration tests; `npm test` runs Vitest.
- `about.html` — About page, linked from the calculator.

## 2026-12-14 14:26 (Asia/Jerusalem) — Negatives, design, nav

### Asked

Anat asked for negative numbers, including typing `88 * -55`; tests to match; a subtle, beautiful pastel design language; About in a nav bar; no flash when opening About; credit to Anat Zimmerman; a back arrow from About; a short note on AI, model, and agents; and Transcript in the nav with a designed page.

### Decided

- Treat `-` as unary minus at the start of a number and after an operator. After equals, `-` stays subtraction. `+/−` toggles the current entry.
- Use one shell and `history.pushState` for `/`, `/about`, and `/transcript` so the top bar never remounts as a new document.
- Pastel sand, blush, sage, and lilac; Fraunces for display and titles, Nunito for UI.
- About names Anat Zimmerman, TypeScript/Vite/Vitest, and Cursor with Grok 4.6 plus Cloud Agents.

### Changed

- `src/engine.ts` — unary minus and negate.
- `src/shell.ts`, `src/router.ts`, `src/views.ts`, `src/transcriptView.ts`, `src/style.css` — spa shell, About, Transcript, design.
- Tests for negatives, routing, shell, and transcript rendering.
- Removed the separate `about.html` document.

## 2026-12-14 15:55 (Asia/Jerusalem) — About tests

### Asked

Anat asked the About page to say which tests are in place.

### Decided

- Keep it short: Vitest command, then unit vs integration, matching the suite we actually run.

### Changed

- `src/views.ts` — Tests section on About.
- `src/shell.test.ts` — asserts that section is present.

## 2026-12-14 16:01 (Asia/Jerusalem) — README for a zip

### Asked

Anat asked that the README show every instruction needed to run the app when the repo is packed in a zip file.

### Decided

- Assume no Git. Start from unzip, Node 22+, `npm install`, `npm run dev`, and the three URLs. Include tests, typecheck, and optional build/preview.

### Changed

- `README.md` — zip-to-running-app steps.

## 2026-12-14 16:10 (Asia/Jerusalem) — README run and AI

### Asked

Anat asked the README to state how the app should be run, and exactly how AI was used (Cursor Agent, model), similar to About.

### Decided

- Make “How to run” the main heading: Vite `npm run dev`, zip and git clone, then the three URLs.
- Name Cursor Agent, Grok 4.6, and Cloud Agents in both README and About.

### Changed

- `README.md` — How to run; AI section.
- `src/views.ts` — About AI line matches that wording.


