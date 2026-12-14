import { afterEach, describe, expect, it } from "vitest";
import { mountApp } from "./shell.ts";

describe("app shell", () => {
  let unmount: (() => void) | undefined;

  afterEach(() => {
    unmount?.();
    unmount = undefined;
    document.body.innerHTML = "";
    history.replaceState({}, "", "/");
  });

  it("keeps the nav bar and swaps About without a second document", () => {
    document.body.innerHTML = `<div id="app"></div>`;
    const root = document.querySelector("#app");
    if (!(root instanceof HTMLElement)) {
      throw new Error("missing root");
    }
    history.replaceState({}, "", "/");
    unmount = mountApp(root);

    expect(document.querySelector("#display")).not.toBeNull();

    const about = [...root.querySelectorAll("a")].find((link) => link.textContent === "About");
    about?.click();

    expect(window.location.pathname).toBe("/about");
    expect(root.querySelector("h1")?.textContent).toBe("About");
    expect(root.textContent).toContain("Anat Zimmerman");
    expect(root.textContent).toContain("Grok 4.6");
    expect(root.textContent).toContain("Cursor Agent");
    expect(root.textContent).toContain("Unit:");
    expect(root.textContent).toContain("Integration:");
    expect(root.querySelector("#display")).toBeNull();
    expect(root.querySelector(".topbar")).not.toBeNull();
    expect(root.querySelector(".back")).not.toBeNull();

    root.querySelector(".back")?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    expect(window.location.pathname).toBe("/");
    expect(document.querySelector("#display")?.textContent).toBe("0");
  });

  it("opens the designed transcript from the nav", () => {
    document.body.innerHTML = `<div id="app"></div>`;
    const root = document.querySelector("#app");
    if (!(root instanceof HTMLElement)) {
      throw new Error("missing root");
    }
    history.replaceState({}, "", "/");
    unmount = mountApp(root);

    const transcript = [...root.querySelectorAll("a")].find((link) => link.textContent === "Transcript");
    transcript?.click();

    expect(window.location.pathname).toBe("/transcript");
    expect(root.querySelector("h1")?.textContent).toBe("Transcript");
    expect(root.querySelector(".timeline")).not.toBeNull();
    expect(root.textContent).toContain("Arithmetic functions");
  });
});
