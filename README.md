# Calculator

A calculator for phone, medium, and desktop screens. It adds, subtracts, multiplies, and divides, including negative numbers such as `88 * -55`.

Written by Anat Zimmerman. Decisions live in [TRANSCRIPT.md](TRANSCRIPT.md) and in the in-app Transcript and About pages.

## How to run

The supported way to run this app is the Vite development server. You need [Node.js 22](https://nodejs.org/) or newer (npm is included) and a network connection the first time so packages can download. Git is optional.

Check Node and npm:

```bash
node -v
npm -v
```

### From a zip file

1. Unzip the archive.
2. Open a terminal in the folder that contains `package.json` (GitHub zips often nest that folder one level down, for example `calculator-main`).
3. Install dependencies and start the server:

   ```bash
   npm install
   npm run dev
   ```

4. Open [http://127.0.0.1:5173](http://127.0.0.1:5173) in a browser. Leave the terminal running while you use the app. Stop the server with `Ctrl+C`.

### From a git clone

```bash
git clone https://github.com/anat-zm/calculator.git
cd calculator
npm install
npm run dev
```

Then open [http://127.0.0.1:5173](http://127.0.0.1:5173). Same commands on Windows (PowerShell or Command Prompt), macOS, and Linux.

### Pages

| URL | Page |
| --- | --- |
| [http://127.0.0.1:5173/](http://127.0.0.1:5173/) | Calculator |
| [http://127.0.0.1:5173/about](http://127.0.0.1:5173/about) | About |
| [http://127.0.0.1:5173/transcript](http://127.0.0.1:5173/transcript) | Transcript |

Those routes stay in one page, so the nav bar does not flash. Use **Transcript** and **About** in the bar, and the back arrow to return to the calculator.

## Use

- Keypad: digits, `.`, `+/−`, `+ − × ÷`, `=`, and `C`.
- Keyboard: digits, `.` or `,`, `+ - * /`, a minus after an operator or at the start of a number for negatives, `Enter` or `=` for the result, `Backspace`, `Delete`, or `Esc` to clear. Modifier shortcuts such as Ctrl+R are left alone.

## Tests and checks

From the same folder (after `npm install`):

```bash
npm test
npm run typecheck
```

`npm test` runs Vitest (unit and integration). `npm run typecheck` runs the TypeScript checker.

Optional production build:

```bash
npm run build
npm run preview
```

`preview` serves the built files. The URL Vite prints is the one to open (often http://127.0.0.1:4173).

## AI

This app was built in Cursor with the **Cursor Agent**, using the **Grok 4.6** model. **Cloud Agents** helped with environment setup and later implementation. The product decisions, copy, and direction are Anat Zimmerman’s.
