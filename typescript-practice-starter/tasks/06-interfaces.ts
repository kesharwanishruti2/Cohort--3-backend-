// Task 06 · Interfaces, extends and a broken intersection  [Medium]
// Practises: chapters 10, 8, 16 of the TypeScript notes
//
// The member types repeat the same fields three times. The API course type looks fine but is
// silently broken: hover over ApiCourse["id"] and you'll see never. Clean up the shapes, decide
// which parts must stay type, and fix the broken one.
//
// Requirements:
//  - User, Student and Mentor become interfaces, and Student/Mentor extend User instead of
//    repeating its fields.
//  - Member means "a student or a mentor". Choose type or interface, and be ready to explain why.
//  - Fix ApiCourse so its id is a string and it keeps title and price. Don't edit DbCourse.
//  - roleLabel returns "student" or "mentor" using the in operator.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/06-interfaces.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

// TODO 1: make these interfaces; Student and Mentor should extend User
export type User = { id: string; name: string; email: string };
export type Student = { id: string; name: string; email: string; batch: string; enrolledCourseIds: string[] };
export type Mentor = { id: string; name: string; email: string; expertise: string[]; hourlyRate: number };

// TODO 2: a student OR a mentor
export type Member = unknown;

// TODO 3: ApiCourse["id"] is `never`. Fix it without editing DbCourse.
export interface DbCourse { id: number; title: string; price: number }
export type ApiCourse = DbCourse & { id: string };

// TODO 4: use `in` to tell them apart
export function roleLabel(m: Member): "student" | "mentor" {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [
  Expect<Equal<ApiCourse["id"], string>>,
  Expect<Equal<ApiCourse["price"], number>>,
  Expect<Equal<Member, Student | Mentor>>,
  Expect<Equal<Mentor["email"], string>>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error a mentor needs expertise
  const noExpertise: Mentor = { id: "m_1", name: "Ankur", email: "a@x.com", hourlyRate: 1000 };
}

await check("labels members", () => {
  assert.equal(roleLabel({ id: "s_1", name: "Riya", email: "r@x.com", batch: "Kodr", enrolledCourseIds: [] }), "student");
  assert.equal(roleLabel({ id: "m_1", name: "Ankur", email: "a@x.com", expertise: ["k8s"], hourlyRate: 1000 }), "mentor");
});
