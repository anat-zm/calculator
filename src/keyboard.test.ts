import { describe, expect, it } from "vitest";
import { actionFromKeyboard } from "./keyboard.ts";

function key(
  keyName: string,
  modifiers: Partial<Pick<KeyboardEvent, "ctrlKey" | "metaKey" | "altKey">> = {},
) {
  return actionFromKeyboard({
    key: keyName,
    ctrlKey: false,
    metaKey: false,
    altKey: false,
    ...modifiers,
  });
}

describe("keyboard mapping", () => {
  it("maps digits, decimal, operators, enter, and clear keys", () => {
    expect(key("7")).toEqual({ type: "digit", digit: "7" });
    expect(key(".")).toEqual({ type: "decimal" });
    expect(key(",")).toEqual({ type: "decimal" });
    expect(key("+")).toEqual({ type: "operation", operation: "add" });
    expect(key("-")).toEqual({ type: "operation", operation: "subtract" });
    expect(key("*")).toEqual({ type: "operation", operation: "multiply" });
    expect(key("/")).toEqual({ type: "operation", operation: "divide" });
    expect(key("Enter")).toEqual({ type: "equals" });
    expect(key("=")).toEqual({ type: "equals" });
    expect(key("Backspace")).toEqual({ type: "clear" });
    expect(key("Delete")).toEqual({ type: "clear" });
    expect(key("Escape")).toEqual({ type: "clear" });
  });

  it("ignores shortcuts that use modifier keys and unknown keys", () => {
    expect(key("Backspace", { ctrlKey: true })).toBeNull();
    expect(key("r", { metaKey: true })).toBeNull();
    expect(key("a")).toBeNull();
  });
});
