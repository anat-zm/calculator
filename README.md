# Calculator

A calculator for phone, medium, and desktop screens. It adds, subtracts, multiplies, and divides, including negative numbers such as `88 * -55`.

Written by Anat Zimmerman. Decisions live in [TRANSCRIPT.md](TRANSCRIPT.md) and in the in-app Transcript and About pages.

## Use

- Keypad: digits, `.`, `+/−`, `+ − × ÷`, `=`, and `C`.
- Keyboard: digits, `.` or `,`, `+ - * /`, a minus after an operator or at the start of a number for negatives, `Enter` or `=` for the result, `Backspace`, `Delete`, or `Esc` to clear. Modifier shortcuts such as Ctrl+R are left alone.

## Develop

```bash
npm install
npm run dev
```

Vite serves the app at http://127.0.0.1:5173. About is `/about` and Transcript is `/transcript`. Those routes stay in the same page so the nav does not flash.

```bash
npm run typecheck
npm test
```
