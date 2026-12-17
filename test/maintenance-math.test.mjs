import test from "node:test";
import assert from "node:assert/strict";
import { calculate as calc } from "../src/maintenance-math.js";
test("due", () => assert.equal(calc(120, 30, 90).left, 0));
test("overdue", () => assert.equal(calc(140, 30, 90).progress, 1));
test("reset meter", () => assert.equal(calc(1, 42, 90), null));
test("missing", () => assert.equal(calc(NaN, 1, 2), null));

import { priority, gauge, annual } from "../src/maintenance-math.js";
test("most overdue first across units", () =>
  assert.deepEqual(
    priority([
      { interval: 100, x: { elapsed: 90 } },
      { interval: 5, x: { elapsed: 6 } },
      { x: null },
    ]).map((a) => a.interval),
    [5, 100, undefined],
  ));
test("remaining filter life", () => {
  assert.equal(gauge({ remaining: "sensor.life" }, 0, 0, 12).left, 12);
  assert.equal(gauge({ remaining: "sensor.life" }, 0, 0, 101), null);
});
test("budget counts only selected year", () =>
  assert.equal(
    annual(
      [
        { date: "2026-03-01", cost: 9 },
        { date: "2025-11-02", cost: 15 },
      ],
      2026,
    ),
    9,
  ));
