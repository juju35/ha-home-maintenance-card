import { test } from "node:test";
import assert from "node:assert/strict";
import { readJournal, recordService, resolveEntry } from "../src/journal.js";
import { annual } from "../src/maintenance-math.js";
const entry = {
  id: "a",
  target: "button.filter",
  date: "2026-06-10",
  cost: 25,
};
const memory = () => ({
  value: null,
  getItem() {
    return this.value;
  },
  setItem(_, value) {
    this.value = value;
  },
});
test("storage failure prevents the helper update", async () => {
  const store = memory();
  let calls = 0;
  store.setItem = () => {
    throw Error("quota");
  };
  await assert.rejects(
    recordService(store, "log", entry, () => calls++),
    /quota/,
  );
  assert.equal(calls, 0);
});
test("a confirmed service counts exactly once", async () => {
  const store = memory();
  await recordService(store, "log", entry, () =>
    assert.ok(readJournal(store, "log")[0].pending),
  );
  assert.equal(annual(readJournal(store, "log"), 2026), 25);
});
test("post-service write failure can be reconciled without a duplicate reset", async () => {
  const store = memory(),
    write = store.setItem;
  let calls = 0;
  await assert.rejects(
    recordService(store, "log", entry, () => {
      calls++;
      store.setItem = () => {
        throw Error("quota");
      };
    }),
  );
  store.setItem = write;
  assert.equal(annual(readJournal(store, "log"), 2026), 0);
  await recordService(store, "log", entry, () => calls++);
  assert.equal(calls, 1);
  resolveEntry(store, "log", "a", true);
  resolveEntry(store, "log", "a", true);
  assert.equal(annual(readJournal(store, "log"), 2026), 25);
});
test("a lost response remains pending until explicitly discarded", async () => {
  const store = memory();
  await assert.rejects(
    recordService(store, "log", entry, () => {
      throw Error("network");
    }),
  );
  assert.equal(annual(readJournal(store, "log"), 2026), 0);
  resolveEntry(store, "log", "a", false);
  assert.deepEqual(readJournal(store, "log"), []);
});
