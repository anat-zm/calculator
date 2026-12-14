import { describe, expect, it } from "vitest";
import { pathToRoute, titleForRoute } from "./router.ts";

describe("router", () => {
  it("maps paths, including legacy about.html, onto app routes", () => {
    expect(pathToRoute("/")).toBe("/");
    expect(pathToRoute("/about")).toBe("/about");
    expect(pathToRoute("/about.html")).toBe("/about");
    expect(pathToRoute("/transcript")).toBe("/transcript");
    expect(pathToRoute("/unknown")).toBe("/");
  });

  it("titles each route", () => {
    expect(titleForRoute("/")).toBe("Calculator");
    expect(titleForRoute("/about")).toBe("About — Calculator");
    expect(titleForRoute("/transcript")).toBe("Transcript — Calculator");
  });
});
