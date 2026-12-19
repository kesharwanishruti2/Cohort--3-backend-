// Task 18 · Mini project: validate a deploy config  [Hard]
// Practises: chapters 13, 11, 9, 16 of the TypeScript notes
//
// Teams describe their service in a deploy.json before it goes to Kubernetes. Some fields are
// optional and get per-environment defaults. A bad file should fail loudly in CI, never halfway
// through a deploy. Parse the raw JSON, then apply defaults so the rest of the pipeline gets a
// complete config.
//
// Requirements:
//  - DeployConfig is DeployConfigInput with no optional fields. Use a utility type.
//  - DEFAULT_REPLICAS is a table with a value for every environment.
//  - parseDeployConfig(raw: unknown): service is a non-empty string; env is one of ENVIRONMENTS;
//    image contains : and doesn't end with :latest; replicas/port (optional) are positive
//    integers; healthPath (optional) starts with /. Errors start with Invalid deploy config:.
//  - withDefaults(input): replicas fall back to DEFAULT_REPLICAS[env], port to 3000, healthPath
//    to /healthz. Use ??.
//  - No as, no any.
//
// Done when: `npx tsc --noEmit` shows no errors for this file AND
//            `npx tsx tasks/18-deploy-config.ts` prints only ✅

import assert from "node:assert/strict";
import { check, type Equal, type Expect } from "./_check.js";

export const ENVIRONMENTS = ["dev", "staging", "prod"] as const;
export type Environment = (typeof ENVIRONMENTS)[number];

export interface DeployConfigInput {
  service: string;
  env: Environment;
  image: string; // e.g. "ghcr.io/kodr/api:1.4.2"
  replicas?: number;
  port?: number;
  healthPath?: string;
}

// TODO 1: same fields, none optional
export type DeployConfig = unknown;

// TODO 2: type this table so every environment must be present
export const DEFAULT_REPLICAS = { dev: 1, staging: 2, prod: 3 };

// TODO 3: validate with narrowing only
export function parseDeployConfig(raw: unknown): DeployConfigInput {
  throw new Error("TODO");
}

// TODO 4: apply defaults with ??
export function withDefaults(input: DeployConfigInput): DeployConfig {
  throw new Error("TODO");
}

// ─────────────── Tests: don't edit below this line ───────────────

type _types = [
  Expect<Equal<DeployConfig, Required<DeployConfigInput>>>,
  Expect<Equal<(typeof DEFAULT_REPLICAS)["prod"], number>>,
];

// Each line below must be a type error. (This function never runs; it only exists for the compiler.)
function mustNotCompile() {
  // @ts-expect-error after defaults, replicas is always present
  const incomplete: DeployConfig = { service: "api", env: "dev", image: "api:1", port: 3000, healthPath: "/" };
}

await check("parses and applies prod defaults", () => {
  const cfg = withDefaults(parseDeployConfig({ service: "api", env: "prod", image: "ghcr.io/kodr/api:1.4.2" }));
  assert.deepEqual(cfg, { service: "api", env: "prod", image: "ghcr.io/kodr/api:1.4.2", replicas: 3, port: 3000, healthPath: "/healthz" });
});
await check("keeps provided values", () => {
  const cfg = withDefaults(parseDeployConfig({ service: "worker", env: "dev", image: "worker:2", replicas: 4, port: 8080, healthPath: "/ready" }));
  assert.deepEqual([cfg.replicas, cfg.port, cfg.healthPath], [4, 8080, "/ready"]);
});
await check("rejects bad configs", () => {
  const base = { service: "api", env: "dev", image: "api:1" };
  assert.throws(() => parseDeployConfig(null), /Invalid deploy config:/);
  assert.throws(() => parseDeployConfig({ ...base, service: "  " }), /Invalid deploy config:/);
  assert.throws(() => parseDeployConfig({ ...base, env: "production" }), /Invalid deploy config:/);
  assert.throws(() => parseDeployConfig({ ...base, image: "api:latest" }), /latest/);
  assert.throws(() => parseDeployConfig({ ...base, image: "api" }), /Invalid deploy config:/);
  assert.throws(() => parseDeployConfig({ ...base, replicas: 0 }), /replicas/);
  assert.throws(() => parseDeployConfig({ ...base, port: "3000" }), /port/);
  assert.throws(() => parseDeployConfig({ ...base, healthPath: "healthz" }), /healthPath/);
});
