import { describe, expect, it } from "./index.ts";

describe("@krewire/test", () => {
  it("provides Vitest/Pest-style fluent assertions", () => {
    expect(2 + 2).toBe(4);
    expect({ a: 1 }).toEqual({ a: 1 });
    expect("krewire-test").toContain("test").toHaveLength(12);
    expect(["go", "ts"]).toContain("ts").toHaveLength(2);
    expect(false).not.toBeTruthy();
    expect(() => {
      throw new Error("boom");
    }).toThrow(/boom/);
  });
});
