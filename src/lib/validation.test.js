import test from "node:test";
import assert from "node:assert/strict";
import { validate } from "./validation.js";

test("required name rejects whitespace and accepts a value", () => {
  assert.notEqual(validate("name", "  "), "");
  assert.equal(validate("name", "Sam"), "");
});

test("email validation distinguishes missing and malformed values", () => {
  assert.match(validate("email", ""), /required|fill in/i);
  assert.notEqual(validate("email", "not-an-email"), "");
  assert.equal(validate("email", "sam@example.com"), "");
});

test("phone validation checks digit count while allowing formatting", () => {
  assert.notEqual(validate("phone", "555-12"), "");
  assert.equal(validate("phone", "+1 (555) 123-4567"), "");
});

test("password validation enforces an eight-character minimum", () => {
  assert.notEqual(validate("password", "short7"), "");
  assert.equal(validate("password", "long-enough"), "");
});

test("unknown fields fail explicitly", () => {
  assert.throws(() => validate("unknown", "value"), /Unknown validation field/);
});
