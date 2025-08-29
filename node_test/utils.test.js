import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { sum, multiply } from "../utils.js";

describe("Utils Test Suite: sum", () => {
  it("should correctly sum two numbers", () => {
    assert.strictEqual(sum(1, 2), 3);
  });
});

describe("Utils Test Suite: multiply", () => {
  it("should correctly multiply two numbers", () => {
    assert.strictEqual(multiply(5, 3), 15);
  });
});
