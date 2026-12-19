// Task 15 · Types a library forgot to export  [Medium]
// Practises: chapters 16, 15, 12 of the TypeScript notes
//
// You installed an LLM SDK that exports a function but none of its types. You need those types for
// your own function signatures. Pull every one of them out of the function with Parameters,
// ReturnType, Awaited and indexed access, without writing a single shape by hand.
//
// Requirements:
//  - ClientOptions: the options object createLLMClient accepts.
//  - LLMClient: what createLLMClient returns.
//  - ChatMessage: one item of chat's first parameter.
//  - ChatResult: what await client.chat(...) gives you. Usage: its usage field. EmbedResult: what
//    await client.embed(...) gives you.
//  - Implement ask and totalTokens using the derived types.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/15-library-types.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// Pretend this comes from an npm package that exports no types. Don't edit it.
export function createLLMClient(options: {
  apiKey: string;
  baseUrl?: string;
  timeoutMs?: number;
  defaultModel: "small" | "large";
}) {
  return {
    model: options.defaultModel,
    async chat(messages: { role: "system" | "user" | "assistant"; content: string }[], opts?: { temperature?: number }) {
      const last = messages[messages.length - 1];
      return { id: "msg_1", text: `echo: ${last?.content ?? ""}`, usage: { inputTokens: 12, outputTokens: 3 } };
    },
    async embed(texts: string[]) {
      return texts.map(() => [0.1, 0.2, 0.3]);
    },
  };
}

// TODO: derive all of these. No hand-written shapes.
export type ClientOptions = unknown;
export type LLMClient = unknown;
export type ChatMessage = unknown;
export type ChatResult = unknown;
export type Usage = unknown;
export type EmbedResult = unknown;

// TODO: send one user message and return the reply text
export async function ask(client: LLMClient, question: string): Promise<string> {
  throw new Error("TODO");
}

// TODO: add up input + output tokens across results
export function totalTokens(results: ChatResult[]): number {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [
  Expect<Equal<ClientOptions, { apiKey: string; baseUrl?: string; timeoutMs?: number; defaultModel: "small" | "large" }>>,
  Expect<Equal<ChatMessage, { role: "system" | "user" | "assistant"; content: string }>>,
  Expect<Equal<ChatResult, { id: string; text: string; usage: { inputTokens: number; outputTokens: number } }>>,
  Expect<Equal<Usage, { inputTokens: number; outputTokens: number }>>,
  Expect<Equal<EmbedResult, number[][]>>,
  Expect<Equal<LLMClient["model"], "small" | "large">>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error "tool" is not a valid role
  const badMessage: ChatMessage = { role: "tool", content: "hi" };
}

const client = createLLMClient({ apiKey: "test", defaultModel: "small" });

await check("ask returns the reply text", async () => assert.equal(await ask(client, "hello"), "echo: hello"));
await check("totalTokens", async () => {
  const a = await client.chat([{ role: "user", content: "1" }]);
  const b = await client.chat([{ role: "user", content: "2" }]);
  assert.equal(totalTokens([a, b]), 30);
});
