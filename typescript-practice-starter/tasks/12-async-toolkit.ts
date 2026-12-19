// Task 12 · Async toolkit: timeouts, retries and streams  [Hard]
// Practises: chapters 15, 14, 11 of the TypeScript notes
//
// LLM APIs are slow and sometimes fail, so every GenAI backend needs the same handful of async
// helpers. Write them generically, so that await withTimeout(getCourse(), 5000) is still typed as
// a Course.
//
// Requirements:
//  - sleep(ms) resolves after ms milliseconds.
//  - withTimeout(promise, ms) resolves with the promise's value, or rejects with Error("Timed out
//    after 50ms") (with the real number).
//  - retry(task, attempts) calls an async function until it succeeds, at most attempts times, and
//    rethrows the last error.
//  - streamWords(text, delayMs = 10) is an async generator that yields each word followed by a
//    space.
//  - collect(stream) reads any AsyncIterable<string> to the end and joins it into one string.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/12-async-toolkit.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO: type and implement all five
export function sleep(ms) {
  throw new Error("TODO");
}

export function withTimeout(promise, ms) {
  throw new Error("TODO");
}

export async function retry(task, attempts) {
  throw new Error("TODO");
}

export async function* streamWords(text, delayMs = 10) {
  throw new Error("TODO");
}

export async function collect(stream) {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

const fast = await withTimeout(Promise.resolve({ id: "c_1" }), 100);
const retried = await retry(async () => 42, 1);

type _types = [
  Expect<Equal<typeof fast, { id: string }>>,
  Expect<Equal<typeof retried, number>>,
  Expect<Equal<ReturnType<typeof sleep>, Promise<void>>>,
  Expect<Equal<ReturnType<typeof collect>, Promise<string>>>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error the task must return a promise
  retry(() => 42, 3);
}

await check("withTimeout resolves fast promises", () => assert.deepEqual(fast, { id: "c_1" }));
await check("withTimeout rejects slow ones", async () => {
  await assert.rejects(withTimeout(sleep(200), 30), /Timed out after 30ms/);
});
await check("retry succeeds on the third try", async () => {
  let tries = 0;
  const result = await retry(async () => {
    tries++;
    if (tries < 3) throw new Error(`fail ${tries}`);
    return "ok";
  }, 3);
  assert.deepEqual([result, tries], ["ok", 3]);
});
await check("retry rethrows the last error", async () => {
  let tries = 0;
  await assert.rejects(retry(async () => { tries++; throw new Error(`fail ${tries}`); }, 2), /fail 2/);
});
await check("streamWords + collect", async () => {
  assert.equal(await collect(streamWords("typed streams are nice", 1)), "typed streams are nice ");
});
