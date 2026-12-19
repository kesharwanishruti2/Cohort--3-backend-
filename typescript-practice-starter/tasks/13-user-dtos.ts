// Task 13 · User DTO factory  [Medium]
// Practises: chapters 16, 13 of the TypeScript notes
//
// One User entity, five shapes for five different jobs. Build every DTO with utility types, so
// adding a field to User updates them all, and make sure the password hash never leaves the
// server.
//
// Requirements:
//  - PublicUser: everything except passwordHash.
//  - SignupInput: name and email from User, an optional role, plus password: string. No id, no
//    timestamps.
//  - UpdateProfileInput: any subset of name, bio and avatarUrl.
//  - UserSummary: just id, name and avatarUrl.
//  - RoleCounts: a number for every role.
//  - toPublicUser removes passwordHash from the actual object, and countRoles includes roles with
//    0 users.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/13-user-dtos.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

export const ROLES = ["student", "mentor", "admin"] as const;
export type Role = (typeof ROLES)[number];

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  avatarUrl: string | null;
  bio: string;
  createdAt: Date;
  updatedAt: Date;
}

// TODO: derive every type with utility types
export type PublicUser = unknown;
export type SignupInput = unknown;
export type UpdateProfileInput = unknown;
export type UserSummary = unknown;
export type RoleCounts = unknown;

// TODO: strip passwordHash from the object itself
export function toPublicUser(user: User): PublicUser {
  throw new Error("TODO");
}

// TODO: count users per role, every role present (0 if none)
export function countRoles(users: User[]): RoleCounts {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [
  Expect<Equal<keyof PublicUser, Exclude<keyof User, "passwordHash">>>,
  Expect<Equal<keyof UserSummary, "id" | "name" | "avatarUrl">>,
  Expect<Equal<keyof UpdateProfileInput, "name" | "bio" | "avatarUrl">>,
  Expect<Equal<RoleCounts["admin"], number>>,
];

const signup: SignupInput = { name: "Aman", email: "a@x.com", password: "secret123" };
const signupMentor: SignupInput = { name: "Aman", email: "a@x.com", password: "secret123", role: "mentor" };
// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error password is required
  const noPassword: SignupInput = { name: "Aman", email: "a@x.com" };
  // @ts-expect-error the server creates the id
  const withId: SignupInput = { id: "u_1", name: "Aman", email: "a@x.com", password: "x" };
  // @ts-expect-error email can't be changed from the profile page
  const emailPatch: UpdateProfileInput = { email: "new@x.com" };
  // @ts-expect-error every role needs a count
  const partialCounts: RoleCounts = { student: 1 };
}
const emptyPatch: UpdateProfileInput = {};

const now = new Date();
const aman: User = { id: "u_1", name: "Aman", email: "a@x.com", passwordHash: "$2b$hash", role: "student", avatarUrl: null, bio: "", createdAt: now, updatedAt: now };
const users: User[] = [
  aman,
  { id: "u_2", name: "Riya", email: "r@x.com", passwordHash: "$2b$hash", role: "student", avatarUrl: null, bio: "", createdAt: now, updatedAt: now },
  { id: "u_3", name: "Ankur", email: "k@x.com", passwordHash: "$2b$hash", role: "mentor", avatarUrl: null, bio: "", createdAt: now, updatedAt: now },
];

await check("toPublicUser really removes passwordHash", () => {
  const pub = toPublicUser(aman);
  assert.equal("passwordHash" in pub, false);
  assert.equal(pub.email, "a@x.com");
});
await check("countRoles includes zero counts", () => {
  assert.deepEqual(countRoles(users), { student: 2, mentor: 1, admin: 0 });
});
