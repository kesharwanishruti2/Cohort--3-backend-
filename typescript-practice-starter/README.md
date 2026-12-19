# TypeScript practice tasks (set 1, notes chapters 1–16)

```bash
npm install
npx tsc --noEmit                  # type tests: look for errors in the task you're on
npx tsx tasks/01-cart-total.ts    # runtime tests: ✅ / ❌
```

Each file in `tasks/` is one task. Solve the TODOs **above** the tests line and don't edit below it.
A task is done when `tsc` shows no errors for that file and `tsx` prints only ✅.

Rules: no `any`; no `as` or `!` unless the task's hint calls it the fair exception.
Some starters throw `Error: TODO` as soon as you run them. That's expected until you implement them.

Hints, solutions and the "predict the type" round are on the task page.
