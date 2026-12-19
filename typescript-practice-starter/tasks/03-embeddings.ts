// Task 03 · A tiny embeddings toolkit  [Medium]
// Practises: chapters 3, 5, 6 of the TypeScript notes
//
// Before you can build RAG you need to rank document chunks by how similar they are to a question.
// Write the types and two functions: cosine similarity, and a ranker that returns the top k chunks
// as [chunkId, score] pairs.
//
// Requirements:
//  - Embedding is a list of numbers.
//  - Chunk has id (string), text (string) and embedding (Embedding).
//  - ScoredChunk is a tuple [chunkId: string, score: number].
//  - cosineSimilarity(a, b) returns dot(a, b) / (|a| × |b|), or 0 if either vector is all zeros.
//  - rankChunks(query, chunks, k = 3) scores every chunk, sorts highest first and keeps the top
//    k.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/03-embeddings.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO 1: an embedding is a list of numbers
export type Embedding = unknown;

// TODO 2: a document chunk with an id, its text and its embedding
export type Chunk = unknown;

// TODO 3: a labelled tuple [chunkId, score]
export type ScoredChunk = unknown;

// TODO 4: type and implement cosine similarity
export function cosineSimilarity(a, b) {
  throw new Error("TODO");
}

// TODO 5: type and implement: score all chunks, highest first, keep the top k
export function rankChunks(query, chunks, k = 3) {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [
  Expect<Equal<Embedding, number[]>>,
  Expect<Equal<Chunk, { id: string; text: string; embedding: number[] }>>,
  Expect<Equal<ScoredChunk, [string, number]>>,
  Expect<Equal<ReturnType<typeof rankChunks>, ScoredChunk[]>>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error embeddings contain numbers only
  cosineSimilarity([1, 2], ["3", "4"]);
}

const chunks: Chunk[] = [
  { id: "refunds", text: "Refunds within 7 days", embedding: [0.9, 0.1, 0] },
  { id: "pricing", text: "Pro plan costs ₹499", embedding: [0.1, 0.9, 0] },
  { id: "support", text: "Email support 24/7", embedding: [0, 0.2, 0.9] },
];

await check("identical vectors score 1", () => {
  assert.equal(Number(cosineSimilarity([1, 2, 3], [1, 2, 3]).toFixed(6)), 1);
});
await check("orthogonal vectors score 0", () => {
  assert.equal(cosineSimilarity([1, 0], [0, 1]), 0);
});
await check("zero vector scores 0 instead of NaN", () => {
  assert.equal(cosineSimilarity([0, 0], [1, 1]), 0);
});
await check("ranks highest first and keeps top k", () => {
  const ranked = rankChunks([1, 0, 0], chunks, 2);
  assert.deepEqual(ranked.map(([id]) => id), ["refunds", "pricing"]);
});
