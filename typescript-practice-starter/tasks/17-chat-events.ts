// Task 17 · Mini project: typed chat stream events  [Hard]
// Practises: chapters 7, 8, 11, 9 of the TypeScript notes
//
// Your GenAI backend streams events to the browser over Server-Sent Events, one data: {...} line
// per event. Write both ends: serialize events on the server, parse them safely on the client, and
// fold a list of events into the final chat state.
//
// Requirements:
//  - ChatEvent is a union on type: token {text}, tool_call {name, argsJson}, done {totalTokens},
//    error {message}.
//  - serialize(event) returns data: <json> followed by two newlines.
//  - parseEvent(line) turns one line back into a ChatEvent, checking every field with narrowing
//    and no as. Anything invalid throws.
//  - summarize(events) returns { text, toolCalls, totalTokens, error }: tokens joined, tool names
//    in order, totalTokens and error are null until seen. Use an exhaustive switch.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/17-chat-events.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO 1
export type ChatEvent = unknown;

// TODO 2: `data: <json>\n\n`
export function serialize(event: ChatEvent): string {
  throw new Error("TODO");
}

// TODO 3: parse one "data: {...}" line, no `as`
export function parseEvent(line: string): ChatEvent {
  throw new Error("TODO");
}

export type ChatSummary = {
  text: string;
  toolCalls: string[];
  totalTokens: number | null;
  error: string | null;
};

// TODO 4: exhaustive switch over event.type
export function summarize(events: ChatEvent[]): ChatSummary {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [Expect<Equal<ChatEvent["type"], "token" | "tool_call" | "done" | "error">>];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error token events need text
  const noText: ChatEvent = { type: "token" };
  // @ts-expect-error done events have no text
  const doneWithText: ChatEvent = { type: "done", totalTokens: 1, text: "x" };
}

const events: ChatEvent[] = [
  { type: "tool_call", name: "get_course_progress", argsJson: '{"courseId":"c_1"}' },
  { type: "token", text: "You have " },
  { type: "token", text: "finished 60%." },
  { type: "done", totalTokens: 87 },
];

await check("serialize", () => assert.equal(serialize({ type: "done", totalTokens: 5 }), 'data: {"type":"done","totalTokens":5}\n\n'));
await check("round trip", () => {
  for (const e of events) assert.deepEqual(parseEvent(serialize(e).trim()), e);
});
await check("parseEvent rejects bad lines", () => {
  assert.deepEqual(parseEvent('data: {"type":"done","totalTokens":1}'), { type: "done", totalTokens: 1 });
  assert.throws(() => parseEvent('{"type":"token","text":"x"}'));
  assert.throws(() => parseEvent('data: {"type":"token"}'));
  assert.throws(() => parseEvent('data: {"type":"ping"}'));
  assert.throws(() => parseEvent('data: {"type":"done","totalTokens":"87"}'));
});
await check("summarize", () => {
  assert.deepEqual(summarize(events), { text: "You have finished 60%.", toolCalls: ["get_course_progress"], totalTokens: 87, error: null });
  assert.equal(summarize([{ type: "error", message: "rate limited" }]).error, "rate limited");
});
