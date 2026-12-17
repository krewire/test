import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";

export { afterEach, beforeEach, describe, it, it as test };

export class Expectation<T> {
  private readonly actual: T;
  private readonly negated: boolean;

  constructor(actual: T, negated = false) {
    this.actual = actual;
    this.negated = negated;
  }

  get not(): Expectation<T> {
    return new Expectation(this.actual, !this.negated);
  }

  private check(cond: boolean, message: string): this {
    const pass = this.negated ? !cond : cond;
    if (!pass) {
      assert.fail(`Expectation failed (${this.negated ? "not " : ""}${message})`);
    }
    return this;
  }

  toBe(expected: T): this {
    return this.check(Object.is(this.actual, expected), `toBe(${String(expected)})`);
  }

  toEqual(expected: unknown): this {
    let eq = false;
    try {
      assert.deepStrictEqual(this.actual, expected);
      eq = true;
    } catch {
      eq = false;
    }
    return this.check(eq, "toEqual");
  }

  toBeTruthy(): this {
    return this.check(Boolean(this.actual), "toBeTruthy");
  }

  toBeFalsy(): this {
    return this.check(!this.actual, "toBeFalsy");
  }

  toContain(needle: unknown): this {
    const ok =
      typeof this.actual === "string"
        ? typeof needle === "string" && this.actual.includes(needle)
        : Array.isArray(this.actual) && this.actual.includes(needle);
    return this.check(ok, `toContain(${String(needle)})`);
  }

  toHaveLength(n: number): this {
    const len = (this.actual as { length?: number } | null | undefined)?.length;
    return this.check(len === n, `toHaveLength(${n})`);
  }

  toThrow(pattern?: RegExp): this {
    if (typeof this.actual !== "function") {
      return this.check(false, "toThrow (actual is not a function)");
    }
    let threw = false;
    let errMsg = "";
    try {
      (this.actual as () => unknown)();
    } catch (err) {
      threw = true;
      errMsg = err instanceof Error ? err.message : String(err);
    }
    const ok = threw && (!pattern || pattern.test(errMsg));
    return this.check(ok, "toThrow");
  }
}

export function expect<T>(actual: T): Expectation<T> {
  return new Expectation(actual);
}
