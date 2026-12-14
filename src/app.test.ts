import { afterEach, describe, expect, it } from "vitest";
import { mountCalculator } from "./app.ts";
import { calculatorMarkup } from "./views.ts";

function displayText(): string {
  return document.querySelector("#display")?.textContent ?? "";
}

function press(key: string, extra: KeyboardEventInit = {}): void {
  window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...extra }));
}

function click(label: string): void {
  const button = [...document.querySelectorAll("button")].find((item) => item.textContent === label);
  button?.click();
}

describe("calculator app", () => {
  let unmount: (() => void) | undefined;

  afterEach(() => {
    unmount?.();
    unmount = undefined;
    document.body.innerHTML = "";
  });

  it("computes from keypad clicks", () => {
    document.body.innerHTML = `${calculatorMarkup}<a href="/about">About</a>`;
    unmount = mountCalculator(document);
    click("2");
    click("+");
    click("3");
    click("=");
    expect(displayText()).toBe("5");
  });

  it("multiplies a typed negative number from the keypad", () => {
    document.body.innerHTML = calculatorMarkup;
    unmount = mountCalculator(document);
    click("8");
    click("8");
    click("×");
    click("−");
    click("5");
    click("5");
    click("=");
    expect(displayText()).toBe("-4840");
  });

  it("computes 88 * -55 from the keyboard and clears on Backspace or Delete", () => {
    document.body.innerHTML = `${calculatorMarkup}<a href="/about">About</a>`;
    unmount = mountCalculator(document);

    for (const key of ["8", "8", "*", "-", "5", "5"]) {
      press(key);
    }
    press("Enter");
    expect(displayText()).toBe("-4840");

    press("Backspace");
    expect(displayText()).toBe("0");

    press("4");
    press("Delete");
    expect(displayText()).toBe("0");
  });

  it("does not steal modified shortcuts or keys meant for links", () => {
    document.body.innerHTML = `${calculatorMarkup}<a href="/about">About</a>`;
    unmount = mountCalculator(document);
    press("9");

    press("Backspace", { ctrlKey: true });
    expect(displayText()).toBe("9");

    const link = document.querySelector("a");
    link?.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Backspace", bubbles: true, cancelable: true }),
    );
    expect(displayText()).toBe("9");
  });
});
