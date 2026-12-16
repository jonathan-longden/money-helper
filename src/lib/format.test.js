import test from "node:test";
import assert from "node:assert/strict";
import { currencyForLocale, money, setCurrency } from "./format.js";

test("currency follows the phone's region", () => {
  assert.equal(currencyForLocale("en-GB"), "£");
  assert.equal(currencyForLocale("en-US"), "$");
  assert.equal(currencyForLocale("de-DE"), "€");
  assert.equal(currencyForLocale("en"), "£");
  assert.equal(currencyForLocale(undefined), "£");
});

test("money uses the chosen currency and puts the minus first", () => {
  setCurrency("£");
  assert.equal(money(1234.4), "£1,234");
  assert.equal(money(-50), "-£50");
  setCurrency("$");
  assert.equal(money(5), "$5");
});
