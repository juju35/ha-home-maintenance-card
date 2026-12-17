// A helper update and a browser write cannot be one transaction. Persist the
// complete record first and reconcile an uncertain result without replaying it.
export function readJournal(store, key) {
  const entries = JSON.parse(store.getItem(key) ?? "[]");
  if (
    !Array.isArray(entries) ||
    entries.some((row) => !row || typeof row.date !== "string")
  )
    throw Error("Invalid service journal");
  return entries;
}

export function resolveEntry(store, key, id, keep) {
  const entries = readJournal(store, key);
  const index = entries.findIndex((entry) => entry.pending && entry.id === id);
  if (index < 0) return;
  if (keep) delete entries[index].pending;
  else entries.splice(index, 1);
  store.setItem(key, JSON.stringify(entries));
}

export async function recordService(store, key, entry, send) {
  const entries = readJournal(store, key);
  if (entries.some((row) => row.pending && row.target === entry.target)) return;
  store.setItem(key, JSON.stringify([{ ...entry, pending: true }, ...entries]));
  // If the request fails, its outcome may be unknown (e.g. lost response).
  // Leave the pending record visible until the user checks the helper.
  await send();
  resolveEntry(store, key, entry.id, true);
}

export function withJournalLock(key, fn) {
  const locks = globalThis.navigator?.locks;
  return locks ? locks.request(key, fn) : fn();
}
