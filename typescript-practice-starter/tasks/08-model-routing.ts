// Task 08 · LLM routing config with as const and satisfies  [Medium]
// Practises: chapters 13, 11, 12 of the TypeScript notes
//
// Your GenAI backend sends each kind of task to a different Mistral model. The model list and the
// routing table are plain objects, so any typo in a model name or a task name slips through. Make
// the list the single source of truth and type-check the table without losing its exact values.
//
// Requirements:
//  - MODELS keeps its exact string values and is readonly. ModelName is derived from it.
//  - routing is checked so that every value is a ModelConfig, but routing.codeReview.model must
//    still have the type "codestral-latest". Don't annotate it with :.
//  - TaskName is derived from routing's keys.
//  - configFor(task) returns that task's config, and passing an unknown task name is a type
//    error.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/08-model-routing.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO 1: keep the exact values, then derive ModelName from MODELS
export const MODELS = ["mistral-small-latest", "mistral-large-latest", "codestral-latest"];
export type ModelName = unknown;

export type ModelConfig = { model: ModelName; temperature: number; maxTokens: number };

// TODO 2: check every value against ModelConfig WITHOUT a `:` annotation
export const routing = {
  summarize: { model: "mistral-small-latest", temperature: 0.2, maxTokens: 300 },
  codeReview: { model: "codestral-latest", temperature: 0, maxTokens: 1200 },
  doubtSolver: { model: "mistral-large-latest", temperature: 0.4, maxTokens: 800 },
};

// TODO 3: derive the task names from `routing`
export type TaskName = unknown;

// TODO 4
export function configFor(task: TaskName): ModelConfig {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [
  Expect<Equal<ModelName, "mistral-small-latest" | "mistral-large-latest" | "codestral-latest">>,
  Expect<Equal<TaskName, "summarize" | "codeReview" | "doubtSolver">>,
  Expect<Equal<(typeof routing)["codeReview"]["model"], "codestral-latest">>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error "translate" is not a task
  configFor("translate");
  // @ts-expect-error MODELS is readonly
  MODELS.push("gpt-4o");
}

await check("returns the right config", () => {
  assert.equal(configFor("codeReview").model, "codestral-latest");
  assert.equal(configFor("summarize").maxTokens, 300);
});
