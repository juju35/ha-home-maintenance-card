import test from "node:test";
import assert from "node:assert/strict";
import { calculate as calc } from "../src/model.js";
test("due", () => assert.equal(calc(120, 30, 90).left, 0));
test("overdue", () => assert.equal(calc(140, 30, 90).progress, 1));
test("reset meter", () => assert.equal(calc(1, 42, 90), null));
test("missing", () => assert.equal(calc(NaN, 1, 2), null));
