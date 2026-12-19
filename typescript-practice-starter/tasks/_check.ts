// Test helpers used by every task. You don't need to understand how `Equal` works yet:
// it compares two types and gives `true` only when they are exactly the same.
export type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;

// Expect<X> is a compile error unless X is `true`.
export type Expect<T extends true> = T;

// Runs one runtime check and prints ✅ or ❌.
export async function check(name: string, fn: () => void | Promise<void>): Promise<void> {
  try {
    await fn();
    console.log(`✅ ${name}`);
  } catch (err) {
    process.exitCode = 1;
    console.log(`❌ ${name}: ${err instanceof Error ? err.message : String(err)}`);
  }
}
