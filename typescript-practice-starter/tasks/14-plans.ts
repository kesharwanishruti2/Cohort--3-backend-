// Task 14 · Plans, features and lookup tables  [Easy]
// Practises: chapters 16, 13, 9 of the TypeScript notes
//
// Your deploy platform has three plans. Prices, features and limits live in lookup tables, and
// forgetting a plan in any of them is a pricing bug. Type the tables so a missing plan is a
// compile error and nobody can change them at runtime.
//
// Requirements:
//  - PriceTable: a price for every plan.
//  - FeatureTable: for every plan, a read-only list of features.
//  - LimitTable: for every plan, maxProjects and maxDeploysPerDay (numbers), all read-only.
//  - canUse(plan, feature) and cheapestPlanWith(feature), which returns undefined if no plan has
//    the feature.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/14-plans.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

export const PLANS = ["free", "pro", "team"] as const;
export type Plan = (typeof PLANS)[number];
export type Feature = "deployments" | "customDomain" | "aiReviews" | "teamSeats";

// TODO 1-3: type the tables
export type PriceTable = unknown;
export type FeatureTable = unknown;
export type LimitTable = unknown;

export const PRICE: PriceTable = { free: 0, pro: 499, team: 1999 };
export const FEATURES: FeatureTable = {
  free: ["deployments"],
  pro: ["deployments", "customDomain", "aiReviews"],
  team: ["deployments", "customDomain", "aiReviews", "teamSeats"],
};
export const LIMITS: LimitTable = {
  free: { maxProjects: 1, maxDeploysPerDay: 5 },
  pro: { maxProjects: 10, maxDeploysPerDay: 100 },
  team: { maxProjects: 50, maxDeploysPerDay: 1000 },
};

// TODO 4
export function canUse(plan: Plan, feature: Feature): boolean {
  throw new Error("TODO");
}

// TODO 5
export function cheapestPlanWith(feature: Feature): Plan | undefined {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [
  Expect<Equal<PriceTable["team"], number>>,
  Expect<Equal<FeatureTable["pro"][number], Feature>>,
  Expect<Equal<LimitTable["free"]["maxProjects"], number>>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error every plan needs a price
  const missingPlan: PriceTable = { free: 0, pro: 499 };
  // @ts-expect-error feature lists are read-only
  FEATURES.free.push("aiReviews");
  // @ts-expect-error limits are read-only
  LIMITS.free.maxProjects = 100;
  // @ts-expect-error "sso" is not a feature
  canUse("pro", "sso");
}

await check("canUse", () => {
  assert.equal(canUse("free", "customDomain"), false);
  assert.equal(canUse("team", "teamSeats"), true);
});
await check("cheapestPlanWith", () => {
  assert.equal(cheapestPlanWith("aiReviews"), "pro");
  assert.equal(cheapestPlanWith("deployments"), "free");
  assert.equal(cheapestPlanWith("teamSeats"), "team");
});
